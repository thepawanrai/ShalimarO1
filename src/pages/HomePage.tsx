import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Home,
  Layers,
  MapPin,
  Maximize2,
  ShieldCheck,
  Sparkles,
  Trees,
  Waves,
  X,
} from 'lucide-react';
import {
  CLUB_ONE_DATA,
  COMMERCIAL_PROJECTS,
  LIFESTYLE_FEATURES,
  PROJECTS,
  RESIDENTIAL_PROJECTS,
  TOWNSHIP_HIGHLIGHTS,
  TOWNSHIP_INFO,
} from '../shared/projectsData.ts';
import { EnquirySection } from '../components/EnquirySection.tsx';
import { ProjectCard } from '../components/ProjectCard.tsx';
import { PropertyFinder } from '../components/PropertyFinder.tsx';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { SeoHead } from '../components/SeoHead.tsx';


const CONFIGURATION_OVERVIEW = [
  {
    type: '2 BHK Apartments',
    projects: 'Shalimar Whispering Woods & Select Towers',
    samplePlan: '/assets/floor-plans/whispering-woods-plan-1.jpg',
  },
  {
    type: '3 BHK & 3 BHK + Servant',
    projects: 'Twenty One, Marbella, Belvedere Court & Vista',
    samplePlan: '/assets/floor-plans/marbella-plan-1.jpg',
  },
  {
    type: '4 BHK + Study & Skyvillas',
    projects: 'Shalimar Pinnacle, Valencia Towers & Belvedere Suites',
    samplePlan: '/assets/floor-plans/pinnacle-plan-1.jpg',
  },
  {
    type: 'Independent Luxury Villas',
    projects: 'Valencia County East & Phase II (37–83 Units)',
    samplePlan: '/assets/floor-plans/valencia-county-east-p2-plan-1.jpg',
  },
];

function getHighlightIcon(index: number) {
  const icons = [Compass, Waves, Home, Building2, Sparkles, ShieldCheck, Trees, Layers];
  return icons[index % icons.length];
}

interface HomePageProps {
  selectedProjectForEnquiry: string;
  onSelectProjectForEnquiry: (projectName: string) => void;
  onOpenEnquiryModal: (projectName?: string, mode?: 'enquiry' | 'site-visit') => void;
}

