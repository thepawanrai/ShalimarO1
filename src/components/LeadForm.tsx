import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Calendar, MessageCircle } from 'lucide-react';
import { PROJECTS } from '../shared/projectsData.ts';
import { trackEvent } from '../utils/analytics.ts';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/contactLinks.ts';
import { getStoredUtm } from '../utils/utm.ts';
import { submitToWeb3Forms } from '../utils/web3forms.ts';

export const BUDGET_RANGE_OPTIONS = [
  'Prefer to discuss with advisor',
  'Under ₹1.25 Cr (Preference)',
  '₹1.25 Cr – ₹2.00 Cr (Preference)',
  '₹2.00 Cr – ₹3.50 Cr (Preference)',
  'Above ₹3.50 Cr (Preference)',
];

const PURPOSE_OPTIONS = ['Self-use', 'Investment', 'Business', 'Other'];
const VISIT_TIME_SLOTS = [
  'Morning (10:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 6:00 PM)',
];

export interface LeadFormProps {
  defaultProject?: string;
  defaultPropertyType?: string;
  defaultConfiguration?: string;
  sourcePage: string;
  mode?: 'enquiry' | 'site-visit';
  compact?: boolean;
  submitLabel?: string;
  onSuccess?: (leadId: string) => void;
}

export function LeadForm({
  defaultProject = 'Shalimar OneWorld Township (General)',
  defaultPropertyType = 'Residential Apartment',
  defaultConfiguration = '',
  sourcePage,
  mode = 'enquiry',
  compact = false,
  submitLabel,
  onSuccess,
}: LeadFormProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [interestedProject, setInterestedProject] = useState(defaultProject);
  const [propertyType, setPropertyType] = useState(defaultPropertyType);
  const [configuration, setConfiguration] = useState(defaultConfiguration);
  const [budgetRange, setBudgetRange] = useState(BUDGET_RANGE_OPTIONS[0]);
  const [purpose, setPurpose] = useState(
    mode === 'site-visit' ? 'Site Visit' : 'Self-use'
  );
  const [preferredVisitDate, setPreferredVisitDate] = useState('');
  const [preferredVisitTime, setPreferredVisitTime] = useState(VISIT_TIME_SLOTS[0]);
  const [message, setMessage] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState(''); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    leadId: string;
    message: string;
  } | null>(null);

  const startedRef = useRef(false);
  const renderedAtRef = useRef(Date.now());

  useEffect(() => {
    if (defaultProject) {
      setInterestedProject(defaultProject);
      const matched = PROJECTS.find((p) => p.name === defaultProject);
      if (matched) {
        setPropertyType(
          matched.category === 'Commercial'
            ? 'Commercial Space'
            : matched.category === 'Villas'
              ? 'Residential Villa'
              : 'Residential Apartment'
        );
        if (!defaultConfiguration) {
          setConfiguration(matched.configuration);
        }
      }
    }
  }, [defaultProject, defaultConfiguration]);

  useEffect(() => {
    if (defaultConfiguration) {
      setConfiguration(defaultConfiguration);
    }
  }, [defaultConfiguration]);

  const markStarted = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent('lead_form_started', {
        source_page: sourcePage,
        project_name: interestedProject,
        mode,
      });
    }
  };

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    let normalizedDigits = mobile.replace(/\D/g, '');
    if (normalizedDigits.length === 12 && normalizedDigits.startsWith('91')) {
      normalizedDigits = normalizedDigits.slice(2);
    } else if (normalizedDigits.length === 11 && normalizedDigits.startsWith('0')) {
      normalizedDigits = normalizedDigits.slice(1);
    }
    if (!/^[6-9]\d{9}$/.test(normalizedDigits)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (mode === 'site-visit' && !preferredVisitDate) {
      setError('Please select a preferred visit date.');
      return;
    }

    setSubmitting(true);
    const utm = getStoredUtm();

    const cleanConfig = compact
      ? defaultConfiguration || null
      : configuration.trim() || null;
    const cleanBudget =
      compact || budgetRange === BUDGET_RANGE_OPTIONS[0] ? null : budgetRange;
    const cleanPurpose = mode === 'site-visit' ? 'Site Visit' : purpose;
    const cleanVisitDate = mode === 'site-visit' ? preferredVisitDate : null;
    const cleanVisitTime = mode === 'site-visit' ? preferredVisitTime : null;
    const cleanMessage = compact ? null : message.trim() || null;

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          mobile: mobile.trim(),
          email: email.trim() || null,
          interestedProject,
          propertyType,
          configuration: cleanConfig,
          budgetRange: cleanBudget,
          purpose: cleanPurpose,
          preferredVisitDate: cleanVisitDate,
          preferredVisitTime: cleanVisitTime,
          message: cleanMessage,
          sourcePage,
          utmSource: utm.utmSource,
          utmMedium: utm.utmMedium,
          utmCampaign: utm.utmCampaign,
          utmContent: utm.utmContent,
          gclid: utm.gclid,
          websiteUrl,
          formRenderedAt: renderedAtRef.current,
        }),
      });

      const data = await res.json().catch(() => null);
      if (res.status >= 400 && res.status < 500) {
        const errMsg = data?.error || 'Unable to submit enquiry right now.';
        setError(errMsg);
        trackEvent('lead_form_failed', {
          source_page: sourcePage,
          project_name: interestedProject,
          reason: errMsg,
        });
        return;
      }

      const web3Res = await submitToWeb3Forms({
        name: name.trim(),
        mobile: mobile.trim(),
        email: email.trim() || null,
        interestedProject,
        propertyType,
        configuration: cleanConfig,
        budgetRange: cleanBudget,
        purpose: cleanPurpose,
        preferredVisitDate: cleanVisitDate,
        preferredVisitTime: cleanVisitTime,
        message: cleanMessage,
        sourcePage,
        leadId: data?.leadId,
      });

      if (!res.ok || !data?.received) {
        if (!web3Res.success) {
          const errMsg = data?.error || 'Unable to submit enquiry right now.';
          setError(errMsg);
          trackEvent('lead_form_failed', {
            source_page: sourcePage,
            project_name: interestedProject,
            reason: errMsg,
          });
          return;
        }
      }

      const finalLeadId =
        data?.leadId || `W3F-${Date.now().toString(36).toUpperCase()}`;
      const finalMessage =
        data?.message ||
        'Thank you. Your enquiry has been received and our Shalimar OneWorld advisory desk will contact you shortly.';

      if (mode === 'site-visit') {
        trackEvent('site_visit_request', {
          source_page: sourcePage,
          project_name: interestedProject,
        });
      }
      trackEvent('lead_form_submitted', {
        source_page: sourcePage,
        project_name: interestedProject,
        property_type: propertyType,
        purpose: cleanPurpose,
      });

      setConfirmation({
        leadId: finalLeadId,
        message: finalMessage,
      });
      onSuccess?.(finalLeadId);
    } catch {
      const web3Res = await submitToWeb3Forms({
        name: name.trim(),
        mobile: mobile.trim(),
        email: email.trim() || null,
        interestedProject,
        propertyType,
        configuration: cleanConfig,
        budgetRange: cleanBudget,
        purpose: cleanPurpose,
        preferredVisitDate: cleanVisitDate,
        preferredVisitTime: cleanVisitTime,
        message: cleanMessage,
        sourcePage,
      });

      if (web3Res.success) {
        const fallbackId = `W3F-${Date.now().toString(36).toUpperCase()}`;
        trackEvent('lead_form_submitted', {
          source_page: sourcePage,
          project_name: interestedProject,
          property_type: propertyType,
          purpose: cleanPurpose,
        });
        setConfirmation({
          leadId: fallbackId,
          message:
            'Thank you. Your enquiry has been received and our Shalimar OneWorld advisory desk will contact you shortly.',
        });
        onSuccess?.(fallbackId);
      } else {
        const msg =
          'Network error while submitting enquiry. Please call +91 92356 21921 directly.';
        setError(msg);
        trackEvent('lead_form_failed', {
          source_page: sourcePage,
          project_name: interestedProject,
          reason: 'network_error',
        });
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div className="py-4 space-y-4">
        <div className="inline-flex items-center gap-2 text-[#766842] font-semibold text-sm">
          <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          <span>Enquiry Recorded · Ref {confirmation.leadId}</span>
        </div>
        <h3 className="font-serif text-2xl font-medium text-[#2C2E35]">
          {mode === 'site-visit'
            ? 'Site visit request submitted for confirmation.'
            : 'Thank you for your interest in Shalimar OneWorld.'}
        </h3>
        <p className="text-sm leading-relaxed text-[#555960]">
          {confirmation.message}
        </p>
        <div className="pt-3 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setConfirmation(null);
              setName('');
              setMobile('');
              setEmail('');
              setMessage('');
              renderedAtRef.current = Date.now();
            }}
            className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#2C2E35] bg-[#FAF8F3] border border-[#E5DEC9] hover:border-[#BB9632] rounded-full transition-colors"
          >
            Submit Another Request
          </button>
          <a
            href={buildWhatsAppUrl(
              interestedProject.includes('General') ? undefined : interestedProject
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('lead_confirmation', interestedProject)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Continue on WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  const todayMin = new Date().toISOString().slice(0, 10);

  return (
    <form onSubmit={handleSubmit} onFocus={markStarted} className="space-y-4" noValidate>
      {/* Hidden Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="gn-website-url">Website</label>
        <input
          id="gn-website-url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`lead-name-${sourcePage}`}
            className="block text-xs font-medium text-[#2C2E35] mb-1.5"
          >
            Full Name *
          </label>
          <input
            id={`lead-name-${sourcePage}`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-md border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#2C2E35] placeholder:text-[#555960]/60 focus:border-[#BB9632] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={`lead-mobile-${sourcePage}`}
            className="block text-xs font-medium text-[#2C2E35] mb-1.5"
          >
            Mobile Number (India) *
          </label>
          <input
            id={`lead-mobile-${sourcePage}`}
            type="tel"
            required
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-md border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#2C2E35] placeholder:text-[#555960]/60 focus:border-[#BB9632] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`lead-email-${sourcePage}`}
            className="block text-xs font-medium text-[#2C2E35] mb-1.5"
          >
            Email Address (Optional)
          </label>
          <input
            id={`lead-email-${sourcePage}`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full rounded-md border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#2C2E35] placeholder:text-[#555960]/60 focus:border-[#BB9632] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={`lead-project-${sourcePage}`}
            className="block text-xs font-medium text-[#2C2E35] mb-1.5"
          >
            Interested Project
          </label>
          <select
            id={`lead-project-${sourcePage}`}
            value={interestedProject}
            onChange={(e) => setInterestedProject(e.target.value)}
            className="w-full rounded-md border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#2C2E35] focus:border-[#BB9632] focus:outline-none"
          >
            <option value="Shalimar OneWorld Township (General)">
              Shalimar OneWorld Township (General)
            </option>
            {PROJECTS.map((project) => (
              <option key={project.id} value={project.name}>
                {project.name}
              </option>
            ))}
            <option value="Club One (Lifestyle Destination Enquiry)">
              Club One (Lifestyle Destination Enquiry)
            </option>
          </select>
        </div>
      </div>

      {mode === 'site-visit' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-[#F6F2E7] border border-[#E5DEC9] rounded-md">
          <div>
            <label
              htmlFor={`visit-date-${sourcePage}`}
              className="block text-xs font-medium text-[#2C2E35] mb-1.5"
            >
              Preferred Visit Date *
            </label>
            <input
              id={`visit-date-${sourcePage}`}
              type="date"
              min={todayMin}
              required
              value={preferredVisitDate}
              onChange={(e) => setPreferredVisitDate(e.target.value)}
              className="w-full rounded-md border border-[#E5DEC9] bg-white px-3.5 py-2 text-sm text-[#2C2E35] focus:border-[#BB9632] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor={`visit-time-${sourcePage}`}
              className="block text-xs font-medium text-[#2C2E35] mb-1.5"
            >
              Preferred Time Slot
            </label>
            <select
              id={`visit-time-${sourcePage}`}
              value={preferredVisitTime}
              onChange={(e) => setPreferredVisitTime(e.target.value)}
              className="w-full rounded-md border border-[#E5DEC9] bg-white px-3.5 py-2 text-sm text-[#2C2E35] focus:border-[#BB9632] focus:outline-none"
            >
              {VISIT_TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : (
        !compact && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor={`lead-type-${sourcePage}`}
                  className="block text-xs font-medium text-[#2C2E35] mb-1.5"
                >
                  Property Type
                </label>
                <select
                  id={`lead-type-${sourcePage}`}
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full rounded-md border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#2C2E35] focus:border-[#BB9632] focus:outline-none"
                >
                  <option value="Residential Apartment">Residential Apartment</option>
                  <option value="Residential Villa">Residential Villa</option>
                  <option value="Commercial Space">Commercial Space</option>
                  <option value="Township / Multiple Projects">
                    Township / Multiple Projects
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor={`lead-config-${sourcePage}`}
                  className="block text-xs font-medium text-[#2C2E35] mb-1.5"
                >
                  Preferred Configuration
                </label>
                <input
                  id={`lead-config-${sourcePage}`}
                  type="text"
                  value={configuration}
                  onChange={(e) => setConfiguration(e.target.value)}
                  placeholder="e.g., 3 BHK + Servant, 4 BHK Villa, Office"
                  className="w-full rounded-md border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#2C2E35] placeholder:text-[#555960]/60 focus:border-[#BB9632] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor={`lead-budget-${sourcePage}`}
                  className="block text-xs font-medium text-[#2C2E35] mb-1.5"
                >
                  Budget Preference (Optional)
                </label>
                <select
                  id={`lead-budget-${sourcePage}`}
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full rounded-md border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#2C2E35] focus:border-[#BB9632] focus:outline-none"
                >
                  {BUDGET_RANGE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-[11px] text-[#555960]">
                  Indicative buyer preference only; not confirmed project pricing.
                </p>
              </div>

              <div>
                <label
                  htmlFor={`lead-purpose-${sourcePage}`}
                  className="block text-xs font-medium text-[#2C2E35] mb-1.5"
                >
                  Purpose
                </label>
                <select
                  id={`lead-purpose-${sourcePage}`}
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="w-full rounded-md border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#2C2E35] focus:border-[#BB9632] focus:outline-none"
                >
                  {PURPOSE_OPTIONS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </>
        )
      )}

      {!compact && (
        <div>
          <label
            htmlFor={`lead-msg-${sourcePage}`}
            className="block text-xs font-medium text-[#2C2E35] mb-1.5"
          >
            Message (Optional)
          </label>
          <textarea
            id={`lead-msg-${sourcePage}`}
            rows={2}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              mode === 'site-visit'
                ? 'Share preferred pickup/meeting notes or projects you wish to tour.'
                : 'Questions about floor plans, RERA records, brochures, or scheduling a visit.'
            }
            className="w-full rounded-md border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#2C2E35] placeholder:text-[#555960]/60 focus:border-[#BB9632] focus:outline-none"
          />
        </div>
      )}

      {error && (
        <p role="alert" className="text-xs font-medium text-red-700">
          {error}
        </p>
      )}

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] disabled:opacity-60 rounded-full transition-colors whitespace-nowrap"
        >
          {mode === 'site-visit' && <Calendar className="w-4 h-4" aria-hidden="true" />}
          <span>
            {submitting
              ? 'Submitting...'
              : submitLabel ||
                (mode === 'site-visit'
                  ? 'Request Site Visit'
                  : 'Register Your Interest')}
          </span>
        </button>

        <p className="text-[11px] leading-snug text-[#555960]">
          By submitting, you consent to our property desk contacting you regarding Shalimar OneWorld per our{' '}
          <Link to="/privacy-policy" className="underline hover:text-[#2C2E35]">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
