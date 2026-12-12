import { Calendar, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO } from '../shared/projectsData.ts';
import { EnquirySection } from '../components/EnquirySection.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import {
  buildWhatsAppUrl,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../utils/contactLinks.ts';

export function ContactPage() {
  return (
    <main className="bg-[#FAF8F3]">
      <SeoHead
        title="Contact & Site Visits | Shalimar OneWorld Lucknow"
        description="Connect with the Shalimar OneWorld enquiry desk for official project brochures, floor plans, RERA verification assistance, and guided site visits in Gomti Nagar Extension, Lucknow."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />

      <section className="py-14 lg:py-20 bg-white border-b border-[#E5DEC9]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#766842]">
            Shalimar OneWorld · Enquiry &amp; Site Visit Desk
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-[#2C2E35]">
            Connect With Our Lucknow Project Desk
          </h1>
          <p className="mt-4 text-base text-[#555960] max-w-2xl">
            Reach out for project comparisons, official brochures, floor plan dimensions, RERA reference checks, or to schedule a guided site visit at Shalimar OneWorld, Gomti Nagar Extension, Lucknow.
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href={BRAND_INFO.phoneHref}
              onClick={() => trackPhoneClick('contact_page')}
              className="p-6 bg-[#F6F2E7] border border-[#E5DEC9] rounded-2xl hover:border-[#BB9632] transition-colors"
            >
              <Phone className="w-5 h-5 text-[#766842]" aria-hidden="true" />
              <p className="mt-3 text-xs text-[#555960]">Direct Call Desk</p>
              <p className="mt-1 text-lg font-semibold text-[#2C2E35] tabular-nums">
                {BRAND_INFO.phoneDisplay}
              </p>
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('contact_page')}
              className="p-6 bg-[#F6F2E7] border border-[#E5DEC9] rounded-2xl hover:border-[#BB9632] transition-colors"
            >
              <MessageCircle className="w-5 h-5 text-[#766842]" aria-hidden="true" />
              <p className="mt-3 text-xs text-[#555960]">WhatsApp Brochure Desk</p>
              <p className="mt-1 text-lg font-semibold text-[#2C2E35] tabular-nums">
                {BRAND_INFO.whatsappDisplay}
              </p>
            </a>

            <a
              href="#enquiry"
              className="p-6 bg-[#F6F2E7] border border-[#E5DEC9] rounded-2xl hover:border-[#BB9632] transition-colors"
            >
              <Calendar className="w-5 h-5 text-[#766842]" aria-hidden="true" />
              <p className="mt-3 text-xs text-[#555960]">Guided Township Tour</p>
              <p className="mt-1 text-lg font-semibold text-[#2C2E35]">
                Schedule Site Visit
              </p>
            </a>
          </div>
        </div>
      </section>

      <EnquirySection sourcePage="/contact" />

      <section className="py-16 bg-white border-t border-[#E5DEC9]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#766842]">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>Shalimar OneWorld Township Location</span>
          </div>
          <div className="mt-4 h-[360px] rounded-2xl overflow-hidden border border-[#E5DEC9]">
            <iframe
              title="Map of Shalimar OneWorld, Gomti Nagar Extension, Lucknow"
              src="https://maps.google.com/maps?q=Shalimar%20OneWorld%2C%20Gomti%20Nagar%20Extension%2C%20Lucknow%2C%20Uttar%20Pradesh&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
