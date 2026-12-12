import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BRAND_INFO } from '../shared/projectsData.ts';
import { SeoHead } from '../components/SeoHead.tsx';

interface LegalPageProps {
  mode: 'privacy' | 'terms' | 'disclaimer';
}

export function LegalPage({ mode }: LegalPageProps) {
  const titles = {
    privacy: 'Privacy Policy',
    terms: 'Terms and Conditions',
    disclaimer: 'Disclaimer & RERA Disclosure',
  };

  return (
    <main className="py-16 lg:py-24 bg-[#FAF8F3] min-h-[70vh]">
      <SeoHead
        title={`${titles[mode]} | Shalimar OneWorld Lucknow`}
        description={`${titles[mode]} for the Shalimar OneWorld Master Community enquiry and information portal, Gomti Nagar Extension, Lucknow.`}
      />

      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#766842] hover:text-[#9E7D24]"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Shalimar OneWorld Master Community</span>
        </Link>

        <h1 className="mt-6 font-serif text-3xl sm:text-4xl font-medium text-[#2C2E35]">
          {titles[mode]}
        </h1>

        <div className="mt-8 bg-white border border-[#E5DEC9] rounded-2xl p-6 sm:p-10 space-y-6 text-sm leading-relaxed text-[#555960]">
          {mode === 'privacy' && (
            <>
              <p>
                Your privacy is important to us. Contact details submitted through this Shalimar OneWorld information portal—such as your name, phone number, email address, and unit preferences—are used solely to respond to your property enquiries, share official brochures or public UP-RERA records, and coordinate guided site visits in Gomti Nagar Extension, Lucknow.
              </p>
              <p>
                We do not sell personal contact information to unrelated third-party data brokers. For data updates, enquiry follow-ups, or removal requests, please contact our project desk directly at{' '}
                <a
                  href={BRAND_INFO.phoneHref}
                  className="text-[#2C2E35] font-semibold underline decoration-[#BB9632]"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
                .
              </p>
            </>
          )}

          {mode === 'terms' && (
            <>
              <p>
                This website is presented by GreenNest Realtors, an Authorised Channel Partner of Shalimar Corp, as a marketing and project enquiry portal showcasing residential and commercial developments within Shalimar OneWorld, Gomti Nagar Extension, Lucknow.
              </p>
              <p>
                Information presented on this website—including project summaries, configurations, architectural visuals, floor plans, and brochures—is compiled from official developer publications for general informational purposes and does not constitute a binding legal offer, allotment, or contract.
              </p>
              <p>
                All bookings, allotments, payment schedules, possession timelines, and agreements are executed strictly in accordance with official developer documentation and applicable UP-RERA regulations.
              </p>
            </>
          )}

          {mode === 'disclaimer' && (
            <>
              <p>
                <strong className="text-[#2C2E35]">Developer &amp; Channel Partner Disclosure:</strong>{' '}
                Shalimar Corp / Shalimar Lakecity Pvt. Ltd. is the developer of Shalimar OneWorld. This portal is operated by GreenNest Realtors, an Authorised Channel Partner of Shalimar Corp, for marketing, lead generation, and buyer enquiry assistance.
              </p>
              <p>
                <strong className="text-[#2C2E35]">Verification of Details:</strong>{' '}
                Project details, availability, specifications, floor plans, facilities, and prices are subject to change and must be independently verified by prospective buyers, including through the official Uttar Pradesh RERA portal (www.up-rera.in) and developer documentation, before making any purchase decision.
              </p>
              <p>
                <strong className="text-[#2C2E35]">Visuals &amp; Published Status:</strong>{' '}
                Architectural images and renders displayed on this site are official project visuals / artist impressions and should not be construed as guaranteed final deliverables. Published statuses (Ongoing / Completed) reflect classifications on the official project site when reviewed and do not guarantee current inventory.
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
