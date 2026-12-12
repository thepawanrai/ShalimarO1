import { useMemo, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS } from '../shared/projectsData.ts';
import type { ProjectRecord } from '../shared/types.ts';
import { trackEvent } from '../utils/analytics.ts';
import { getStoredUtm } from '../utils/utm.ts';
import { submitToWeb3Forms } from '../utils/web3forms.ts';
import { ResilientImage } from './ResilientImage.tsx';

type IntentType =
  | 'Apartment'
  | 'Villa'
  | 'Commercial Property'
  | 'Luxury Residence'
  | 'Exploring Options';

const INTENT_OPTIONS: Array<{ value: IntentType; subtitle: string }> = [
  { value: 'Apartment', subtitle: '2 BHK, 3 BHK & family residences' },
  { value: 'Villa', subtitle: '4 BHK private gated villas' },
  { value: 'Commercial Property', subtitle: 'Shalimar Business District workspaces' },
  { value: 'Luxury Residence', subtitle: '4 BHK + Study, skyvillas & penthouses' },
  { value: 'Exploring Options', subtitle: 'Compare options across OneWorld' },
];

const RESIDENTIAL_CONFIGS = [
  '2 BHK',
  '3 BHK',
  '4 BHK',
  '4 BHK + Study',
  'Servant Room',
  'Duplex / Penthouse',
  'Not decided',
];

const COMMERCIAL_CONFIGS = [
  'Commercial Space',
  'Office / Business Opportunity',
  'Not decided',
];

function matchProjects(intent: IntentType, config: string): ProjectRecord[] {
  let pool = PROJECTS;

  if (intent === 'Commercial Property') {
    return PROJECTS.filter((p) => p.category === 'Commercial');
  }
  if (intent === 'Villa') {
    pool = PROJECTS.filter((p) => p.category === 'Villas');
  } else if (intent === 'Apartment') {
    pool = PROJECTS.filter(
      (p) => p.category === 'Apartments' || p.subCategories.includes('Apartments')
    );
  } else if (intent === 'Luxury Residence') {
    pool = PROJECTS.filter(
      (p) =>
        p.category === 'Premium Residences' ||
        p.subCategories.includes('Premium Residences')
    );
  } else {
    pool = PROJECTS;
  }

  if (!config || config === 'Not decided') {
    return pool;
  }

  const c = config.toLowerCase();
  const filtered = pool.filter((p) => {
    const text = `${p.configuration} ${p.projectHighlights.join(' ')}`.toLowerCase();
    if (c === '2 bhk') return text.includes('2 bhk') || text.includes('2bhk') || text.includes('2 and 3 bedroom');
    if (c === '3 bhk') return text.includes('3 bhk') || text.includes('3bhk') || text.includes('three bedroom');
    if (c === '4 bhk') return text.includes('4 bhk') || text.includes('4bhk');
    if (c === '4 bhk + study') return text.includes('4 bhk + study') || text.includes('4bhk+ study') || text.includes('4 bhk+ study');
    if (c === 'servant room') return text.includes('servant');
    if (c === 'duplex / penthouse') return text.includes('duplex') || text.includes('penthouse') || text.includes('skyvilla');
    return true;
  });

  return filtered.length > 0 ? filtered : pool;
}

