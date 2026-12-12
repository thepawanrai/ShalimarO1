import { Link } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { CLUB_ONE_DATA } from '../shared/projectsData.ts';
import { EnquirySection } from '../components/EnquirySection.tsx';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { SeoHead } from '../components/SeoHead.tsx';

export function ClubOnePage() {
  const scrollToEnquiry = () => {
    const el = document.getElementById('enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="bg-[#FAF8F3]">
      <SeoHead
        title="Club One at Shalimar OneWorld Lucknow | Master Community Lifestyle Destination"
        description="Explore Club One at Shalimar OneWorld, Gomti Nagar Extension, Lucknow—featuring wellness, sports courts, mini theatres, indoor games, conference spaces, and multipurpose ballroom."
        image={CLUB_ONE_DATA.coverImage}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Club One', path: '/club-one' },
        ]}
      />

      <section className="relative min-h-[460px] lg:min-h-[540px] flex items-end bg-[#010101] overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={CLUB_ONE_DATA.bannerImage}
            alt="Club One lifestyle destination at Shalimar OneWorld"
            loading="eager"
            className="opacity-80"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/60 to-black/30"
          />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <Link
            to="/#lifestyle"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80 hover:text-[#BB9632] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Master Community Amenities</span>
          </Link>

          <div className="mt-5">
            <img
              src={CLUB_ONE_DATA.logoImage}
              alt="Club One — Shalimar OneWorld"
              className="h-16 sm:h-20 w-auto object-contain"
            />
          </div>

          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5DEC9]">
            {CLUB_ONE_DATA.classification} · Gomti Nagar Extension, Lucknow
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-white max-w-3xl">
            {CLUB_ONE_DATA.name} — {CLUB_ONE_DATA.headline}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl">
            {CLUB_ONE_DATA.overview}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={scrollToEnquiry}
              className="px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors"
            >
              Enquire About Township &amp; Club Access
            </button>
          </div>

          <div className="mt-8 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/75">
            <span className="font-mono tabular-nums">
              Published Promoter RERA Reference: {CLUB_ONE_DATA.promoterRera} (Verify at www.up-rera.in)
            </span>
            <span>Official Visual / Artist Impression</span>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#766842]">
                Lifestyle Destination Overview
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#2C2E35]">
                16 Curated Wellness, Sports &amp; Celebration Facilities
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#555960]">
                Club One is designed exclusively as a social, wellness, and recreational destination within Shalimar OneWorld—not a standalone residential apartment tower. Access, membership terms, and operational timelines are subject to developer policies and should be verified prior to purchase.
              </p>
              <div className="mt-6 aspect-[4/3] rounded-2xl overflow-hidden border border-[#E5DEC9] bg-[#FAF8F3]">
                <ResilientImage
                  src={CLUB_ONE_DATA.coverImage}
                  alt="Club One exterior and social spaces"
                  caption="Official Visual / Artist Impression"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CLUB_ONE_DATA.facilities.map((facility, idx) => (
                  <div
                    key={facility}
                    className="flex items-center justify-between gap-4 p-5 bg-[#FAF8F3] border border-[#E5DEC9] hover:border-[#BB9632] rounded-2xl transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Check
                        className="w-4 h-4 text-[#766842] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium text-[#2C2E35]">
                        {facility}
                      </span>
                    </div>
                    <span className="font-mono tabular-nums text-xs text-[#766842] font-semibold">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnquirySection
        selectedProject="Club One (Lifestyle Destination Enquiry)"
        sourcePage="/club-one"
      />
    </main>
  );
}
