import 'dotenv/config';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import crypto from 'crypto';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  ADVISORY_PILLARS,
  ASSET_CHECKLIST,
  BRAND_INFO,
  CLUB_ONE_DATA,
  COMMERCIAL_PROJECTS,
  LIFESTYLE_FEATURES,
  PROJECTS,
  RESIDENTIAL_PROJECTS,
  TOWNSHIP_HIGHLIGHTS,
  TOWNSHIP_INFO,
  getProjectBySlug,
} from './src/shared/projectsData.ts';
import {
  claimAdminPasscodeAtomically,
  getClaimedAdminHash,
  hasRecentDuplicateLead,
  insertLead,
  queryLeads,
  updateLeadStatus,
  verifyPasscodeHash,
} from './src/server/leadsDb.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Session signing key from env or ephemeral per-boot CSPRNG secret
const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16
    ? process.env.SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

// =========================================================
// IN-MEMORY RATE LIMITERS
// =========================================================
const leadRateMap = new Map<string, number[]>();
const authRateMap = new Map<string, number[]>();
const chatRateMap = new Map<string, number[]>();

// =========================================================
// GEMINI ASSISTANT CONTEXT (SHALIMAR ONEWORLD)
// =========================================================
const ONEWORLD_ASSISTANT_SYSTEM_PROMPT = `You are the Shalimar OneWorld Property Assistant for the 212-acre integrated Master Community in Gomti Nagar Extension, Lucknow (developed by Shalimar Group / Shalimar Lakecity Pvt. Ltd.).

Your job:
- Help prospective homebuyers and commercial investors discover projects inside Shalimar OneWorld, compare configurations (2 BHK, 3 BHK, 4 BHK + Study, Skyvillas, Duplexes, Independent Luxury Villas, and Shalimar Business District), understand Club One & Lake District amenities, and guide them to book a site visit or contact the project desk at ${BRAND_INFO.phoneDisplay} (call/WhatsApp).
- Keep answers concise, warm, well-structured, and factual (usually 2-4 short sentences or crisp bullet points).
- NEVER invent prices, exact carpet areas, square footage, possession dates, or offers that are not explicitly listed below. When asked about pricing, unit availability, or exact dimensions, say "Pricing and unit floor dimensions are shared on request—you can book a callback or site visit right here, or call/WhatsApp ${BRAND_INFO.phoneDisplay}."
- Remind users when relevant to verify official RERA details at www.up-rera.in.

Verified Master Community Data:
- Location: ${TOWNSHIP_INFO.location}
- Landmarks & Anchor: ~1.5-acre Central Lake District, Club One (${CLUB_ONE_DATA.facilities.length} facilities including indoor/outdoor sports, wellness, mini theatres, ballroom), Shalimar Business District, proposed 300-bed hospital & 2 school campuses.

Projects inside Shalimar OneWorld (${PROJECTS.length} total):
${PROJECTS.map(
  (p) =>
    `- ${p.name} (${p.category}, ${p.publishedStatus}): ${p.configuration}. Towers: ${p.towers || 'On request'}; Units: ${p.units || 'On request'}; Floors: ${p.floors || 'On request'}. RERA: ${p.reraNumber}. Highlights: ${p.projectHighlights.join('; ')}.`
).join('\n')}`;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function isRateLimited(
  store: Map<string, number[]>,
  key: string,
  maxRequests: number,
  windowMs: number
): boolean {
  const now = Date.now();
  const timestamps = (store.get(key) || []).filter((t) => now - t < windowMs);
  if (timestamps.length >= maxRequests) {
    store.set(key, timestamps);
    return true;
  }
  timestamps.push(now);
  store.set(key, timestamps);
  return false;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || 'unknown';
}

// =========================================================
// SANITIZATION & VALIDATION
// =========================================================
function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function cleanOptionalText(val: unknown, maxLen: number): string | null {
  const cleaned = cleanText(val, maxLen);
  return cleaned.length > 0 ? cleaned : null;
}

function normalizeIndianMobile(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  let digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  if (!/^[6-9]\d{9}$/.test(digits)) {
    return null;
  }
  return `+91${digits}`;
}

// =========================================================
// ADMIN TOKEN SIGNING & VERIFICATION
// =========================================================
function signAdminToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      iat: Date.now(),
      exp: Date.now() + 8 * 60 * 60 * 1000,
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expected = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = auth.slice('Bearer '.length).trim();
  if (!verifyAdminToken(token)) {
    res.status(401).json({ error: 'Session expired or invalid.' });
    return;
  }
  next();
}