export function PropertyFinder() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [intent, setIntent] = useState<IntentType>('Apartment');
  const [config, setConfig] = useState<string>('Not decided');
  const [selectedProject, setSelectedProject] = useState<string>(
    'Shalimar OneWorld Township (General)'
  );

  // Step 4 form state
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [preferredContactMethod, setPreferredContactMethod] = useState('Phone Call');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    leadId: string;
    message: string;
  } | null>(null);

  const renderedAtRef = useRef(Date.now());

  const configOptions =
    intent === 'Commercial Property' ? COMMERCIAL_CONFIGS : RESIDENTIAL_CONFIGS;

  const matchingProjects = useMemo(
    () => matchProjects(intent, config),
    [intent, config]
  );

  const handleIntentSelect = (chosen: IntentType) => {
    setIntent(chosen);
    setConfig('Not decided');
    setStep(2);
  };

  const handleConfigSelect = (chosenConfig: string) => {
    setConfig(chosenConfig);
    setStep(3);
  };

  const handleEnquireMatch = (projectName: string) => {
    setSelectedProject(projectName);
    setStep(4);
    renderedAtRef.current = Date.now();
  };

  async function handleStep4Submit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    let digits = mobile.replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
    if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    const utm = getStoredUtm();
    const purposeVal = intent === 'Commercial Property' ? 'Business' : 'Self-use';
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          mobile: mobile.trim(),
          email: email.trim() || null,
          interestedProject: selectedProject,
          propertyType: intent,
          configuration: config,
          purpose: purposeVal,
          preferredContactMethod,
          sourcePage: 'Master Property Finder',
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
        const msg = data?.error || 'Unable to submit enquiry.';
        setError(msg);
        trackEvent('lead_form_failed', {
          source_page: 'Master Property Finder',
          project_name: selectedProject,
          reason: msg,
        });
        return;
      }

      const web3Res = await submitToWeb3Forms({
        name: name.trim(),
        mobile: mobile.trim(),
        email: email.trim() || null,
        interestedProject: selectedProject,
        propertyType: intent,
        configuration: config,
        purpose: purposeVal,
        preferredContactMethod,
        sourcePage: 'Master Property Finder',
        leadId: data?.leadId,
      });

      if (!res.ok || !data?.received) {
        if (!web3Res.success) {
          const msg = data?.error || 'Unable to submit enquiry.';
          setError(msg);
          trackEvent('lead_form_failed', {
            source_page: 'Master Property Finder',
            project_name: selectedProject,
            reason: msg,
          });
          return;
        }
      }

      const finalLeadId =
        data?.leadId || `W3F-${Date.now().toString(36).toUpperCase()}`;
      const finalMessage =
        data?.message ||
        'Thank you. Your Property Finder enquiry has been received and our team will reach out shortly.';

      trackEvent('lead_form_submitted', {
        source_page: 'Master Property Finder',
        project_name: selectedProject,
        property_type: intent,
      });

      setConfirmation({ leadId: finalLeadId, message: finalMessage });
    } catch {
      const web3Res = await submitToWeb3Forms({
        name: name.trim(),
        mobile: mobile.trim(),
        email: email.trim() || null,
        interestedProject: selectedProject,
        propertyType: intent,
        configuration: config,
        purpose: purposeVal,
        preferredContactMethod,
        sourcePage: 'Master Property Finder',
      });
      if (web3Res.success) {
        const fallbackId = `W3F-${Date.now().toString(36).toUpperCase()}`;
        trackEvent('lead_form_submitted', {
          source_page: 'Master Property Finder',
          project_name: selectedProject,
          property_type: intent,
        });
        setConfirmation({
          leadId: fallbackId,
          message:
            'Thank you. Your Property Finder enquiry has been received and our team will reach out shortly.',
        });
      } else {
        setError('Network error while submitting. Please call +91 92356 21921.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="property-finder"
      className="py-16 lg:py-20 bg-white border-b border-[#E5DEC9]"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5DEC9]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#766842]">
              Interactive Home &amp; Space Selector
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#2C2E35]">
              FIND YOUR WORLD WITHIN ONEWORLD
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-[#555960] tabular-nums">
            {[1, 2, 3, 4].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => {
                  if (num <= step) setStep(num as 1 | 2 | 3 | 4);
                }}
                disabled={num > step}
                className={`px-3.5 py-1.5 rounded-full border transition-colors ${
                  step === num
                    ? 'bg-[#BB9632] text-white border-[#BB9632]'
                    : num < step
                      ? 'bg-[#FAF8F3] text-[#2C2E35] border-[#E5DEC9]'
                      : 'bg-[#FAF8F3] text-[#555960]/45 border-[#E5DEC9]/50 cursor-not-allowed'
                }`}
              >
                Step {num}
              </button>
            ))}
          </div>
        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <div className="mt-8">
            <h3 className="font-serif text-2xl font-medium text-[#2C2E35]">
              Step 1: What are you looking for?
            </h3>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {INTENT_OPTIONS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => handleIntentSelect(item.value)}
                  className={`p-5 text-left rounded-2xl border transition-colors flex flex-col justify-between min-h-[124px] ${
                    intent === item.value
                      ? 'bg-[#F6F2E7] border-[#BB9632]'
                      : 'bg-[#FAF8F3] border-[#E5DEC9] hover:border-[#BB9632]'
                  }`}
                >
                  <span className="font-serif text-lg font-medium text-[#2C2E35]">
                    {item.value}
                  </span>
                  <span className="mt-2 text-xs text-[#555960] flex items-center justify-between gap-2">
                    <span>{item.subtitle}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#BB9632]" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="mt-8">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#766842] hover:underline mb-4"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Change Property Type ({intent})</span>
            </button>
            <h3 className="font-serif text-2xl font-medium text-[#2C2E35]">
              Step 2: Preferred configuration
            </h3>
            <div className="mt-6 flex flex-wrap gap-3">
              {configOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleConfigSelect(opt)}
                  className={`px-5 py-2.5 text-sm font-medium rounded-full border transition-colors ${
                    config === opt
                      ? 'bg-[#BB9632] text-white border-[#BB9632]'
                      : 'bg-[#FAF8F3] text-[#2C2E35] border-[#E5DEC9] hover:border-[#BB9632]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="mt-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#766842] hover:underline mb-2"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Refine Configuration ({intent} · {config})</span>
                </button>
                <h3 className="font-serif text-2xl font-medium text-[#2C2E35]">
                  Step 3: Matching Options ({matchingProjects.length})
                </h3>
                <p className="mt-1 text-xs text-[#555960]">
                  Directory matches from published Shalimar OneWorld records for informational discovery.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleEnquireMatch(
                    matchingProjects[0]?.name || 'Shalimar OneWorld Township (General)'
                  )
                }
                className="self-start px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full whitespace-nowrap"
              >
                Proceed to Enquiry
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchingProjects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col bg-[#FAF8F3] border border-[#E5DEC9] rounded-xl overflow-hidden"
                >
                  <div className="relative aspect-[16/10] bg-[#F6F2E7]">
                    <ResilientImage src={project.cardImage} alt={project.name} />
                    {project.logoImage && (
                      <div className="absolute top-3 left-3 bg-white border border-[#E5DEC9] rounded-lg px-2 py-1 shadow-sm h-9 max-w-[110px] flex items-center justify-center">
                        <img
                          src={project.logoImage}
                          alt=""
                          aria-hidden="true"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="text-xs text-[#555960]">
                      <span className="text-[#766842] font-semibold">
                        {project.publishedStatus}
                      </span>{' '}
                      · {project.category}
                    </div>
                    <h4 className="mt-1.5 font-serif text-xl font-medium text-[#2C2E35]">
                      {project.name}
                    </h4>
                    <p className="mt-1.5 text-xs text-[#555960]">
                      {project.configuration}
                    </p>
                    <div className="mt-auto pt-4 flex gap-2.5">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="flex-1 inline-flex items-center justify-center gap-1 py-2 text-xs font-semibold uppercase tracking-wider text-[#2C2E35] bg-white border border-[#2C2E35] rounded-full hover:bg-[#010101] hover:text-white transition-colors"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleEnquireMatch(project.name)}
                        className="flex-1 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors"
                      >
                        Enquire Now
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div className="mt-8 max-w-2xl">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#766842] hover:underline mb-4"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Matching Options</span>
            </button>

            {confirmation ? (
              <div className="p-6 sm:p-8 bg-[#FAF8F3] border border-[#E5DEC9] rounded-2xl space-y-4">
                <div className="inline-flex items-center gap-2 text-[#766842] text-sm font-semibold">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Enquiry Confirmed · Ref {confirmation.leadId}</span>
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#2C2E35]">
                  We have received your Property Finder enquiry.
                </h3>
                <p className="text-sm text-[#555960]">{confirmation.message}</p>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmation(null);
                    setStep(1);
                    setName('');
                    setMobile('');
                    setEmail('');
                  }}
                  className="px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#2C2E35] bg-white border border-[#E5DEC9] rounded-full"
                >
                  Start a New Search
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleStep4Submit}
                className="p-6 sm:p-8 bg-[#FAF8F3] border border-[#E5DEC9] rounded-2xl space-y-4"
                noValidate
              >
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                  />
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#2C2E35]">
                  Step 4: Receive Brochures &amp; Details
                </h3>
                <p className="text-xs text-[#555960]">
                  Selected focus: <strong className="text-[#2C2E35]">{selectedProject}</strong> ({intent} · {config})
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="finder-name"
                      className="block text-xs font-medium text-[#2C2E35] mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id="finder-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-md border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#2C2E35] focus:border-[#BB9632] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="finder-mobile"
                      className="block text-xs font-medium text-[#2C2E35] mb-1.5"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="finder-mobile"
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-md border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#2C2E35] focus:border-[#BB9632] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="finder-email"
                      className="block text-xs font-medium text-[#2C2E35] mb-1.5"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="finder-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full rounded-md border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#2C2E35] focus:border-[#BB9632] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="finder-contact-method"
                      className="block text-xs font-medium text-[#2C2E35] mb-1.5"
                    >
                      Preferred Contact Method
                    </label>
                    <select
                      id="finder-contact-method"
                      value={preferredContactMethod}
                      onChange={(e) => setPreferredContactMethod(e.target.value)}
                      className="w-full rounded-md border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#2C2E35] focus:border-[#BB9632] focus:outline-none"
                    >
                      <option value="Phone Call">Phone Call</option>
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Email">Email</option>
                    </select>
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] disabled:opacity-60 rounded-full transition-colors"
                >
                  {submitting ? 'Submitting...' : 'Submit Property Finder Enquiry'}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
