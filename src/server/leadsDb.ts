import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { DatabaseSync } from 'node:sqlite';

export interface LeadInput {
  name: string;
  mobile: string;
  email: string | null;
  interestedProject: string;
  propertyType: string;
  configuration: string | null;
  budgetRange: string | null;
  purpose: string;
  preferredContactMethod: string | null;
  preferredVisitDate: string | null;
  preferredVisitTime: string | null;
  message: string | null;
  sourcePage: string;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  gclid: string | null;
}

export interface LeadRecord extends LeadInput {
  id: string;
  submissionStatus: string;
  createdAt: string;
}

const dbPath = path.resolve(
  process.cwd(),
  process.env.DATABASE_PATH || './data/leads.sqlite'
);
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new DatabaseSync(dbPath);
db.exec('PRAGMA journal_mode = WAL;');

db.exec(`
  CREATE TABLE IF NOT EXISTS leads (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    mobile TEXT NOT NULL,
    email TEXT,
    interested_project TEXT NOT NULL,
    property_type TEXT NOT NULL,
    configuration TEXT,
    budget_range TEXT,
    purpose TEXT NOT NULL,
    preferred_contact_method TEXT,
    preferred_visit_date TEXT,
    preferred_visit_time TEXT,
    message TEXT,
    source_page TEXT NOT NULL,
    utm_source TEXT,
    utm_medium TEXT,
    utm_campaign TEXT,
    utm_content TEXT,
    gclid TEXT,
    submission_status TEXT NOT NULL DEFAULT 'New',
    created_at TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads (created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_leads_project ON leads (interested_project);
  CREATE INDEX IF NOT EXISTS idx_leads_mobile_project ON leads (mobile, interested_project);

  CREATE TABLE IF NOT EXISTS admin_config (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
`);

export function hasRecentDuplicateLead(mobile: string, interestedProject: string): boolean {
  const cutoffIso = new Date(Date.now() - 3 * 60 * 1000).toISOString();
  const row = db
    .prepare(
      `SELECT id FROM leads
       WHERE mobile = ? AND interested_project = ? AND created_at >= ?
       LIMIT 1`
    )
    .get(mobile, interestedProject, cutoffIso) as { id: string } | undefined;
  return Boolean(row);
}

export function insertLead(input: LeadInput): LeadRecord {
  const id = `GN-${Date.now().toString(36).toUpperCase()}-${crypto
    .randomBytes(2)
    .toString('hex')
    .toUpperCase()}`;
  const createdAt = new Date().toISOString();
  const submissionStatus = 'New';

  db.prepare(
    `INSERT INTO leads (
      id, name, mobile, email, interested_project, property_type,
      configuration, budget_range, purpose, preferred_contact_method,
      preferred_visit_date, preferred_visit_time, message, source_page,
      utm_source, utm_medium, utm_campaign, utm_content, gclid,
      submission_status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    input.name,
    input.mobile,
    input.email,
    input.interestedProject,
    input.propertyType,
    input.configuration,
    input.budgetRange,
    input.purpose,
    input.preferredContactMethod,
    input.preferredVisitDate,
    input.preferredVisitTime,
    input.message,
    input.sourcePage,
    input.utmSource,
    input.utmMedium,
    input.utmCampaign,
    input.utmContent,
    input.gclid,
    submissionStatus,
    createdAt
  );

  return {
    id,
    ...input,
    submissionStatus,
    createdAt,
  };
}

export interface LeadQueryFilters {
  search?: string;
  project?: string;
  fromDate?: string;
  toDate?: string;
  status?: string;
}

function mapLeadRow(row: Record<string, unknown>): LeadRecord {
  return {
    id: String(row.id),
    name: String(row.name),
    mobile: String(row.mobile),
    email: row.email ? String(row.email) : null,
    interestedProject: String(row.interested_project),
    propertyType: String(row.property_type),
    configuration: row.configuration ? String(row.configuration) : null,
    budgetRange: row.budget_range ? String(row.budget_range) : null,
    purpose: String(row.purpose),
    preferredContactMethod: row.preferred_contact_method
      ? String(row.preferred_contact_method)
      : null,
    preferredVisitDate: row.preferred_visit_date
      ? String(row.preferred_visit_date)
      : null,
    preferredVisitTime: row.preferred_visit_time
      ? String(row.preferred_visit_time)
      : null,
    message: row.message ? String(row.message) : null,
    sourcePage: String(row.source_page),
    utmSource: row.utm_source ? String(row.utm_source) : null,
    utmMedium: row.utm_medium ? String(row.utm_medium) : null,
    utmCampaign: row.utm_campaign ? String(row.utm_campaign) : null,
    utmContent: row.utm_content ? String(row.utm_content) : null,
    gclid: row.gclid ? String(row.gclid) : null,
    submissionStatus: String(row.submission_status),
    createdAt: String(row.created_at),
  };
}

export function queryLeads(filters: LeadQueryFilters = {}): LeadRecord[] {
  const clauses: string[] = [];
  const params: string[] = [];

  if (filters.search && filters.search.trim()) {
    const pattern = `%${filters.search.trim()}%`;
    clauses.push(
      `(name LIKE ? OR mobile LIKE ? OR COALESCE(email, '') LIKE ? OR interested_project LIKE ? OR COALESCE(configuration, '') LIKE ? OR id LIKE ?)`
    );
    params.push(pattern, pattern, pattern, pattern, pattern, pattern);
  }

  if (filters.project && filters.project !== 'All') {
    clauses.push(`interested_project = ?`);
    params.push(filters.project);
  }

  if (filters.status && filters.status !== 'All') {
    clauses.push(`submission_status = ?`);
    params.push(filters.status);
  }

  if (filters.fromDate && /^\d{4}-\d{2}-\d{2}$/.test(filters.fromDate)) {
    clauses.push(`created_at >= ?`);
    params.push(`${filters.fromDate}T00:00:00.000Z`);
  }

  if (filters.toDate && /^\d{4}-\d{2}-\d{2}$/.test(filters.toDate)) {
    clauses.push(`created_at <= ?`);
    params.push(`${filters.toDate}T23:59:59.999Z`);
  }

  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const sql = `SELECT * FROM leads ${where} ORDER BY created_at DESC LIMIT 500`;
  const rows = db.prepare(sql).all(...params) as Record<string, unknown>[];
  return rows.map(mapLeadRow);
}

export function updateLeadStatus(id: string, status: string): boolean {
  const allowed = ['New', 'Contacted', 'Visit Scheduled', 'Closed'];
  if (!allowed.includes(status)) return false;
  const info = db
    .prepare(`UPDATE leads SET submission_status = ? WHERE id = ?`)
    .run(status, id);
  return info.changes > 0;
}

// =========================================================
// ADMIN AUTH HELPERS (env ADMIN_PASSCODE or atomic scrypt claim)
// =========================================================
export function getClaimedAdminHash(): string | null {
  const row = db
    .prepare(`SELECT value FROM admin_config WHERE key = 'admin_passcode_hash' LIMIT 1`)
    .get() as { value: string } | undefined;
  return row ? row.value : null;
}

export function hashPasscode(passcode: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPasscodeHash(passcode: string, stored: string): boolean {
  const [salt, keyHex] = stored.split(':');
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(passcode, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

export function claimAdminPasscodeAtomically(passcode: string): boolean {
  const hash = hashPasscode(passcode);
  const now = new Date().toISOString();
  const res = db
    .prepare(
      `INSERT OR IGNORE INTO admin_config (key, value, updated_at)
       VALUES ('admin_passcode_hash', ?, ?)`
    )
    .run(hash, now);
  return res.changes > 0;
}