function csvEscapeCell(val: string | null | undefined): string {
  let str = val ?? '';
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

// =========================================================
// SERVER BOOTSTRAP
// =========================================================
async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.set('trust proxy', true);
  app.use(express.json({ limit: '256kb' }));

  // Basic security headers (iframe-safe)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // =========================================================
  // PUBLIC API ROUTES
  // =========================================================
  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'shalimar-oneworld-landing',
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/township', (_req, res) => {
    res.json({
      brand: BRAND_INFO,
      township: TOWNSHIP_INFO,
      highlights: TOWNSHIP_HIGHLIGHTS,
      lifestyle: LIFESTYLE_FEATURES,
      clubOne: CLUB_ONE_DATA,
      advisoryPillars: ADVISORY_PILLARS,
      assetChecklist: ASSET_CHECKLIST,
    });
  });

  app.get('/api/projects', (req, res) => {
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    const status = typeof req.query.status === 'string' ? req.query.status : undefined;
    const type = typeof req.query.type === 'string' ? req.query.type : undefined;

    let items =
      type === 'residential'
        ? RESIDENTIAL_PROJECTS
        : type === 'commercial'
          ? COMMERCIAL_PROJECTS
          : PROJECTS;

    if (category && category !== 'All') {
      items = items.filter(
        (p) => p.category === category || p.subCategories.includes(category as never)
      );
    }

    if (status && status !== 'All') {
      items = items.filter((p) => p.publishedStatus === status);
    }

    res.json({
      total: items.length,
      projects: items,
    });
  });

  app.get('/api/projects/:slug', (req, res) => {
    const project = getProjectBySlug(req.params.slug);
    if (!project) {
      res.status(404).json({ error: 'Project not found' });
      return;
    }
    res.json({ project });
  });

  app.get('/api/club-one', (_req, res) => {
    res.json({ clubOne: CLUB_ONE_DATA });
  });

  // =========================================================
  // AI PROPERTY CHATBOT (POST /api/chat)
  // =========================================================
  app.post('/api/chat', async (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (isRateLimited(chatRateMap, ip, 25, 15 * 60 * 1000)) {
      res.status(429).json({
        error:
          'Too many messages sent from this connection. Please wait a moment or call +91 92356 21921 directly.',
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Assistant service is temporarily unavailable. Please call or WhatsApp +91 92356 21921.',
      });
      return;
    }

    const rawMessages = Array.isArray(req.body?.messages) ? req.body.messages : [];
    const cleanedMessages = rawMessages
      .slice(-12)
      .map((m: unknown) => {
        if (!m || typeof m !== 'object') return null;
        const record = m as { role?: unknown; content?: unknown };
        const role = record.role === 'assistant' ? 'model' : record.role === 'user' ? 'user' : null;
        const text = cleanText(record.content, 800);
        if (!role || !text) return null;
        return { role, parts: [{ text }] };
      })
      .filter((x: { role: string; parts: { text: string }[] } | null): x is { role: 'user' | 'model'; parts: { text: string }[] } => Boolean(x));

    if (
      cleanedMessages.length === 0 ||
      cleanedMessages[cleanedMessages.length - 1].role !== 'user'
    ) {
      res.status(400).json({ error: 'Please enter a valid question.' });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: cleanedMessages,
        config: {
          systemInstruction: ONEWORLD_ASSISTANT_SYSTEM_PROMPT,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const reply = (response.text || '').trim();
      if (!reply) {
        res.status(502).json({
          error: 'No response generated. Please try rephrasing your question.',
        });
        return;
      }

      res.json({ reply });
    } catch (err) {
      console.error('Gemini chat error:', err);
      res.status(502).json({
        error:
          'Unable to reach the property assistant right now. Please try again or call +91 92356 21921.',
      });
    }
  });

  // =========================================================
  // LEAD SUBMISSION (POST /api/leads & /api/enquiries)
  // =========================================================
  const handleLeadSubmission = (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (isRateLimited(leadRateMap, ip, 10, 15 * 60 * 1000)) {
      res.status(429).json({
        error:
          'Too many enquiry requests from this connection. Please wait a few minutes or call +91 92356 21921 directly.',
      });
      return;
    }

    const body = req.body ?? {};

    // Honeypot & bot speed trap
    if (typeof body.websiteUrl === 'string' && body.websiteUrl.trim().length > 0) {
      res.status(400).json({ error: 'Invalid form submission.' });
      return;
    }
    if (
      typeof body.formRenderedAt === 'number' &&
      Date.now() - body.formRenderedAt < 900
    ) {
      res.status(400).json({ error: 'Please wait a moment before submitting your enquiry.' });
      return;
    }

    const name = cleanText(body.name, 100);
    if (name.length < 2) {
      res.status(400).json({ error: 'Please provide your full name (minimum 2 characters).' });
      return;
    }

    const mobile = normalizeIndianMobile(body.mobile ?? body.phone);
    if (!mobile) {
      res.status(400).json({
        error: 'Please enter a valid 10-digit Indian mobile number.',
      });
      return;
    }

    const email = cleanOptionalText(body.email, 120);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    const interestedProject =
      cleanText(body.interestedProject ?? body.projectInterest, 140) ||
      'Shalimar OneWorld Township (General)';
    const propertyType =
      cleanText(body.propertyType, 80) || 'Residential / Exploring Options';
    const configuration = cleanOptionalText(body.configuration, 100);
    const budgetRange = cleanOptionalText(body.budgetRange, 80);
    const purpose = cleanText(body.purpose, 60) || 'Self-use';
    const preferredContactMethod = cleanOptionalText(
      body.preferredContactMethod,
      40
    );
    const preferredVisitDate = cleanOptionalText(body.preferredVisitDate, 30);
    const preferredVisitTime = cleanOptionalText(body.preferredVisitTime, 50);
    const message = cleanOptionalText(body.message, 800);
    const sourcePage = cleanText(body.sourcePage, 160) || '/';

    const utmSource = cleanOptionalText(body.utmSource, 100);
    const utmMedium = cleanOptionalText(body.utmMedium, 100);
    const utmCampaign = cleanOptionalText(body.utmCampaign, 120);
    const utmContent = cleanOptionalText(body.utmContent, 120);
    const gclid = cleanOptionalText(body.gclid, 120);

    if (hasRecentDuplicateLead(mobile, interestedProject)) {
      res.status(409).json({
        error:
          'We already received an enquiry from this number for the selected project moments ago. Our advisory team will reach out shortly.',
      });
      return;
    }

    try {
      const saved = insertLead({
        name,
        mobile,
        email,
        interestedProject,
        propertyType,
        configuration,
        budgetRange,
        purpose,
        preferredContactMethod,
        preferredVisitDate,
        preferredVisitTime,
        message,
        sourcePage,
        utmSource,
        utmMedium,
        utmCampaign,
        utmContent,
        gclid,
      });

      const isSiteVisit = purpose === 'Site Visit' || Boolean(preferredVisitDate);

      res.status(201).json({
        received: true,
        leadId: saved.id,
        submissionStatus: saved.submissionStatus,
        createdAt: saved.createdAt,
        message: isSiteVisit
          ? 'Your site visit request has been recorded. Our Shalimar OneWorld property desk will contact you shortly to confirm your appointment schedule.'
          : 'Thank you. Your enquiry has been recorded and routed to the Shalimar OneWorld property desk. A specialist will share brochures, layouts, and details shortly.',
      });
    } catch {
      res.status(500).json({
        error: 'Unable to save your enquiry right now. Please call +91 92356 21921 directly.',
      });
    }
  };

  app.post('/api/leads', handleLeadSubmission);
  app.post('/api/enquiries', handleLeadSubmission);

  // =========================================================
  // PROTECTED ADMIN ROUTES
  // =========================================================
  app.get('/api/admin/status', (req, res) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    const claimedHash = getClaimedAdminHash();
    const requiresSetup = !envPasscode && !claimedHash;
    const auth = req.headers.authorization;
    const authenticated =
      Boolean(auth && auth.startsWith('Bearer ')) &&
      verifyAdminToken(auth!.slice('Bearer '.length).trim());

    res.json({
      requiresSetup,
      configured: Boolean(envPasscode || claimedHash),
      authenticated,
    });
  });

  app.post('/api/admin/claim', (req, res) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode) {
      res.status(403).json({
        error: 'Admin passcode is already managed via server environment configuration.',
      });
      return;
    }
    if (getClaimedAdminHash()) {
      res.status(403).json({ error: 'Admin access has already been claimed.' });
      return;
    }

    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (passcode.length < 8) {
      res.status(400).json({ error: 'Passcode must be at least 8 characters long.' });
      return;
    }

    const claimed = claimAdminPasscodeAtomically(passcode);
    if (!claimed) {
      res.status(409).json({ error: 'Admin access was already claimed.' });
      return;
    }

    res.status(201).json({
      token: signAdminToken(),
      message: 'Admin access configured for this workspace.',
    });
  });

  app.post('/api/admin/login', (req, res) => {
    const ip = getClientIp(req);
    if (isRateLimited(authRateMap, ip, 10, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many login attempts. Try again later.' });
      return;
    }

    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (!passcode) {
      res.status(400).json({ error: 'Please enter the admin passcode.' });
      return;
    }

    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    let valid = false;

    if (envPasscode) {
      const a = Buffer.from(passcode);
      const b = Buffer.from(envPasscode);
      valid = a.length === b.length && crypto.timingSafeEqual(a, b);
    } else {
      const claimedHash = getClaimedAdminHash();
      if (!claimedHash) {
        res.status(400).json({ error: 'Admin access has not been configured yet.' });
        return;
      }
      valid = verifyPasscodeHash(passcode, claimedHash);
    }

    if (!valid) {
      res.status(401).json({ error: 'Invalid admin passcode.' });
      return;
    }

    res.json({ token: signAdminToken() });
  });

  app.get('/api/admin/leads', requireAdminAuth, (req, res) => {
    const leads = queryLeads({
      search: typeof req.query.search === 'string' ? req.query.search : undefined,
      project: typeof req.query.project === 'string' ? req.query.project : undefined,
      status: typeof req.query.status === 'string' ? req.query.status : undefined,
      fromDate: typeof req.query.fromDate === 'string' ? req.query.fromDate : undefined,
      toDate: typeof req.query.toDate === 'string' ? req.query.toDate : undefined,
    });
    res.json({ total: leads.length, leads });
  });

  app.patch('/api/admin/leads/:id', requireAdminAuth, (req, res) => {
    const status = typeof req.body?.status === 'string' ? req.body.status : '';
    const updated = updateLeadStatus(req.params.id, status);
    if (!updated) {
      res.status(400).json({ error: 'Invalid lead ID or status.' });
      return;
    }
    res.json({ ok: true });
  });

  app.get('/api/admin/leads/export.csv', requireAdminAuth, (req, res) => {
    const leads = queryLeads({
      search: typeof req.query.search === 'string' ? req.query.search : undefined,
      project: typeof req.query.project === 'string' ? req.query.project : undefined,
      status: typeof req.query.status === 'string' ? req.query.status : undefined,
      fromDate: typeof req.query.fromDate === 'string' ? req.query.fromDate : undefined,
      toDate: typeof req.query.toDate === 'string' ? req.query.toDate : undefined,
    });

    const headers = [
      'Lead ID',
      'Created At',
      'Status',
      'Name',
      'Mobile',
      'Email',
      'Interested Project',
      'Property Type',
      'Configuration',
      'Budget Range',
      'Purpose',
      'Preferred Contact',
      'Visit Date',
      'Visit Time',
      'Message',
      'Source Page',
      'UTM Source',
      'UTM Medium',
      'UTM Campaign',
      'UTM Content',
      'GCLID',
    ];

    const lines = [
      headers.map(csvEscapeCell).join(','),
      ...leads.map((l) =>
        [
          l.id,
          l.createdAt,
          l.submissionStatus,
          l.name,
          l.mobile,
          l.email,
          l.interestedProject,
          l.propertyType,
          l.configuration,
          l.budgetRange,
          l.purpose,
          l.preferredContactMethod,
          l.preferredVisitDate,
          l.preferredVisitTime,
          l.message,
          l.sourcePage,
          l.utmSource,
          l.utmMedium,
          l.utmCampaign,
          l.utmContent,
          l.gclid,
        ]
          .map(csvEscapeCell)
          .join(',')
      ),
    ];

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="shalimar-oneworld-leads-${new Date().toISOString().slice(0, 10)}.csv"`
    );
    res.send(lines.join('\r\n'));
  });

  // =========================================================
  // SEO: SITEMAP.XML & ROBOTS.TXT
  // =========================================================
  app.get('/robots.txt', (req, res) => {
    const baseUrl = (
      process.env.APP_URL || `${req.protocol}://${req.get('host')}`
    ).replace(/\/+$/, '');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send(
      `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/admin/\nSitemap: ${baseUrl}/sitemap.xml\n`
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = (
      process.env.APP_URL || `${req.protocol}://${req.get('host')}`
    ).replace(/\/+$/, '');
    const staticPaths = [
      '/',
      '/club-one',
      '/finder',
      '/compare',
      '/contact',
      '/privacy-policy',
      '/terms-and-conditions',
      '/disclaimer',
    ];
    const projectPaths = PROJECTS.map((p) => `/projects/${p.slug}`);
    const urls = [...staticPaths, ...projectPaths];
    const lastmod = new Date().toISOString().slice(0, 10);

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map(
        (u) =>
          `  <url>\n    <loc>${baseUrl}${u}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${u === '/' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${u === '/' ? '1.0' : '0.8'}</priority>\n  </url>`
      )
      .join('\n')}\n</urlset>`;

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.send(xml);
  });

  // =========================================================
  // FRONTEND SERVING (Vite middleware in dev, dist in prod)
  // =========================================================
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `Server listening on http://0.0.0.0:${PORT} (${isProd ? 'production' : 'development'})`
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