export function HomePage({
  selectedProjectForEnquiry,
  onOpenEnquiryModal,
}: HomePageProps) {
  const [activeLifestyleId, setActiveLifestyleId] = useState<string>(
    LIFESTYLE_FEATURES[0].id
  );
  const [showMapModal, setShowMapModal] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      else if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i !== null
            ? (i - 1 + TOWNSHIP_INFO.galleryImages.length) %
              TOWNSHIP_INFO.galleryImages.length
            : null
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((i) =>
          i !== null ? (i + 1) % TOWNSHIP_INFO.galleryImages.length : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  const activeLifestyle = useMemo(
    () =>
      LIFESTYLE_FEATURES.find((f) => f.id === activeLifestyleId) ||
      LIFESTYLE_FEATURES[0],
    [activeLifestyleId]
  );

  const commercialProject = COMMERCIAL_PROJECTS[0];

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="bg-white">
      <SeoHead
        title="Shalimar OneWorld | 212-Acre Master Community, Gomti Nagar Extension, Lucknow"
        description="Explore 14 residential developments, Shalimar Business District, and Club One at Shalimar OneWorld, Gomti Nagar Extension, Lucknow. Request floor plans, brochures, and guided site visits."
        image="/assets/township/oneworld-hero.jpg"
        breadcrumbs={[{ name: 'Home', path: '/' }]}
        structuredData={{
          '@type': 'Residence',
          name: 'Shalimar OneWorld Master Community',
          description: TOWNSHIP_INFO.introLead,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Gomti Nagar Extension, Lucknow',
            addressRegion: 'Uttar Pradesh',
            addressCountry: 'IN',
          },
        }}
      />

      {/* =========================================================
          1. FULL-BLEED CINEMATIC HERO BANNER (85vh)
      ========================================================= */}
      <section
        id="hero"
        className="relative h-[82vh] min-h-[540px] max-h-[820px] flex items-center justify-center bg-[#010101] overflow-hidden"
      >
        <div className="absolute inset-0">
          <ResilientImage
            src={TOWNSHIP_INFO.heroImage}
            alt="Shalimar OneWorld Master Community, Gomti Nagar Extension, Lucknow"
            loading="eager"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/50"
          />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 text-center text-white pt-14">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] leading-[1.08] font-medium text-white max-w-4xl mx-auto">
            SHALIMAR ONEWORLD
          </h1>
          <p className="mt-4 text-sm sm:text-lg text-white/90 max-w-2xl mx-auto">
            212-Acre Master Community featuring luxury apartments, private villas, commercial towers, and Club One around a serene 1.5-acre central lake.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() =>
                onOpenEnquiryModal('Shalimar OneWorld Township (General)', 'enquiry')
              }
              className="px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors whitespace-nowrap"
            >
              Download Brochure &amp; Layouts
            </button>
            <button
              type="button"
              onClick={scrollToProjects}
              className="px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white border border-white/80 hover:bg-white hover:text-[#010101] rounded-full transition-colors whitespace-nowrap"
            >
              Explore All 15 Projects
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. CURVED OVERLAPPING MASTER OVERVIEW SHEET (-57px)
      ========================================================= */}
      <section className="relative z-10 -mt-14 bg-white rounded-t-[30px] pt-10 pb-10 border-b border-[#E5DEC9] shadow-[0_-10px_30px_rgba(0,0,0,0.08)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center pb-8 border-b border-[#E5DEC9]">
            <div className="lg:col-span-4 lg:border-r lg:border-[#E5DEC9] lg:pr-8 flex justify-center lg:justify-start">
              <div className="inline-flex items-center gap-4 bg-[#010101] px-5 py-3.5 rounded-2xl border border-[#BB9632]/40 shadow-sm">
                <img
                  src={TOWNSHIP_INFO.logoImage}
                  alt="Shalimar OneWorld Official Emblem"
                  className="h-12 w-auto object-contain"
                />
                <div className="text-left border-l border-white/15 pl-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#BB9632]">
                    Integrated
                  </p>
                  <p className="text-xs text-white/85">
                    Master Community
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 text-center lg:text-left">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#2C2E35]">
                2, 3, 4 BHK Residences, Villas &amp; Business District at Shalimar OneWorld
              </h2>
              <p className="mt-1.5 font-semibold text-base sm:text-lg text-[#766842]">
                Pricing, Floor Plans &amp; RERA Dossiers Available On Request
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <MapPin className="w-6 h-6 text-[#BB9632] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-sans text-sm sm:text-base font-semibold text-[#766842]">
                  212 Acres
                </h3>
                <p className="text-xs text-[#555960]">Master-Planned Community</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Home className="w-6 h-6 text-[#BB9632] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-sans text-sm sm:text-base font-semibold text-[#766842]">
                  14 Residential Projects
                </h3>
                <p className="text-xs text-[#555960]">Apartments, Skyvillas &amp; Villas</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Building2 className="w-6 h-6 text-[#BB9632] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-sans text-sm sm:text-base font-semibold text-[#766842]">
                  Business District
                </h3>
                <p className="text-xs text-[#555960]">Commercial Offices &amp; Retail</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Waves className="w-6 h-6 text-[#BB9632] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-sans text-sm sm:text-base font-semibold text-[#766842]">
                  Club One &amp; Central Lake
                </h3>
                <p className="text-xs text-[#555960]">~1.5-Acre Water Anchor</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. MASTER PROPERTY FINDER WIZARD
      ========================================================= */}
      <PropertyFinder />

      {/* =========================================================
          4. WARM GOLD GRADIENT HIGHLIGHTS STRIP
      ========================================================= */}
      <section className="py-14 lg:py-16 bg-[#FAF8F3] border-b border-[#E5DEC9]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#766842]">
              Key Township Highlights
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#2C2E35]">
              Designed Around Scale, Greens &amp; Urban Convenience
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {TOWNSHIP_HIGHLIGHTS.map((item, idx) => {
              const Icon = getHighlightIcon(idx);
              return (
                <div
                  key={item.label}
                  className="bronze-highlight-card rounded-[26px] p-5 sm:p-6 flex items-center gap-4 border border-[#BB9632]/25"
                >
                  <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shrink-0 text-[#BB9632] shadow-xs border border-[#E5DEC9]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-sans text-base sm:text-lg font-semibold text-[#2C2E35] tabular-nums">
                      {item.value}
                    </p>
                    <p className="text-xs text-[#555960] mt-0.5">{item.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          4. INTERACTIVE MASTER COMMUNITY PROJECTS (3D FLIP-CARDS + FILTER)
      ========================================================= */}
      <section id="projects" className="py-16 lg:py-24 bg-white border-b border-[#E5DEC9]">
        <div id="residential" className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#766842]">
                OneWorld Master Community · {RESIDENTIAL_PROJECTS.length} Residential +{' '}
                {COMMERCIAL_PROJECTS.length} Commercial
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] font-medium text-[#2C2E35]">
                Explore Communities Within Shalimar OneWorld
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#555960]">
                Hover over any card to inspect project highlights, open full details, or compare residences side by side.
              </p>
            </div>

            <Link
              to="/compare"
              className="self-start lg:self-auto inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#2C2E35] border border-[#2C2E35] hover:bg-[#010101] hover:text-white rounded-full transition-colors whitespace-nowrap"
            >
              <span>Compare Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onEnquire={(name) => onOpenEnquiryModal(name, 'enquiry')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          5. STAGGERED ARCHITECTURAL GALLERY
      ========================================================= */}
      <section id="gallery" className="py-16 lg:py-24 bg-[#FAF8F3] border-b border-[#E5DEC9]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#766842]">
              Visual Showcase
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#2C2E35]">
              Life &amp; Architecture Across OneWorld
            </h2>
            <p className="mt-2 text-sm text-[#555960]">
              Click any visual to inspect the full-screen township gallery
            </p>
          </div>

          <div className="mt-10 lg:mt-16 grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-start">
            {TOWNSHIP_INFO.galleryImages.map((img, idx) => {
              const staggerClass =
                idx === 1 || idx === 4 ? 'lg:mt-12' : 'lg:mt-0';
              return (
                <button
                  key={img}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`group relative aspect-[4/3] w-full rounded-[20px] overflow-hidden border border-[#E5DEC9] bg-[#F6F2E7] ${staggerClass}`}
                >
                  <ResilientImage
                    src={img}
                    alt={`Shalimar OneWorld visual ${idx + 1}`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-3 right-3 p-2 rounded-full bg-[#010101]/75 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          6. INTERACTIVE STICKY-NAV AMENITIES SHOWCASE
      ========================================================= */}
      <section id="amenities" className="py-16 lg:py-24 bg-white border-b border-[#E5DEC9]">
        <div id="lifestyle" className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#766842]">
              Amenities &amp; Club One
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#2C2E35]">
              Curated Lifestyle Across Every District
            </h2>
            <p className="mt-2.5 text-sm text-[#555960]">
              Select a lifestyle pillar to preview township spaces, sports courts, lakeside dining, and Club One offerings.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Sticky Pill Selector matching section.amenities .amenities_nav */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-2.5">
              {LIFESTYLE_FEATURES.map((item, idx) => {
                const isActive = item.id === activeLifestyle.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveLifestyleId(item.id)}
                    className={`w-full p-[1px] rounded-[28px] transition-all text-left block ${
                      isActive ? 'amenity-pill-active' : 'amenity-pill-idle'
                    }`}
                  >
                    <span
                      className={`flex items-center justify-between gap-4 px-5 py-3.5 rounded-[27px] transition-colors ${
                        isActive
                          ? 'bg-transparent text-[#2C2E35]'
                          : 'bg-white text-[#2C2E35] hover:bg-[#FAF8F3]'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className="font-mono text-xs font-semibold text-[#766842] tabular-nums shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-sm sm:text-base font-medium truncate">
                          {item.title}
                        </span>
                      </span>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-[#2C2E35]' : 'text-[#555960]/50'
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                );
              })}

              <div className="pt-4 flex flex-wrap gap-3">
                <Link
                  to="/club-one"
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#010101] hover:bg-[#2C2E35] border border-[#BB9632]/40 rounded-full transition-colors"
                >
                  <img
                    src={CLUB_ONE_DATA.logoImage}
                    alt=""
                    aria-hidden="true"
                    className="h-5 w-auto object-contain"
                  />
                  <span>Explore Club One (16 Facilities)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#BB9632]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Visual Showcase Card */}
            <div className="lg:col-span-7 bg-[#FAF8F3] border border-[#E5DEC9] rounded-[24px] overflow-hidden">
              <div className="aspect-[16/10] bg-[#F6F2E7] relative">
                <ResilientImage
                  src={activeLifestyle.image}
                  alt={activeLifestyle.title}
                  className="h-full w-full object-cover"
                />
                {activeLifestyle.id === 'club-one' && (
                  <div className="absolute top-4 left-4 rounded-xl bg-[#010101]/90 border border-[#BB9632]/50 px-3 py-2 shadow-lg">
                    <img
                      src={CLUB_ONE_DATA.logoImage}
                      alt="Club One at Shalimar OneWorld"
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                )}
                <div className="bg-[#BB9632] text-white px-5 py-2.5 flex items-center justify-between text-xs sm:text-sm font-medium">
                  <span>{activeLifestyle.category}</span>
                  <span>{activeLifestyle.imageNote}</span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#2C2E35]">
                  {activeLifestyle.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#555960]">
                  {activeLifestyle.summary}
                </p>
                <ul className="pt-4 border-t border-[#E5DEC9] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#2C2E35]">
                  {activeLifestyle.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#766842] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          7. FLOOR PLANS & CONFIGURATIONS SHOWCASE
      ========================================================= */}
      <section id="floor-plans" className="py-16 lg:py-22 bg-[#FAF8F3] border-b border-[#E5DEC9]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#766842]">
              Floor Plans &amp; Configurations
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#2C2E35]">
              Layouts &amp; Unit Mix Across OneWorld
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Framed Floor Plan Previews matching .floor_img overlay CTA */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CONFIGURATION_OVERVIEW.map((item) => (
                <div
                  key={item.type}
                  className="bg-white border border-[#E5DEC9] rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-[#FAF8F3] p-3 flex items-center justify-center overflow-hidden">
                    <ResilientImage
                      src={item.samplePlan}
                      alt={`${item.type} sample layout`}
                      className="h-full w-full object-contain blur-[2px] opacity-85"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        onOpenEnquiryModal(
                          'Shalimar OneWorld Township (General)',
                          'enquiry'
                        )
                      }
                      className="absolute px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white bg-[#010101]/90 hover:bg-[#BB9632] rounded-full shadow-md transition-colors whitespace-nowrap"
                    >
                      Unlock Floor Plan
                    </button>
                  </div>
                  <div className="p-4 border-t border-[#E5DEC9]">
                    <p className="font-sans text-sm font-semibold text-[#2C2E35]">
                      {item.type}
                    </p>
                    <p className="mt-0.5 text-xs text-[#555960]">{item.projects}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Configuration & Rate-Sheet Breakdown */}
            <div className="lg:col-span-6 bg-white border border-[#E5DEC9] rounded-2xl p-6 sm:p-8 space-y-4">
              <h3 className="font-serif text-2xl font-medium text-[#2C2E35]">
                Configurations &amp; Commercial Destinations
              </h3>
              <p className="text-xs text-[#555960]">
                Select any category below to request verified brochures, floor dimensions, and current availability sheets.
              </p>

              <div className="divide-y divide-[#E5DEC9]">
                {[
                  {
                    title: '2 & 3 BHK High-Rise Residences',
                    sub: 'Whispering Woods, Twenty One, Marbella, Belvedere Court & Vista',
                    target: 'Shalimar Whispering Woods',
                  },
                  {
                    title: '4 BHK + Study & Skyvillas / Duplexes',
                    sub: 'Shalimar Pinnacle, Valencia Towers & Belvedere Suites',
                    target: 'Shalimar Pinnacle',
                  },
                  {
                    title: 'Independent Luxury Villas (4 BHK)',
                    sub: 'Valencia County East & Phase II Gated Enclaves',
                    target: 'Shalimar Valencia County East Phase II',
                  },
                  {
                    title: 'Commercial Spaces & Offices',
                    sub: commercialProject ? commercialProject.name : 'Shalimar Business District',
                    target: commercialProject?.name || 'Shalimar Business District',
                  },
                ].map((row) => (
                  <div
                    key={row.title}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#2C2E35]">
                        {row.title}
                      </p>
                      <p className="text-xs text-[#555960] mt-0.5">{row.sub}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenEnquiryModal(row.target, 'enquiry')}
                      className="self-start sm:self-auto px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors whitespace-nowrap shrink-0"
                    >
                      Price &amp; Plans
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          9. LOCATION ADVANTAGE FULL-BLEED BANNER + MAP
      ========================================================= */}
      <section id="location" className="relative bg-white overflow-hidden">
        <div className="relative min-h-[460px] lg:min-h-[540px] flex items-center">
          <div className="absolute inset-0">
            <ResilientImage
              src={TOWNSHIP_INFO.lakeBannerImage}
              alt="Lake District at Shalimar OneWorld, Gomti Nagar Extension, Lucknow"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#010101]/88 via-[#010101]/60 to-[#010101]/25"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white via-white/30 to-transparent"
            />
          </div>

          <div className="relative z-10 w-full mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-16">
            <div className="max-w-xl text-white">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E5DEC9]">
                Location Advantage
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-white">
                Gomti Nagar Extension, Lucknow
              </h2>

              <ul className="mt-6 space-y-3.5 text-sm sm:text-base">
                {[
                  'Positioned along Shaheed Path & Gomti River corridor',
                  '~1.5-Acre Central Lake District & landscaped promenades',
                  'Club One recreational & wellness destination inside township',
                  'Shalimar Business District integrated commercial hub',
                  'Proposed 300-Bed Hospital & 2 School campuses planned on site',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <MapPin
                      className="w-5 h-5 text-[#BB9632] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="font-medium text-white/95">{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiryModal(
                      'Shalimar OneWorld Township (General)',
                      'site-visit'
                    )
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Schedule Guided Site Visit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowMapModal((v) => !v)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white border border-white/75 hover:bg-white hover:text-[#2C2E35] rounded-full transition-colors whitespace-nowrap"
                >
                  <span>{showMapModal ? 'Hide Township Map' : 'View Interactive Map'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {showMapModal && (
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-8">
            <div className="h-[380px] rounded-2xl overflow-hidden border border-[#E5DEC9]">
              <iframe
                title="Map of Shalimar OneWorld, Gomti Nagar Extension, Lucknow"
                src="https://maps.google.com/maps?q=Shalimar%20OneWorld%2C%20Gomti%20Nagar%20Extension%2C%20Lucknow%2C%20Uttar%20Pradesh&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        )}
      </section>

      {/* =========================================================
          10. ABOUT THE DEVELOPER & MASTERPLAN COLLABORATORS
      ========================================================= */}
      <section
        id="about-oneworld"
        className="py-16 lg:py-22 bg-white border-t border-[#E5DEC9]"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="p-7 sm:p-9 bg-[#010101] rounded-2xl shadow-[0_8px_30px_rgba(1,1,1,0.16)] border border-[#BB9632]/35 text-center text-white">
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#BB9632]">
                  Developed By
                </p>
                <div className="mt-4 flex justify-center">
                  <img
                    src={TOWNSHIP_INFO.logoImage}
                    alt="Shalimar OneWorld"
                    className="h-14 w-auto object-contain"
                  />
                </div>
                <p className="mt-2.5 text-xs uppercase tracking-widest text-[#E5DEC9]/80">
                  Shalimar Corp · Shalimar Lakecity Pvt. Ltd.
                </p>

                <div className="mt-6 pt-5 border-t border-white/15">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#BB9632] mb-3.5">
                    Masterplan &amp; Architectural Partners
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {TOWNSHIP_INFO.designPartners.map((partner) => (
                      <div
                        key={partner.name}
                        title={`${partner.name} — ${partner.role}`}
                        className={`rounded-xl px-3 py-2.5 flex flex-col items-center justify-center min-h-[64px] border ${
                          partner.logoTheme === 'light'
                            ? 'bg-white border-[#E5DEC9] text-[#2C2E35]'
                            : 'bg-[#121316] border-white/15 text-white'
                        }`}
                      >
                        <img
                          src={partner.logoImage}
                          alt={partner.name}
                          className="h-7 w-auto max-w-full object-contain"
                        />
                        <span
                          className={`mt-1.5 text-[10px] leading-tight truncate max-w-full ${
                            partner.logoTheme === 'light'
                              ? 'text-[#555960]'
                              : 'text-white/70'
                          }`}
                        >
                          {partner.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#766842]">
                Masterplan Architecture &amp; Collaborators
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2C2E35]">
                {TOWNSHIP_INFO.introHeadline}
              </h2>
              <p className="text-base leading-relaxed text-[#2C2E35]">
                {TOWNSHIP_INFO.introLead}
              </p>
              <p className="text-sm leading-relaxed text-[#555960]">
                {TOWNSHIP_INFO.introBody}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiryModal('Shalimar OneWorld Township (General)', 'site-visit')
                  }
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#2C2E35] border border-[#2C2E35] hover:bg-[#010101] hover:text-white rounded-full transition-colors"
                >
                  <span>Schedule Site Visit</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                {commercialProject && (
                  <Link
                    to={`/projects/${commercialProject.slug}`}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors"
                  >
                    <span>Explore {commercialProject.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          11. INLINE ENQUIRY SECTION
      ========================================================= */}
      <EnquirySection
        selectedProject={selectedProjectForEnquiry}
        sourcePage="Homepage Enquiry Section"
      />

      {/* =========================================================
          LIGHTBOX FOR STAGGERED GALLERY
      ========================================================= */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Township visual gallery"
          className="fixed inset-0 z-50 flex flex-col bg-black/92 text-white"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-sm font-medium tabular-nums">
              Shalimar OneWorld · Visual {lightboxIdx + 1} of{' '}
              {TOWNSHIP_INFO.galleryImages.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close gallery"
              className="p-2 rounded-full bg-white/10 hover:bg-white/20"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div
            className="relative flex-1 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIdx(
                  (lightboxIdx - 1 + TOWNSHIP_INFO.galleryImages.length) %
                    TOWNSHIP_INFO.galleryImages.length
                )
              }
              aria-label="Previous visual"
              className="p-2.5 rounded-full bg-black/60 border border-white/20 hover:bg-black text-white mr-3"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <img
              src={TOWNSHIP_INFO.galleryImages[lightboxIdx]}
              alt={`Shalimar OneWorld visual ${lightboxIdx + 1}`}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] w-auto object-contain rounded-lg"
            />
            <button
              type="button"
              onClick={() =>
                setLightboxIdx((lightboxIdx + 1) % TOWNSHIP_INFO.galleryImages.length)
              }
              aria-label="Next visual"
              className="p-2.5 rounded-full bg-black/60 border border-white/20 hover:bg-black text-white ml-3"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
