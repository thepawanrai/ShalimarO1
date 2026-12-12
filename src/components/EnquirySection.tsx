import { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO } from '../shared/projectsData.ts';
import {
  buildWhatsAppUrl,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../utils/contactLinks.ts';
import { LeadForm } from './LeadForm.tsx';

interface EnquirySectionProps {
  selectedProject?: string;
  sourcePage?: string;
}

const ENQUIRY_PILLARS = [
  'Instant Project Brochures & Floor Plans',
  '14 Residential & Commercial Precinct Comparisons',
  'Guided Township Walkthrough & Site Visits',
  'Verified UP-RERA Registration References',
];

export function EnquirySection({
  selectedProject,
  sourcePage = 'Home Enquiry Section',
}: EnquirySectionProps) {
  const [formMode, setFormMode] = useState<'enquiry' | 'site-visit'>('enquiry');

  const whatsappTarget =
    selectedProject && !selectedProject.includes('General')
      ? selectedProject
      : undefined;

  return (
    <section
      id="enquiry"
      className="py-16 lg:py-24 bg-[#FAF8F3] border-t border-[#E5DEC9]"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Advisory Context with warm-gold underline bars */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#766842]">
              Shalimar OneWorld · Enquiry Desk
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[40px] leading-[1.15] font-medium text-[#2C2E35]">
              REGISTER YOUR INTEREST IN <span className="text-[#BB9632]">ONEWORLD</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#555960]">
              Submit your contact details to receive project brochures, verified RERA summaries, floor plans, or to request a guided site tour in Gomti Nagar Extension, Lucknow.
            </p>

            <div className="mt-8 space-y-4">
              {ENQUIRY_PILLARS.map((item) => (
                <p
                  key={item}
                  className="relative pb-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#2C2E35] border-b border-[#E5DEC9]"
                >
                  {item}
                  <span
                    aria-hidden="true"
                    className="block absolute left-0 -bottom-[1px] w-28 h-[2px] bg-[#BB9632]"
                  />
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={BRAND_INFO.phoneHref}
                onClick={() => trackPhoneClick('enquiry_section', selectedProject)}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#010101] hover:bg-[#2C2E35] rounded-full transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#BB9632]" aria-hidden="true" />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </a>

              <a
                href={buildWhatsAppUrl(whatsappTarget)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('enquiry_section', selectedProject)}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Right Form Surface */}
          <div className="lg:col-span-7 bg-white border border-[#E5DEC9] rounded-2xl p-6 sm:p-10 shadow-xs">
            <div className="flex flex-wrap items-center gap-2 mb-6 pb-4 border-b border-[#E5DEC9]">
              <button
                type="button"
                onClick={() => setFormMode('enquiry')}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full transition-colors ${
                  formMode === 'enquiry'
                    ? 'bg-[#010101] text-white'
                    : 'bg-[#FAF8F3] text-[#555960] hover:text-[#2C2E35]'
                }`}
              >
                Brochure &amp; Details
              </button>
              <button
                type="button"
                onClick={() => setFormMode('site-visit')}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full transition-colors ${
                  formMode === 'site-visit'
                    ? 'bg-[#BB9632] text-white'
                    : 'bg-[#FAF8F3] text-[#555960] hover:text-[#2C2E35]'
                }`}
              >
                Schedule Site Visit
              </button>
            </div>

            <LeadForm
              defaultProject={selectedProject}
              mode={formMode}
              sourcePage={sourcePage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
