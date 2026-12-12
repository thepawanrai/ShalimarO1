import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  Building2,
  Calendar,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  Dumbbell,
  ExternalLink,
  FileText,
  Footprints,
  Home,
  Layers,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  Scale,
  ShieldCheck,
  Sparkles,
  Trees,
  Users,
  Waves,
  X,
  Zap,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BRAND_INFO, PROJECTS, getProjectBySlug } from '../shared/projectsData.ts';
import { useComparison } from '../components/ComparisonContext.tsx';
import { EnquirySection } from '../components/EnquirySection.tsx';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { trackEvent } from '../utils/analytics.ts';
import {
  buildWhatsAppUrl,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../utils/contactLinks.ts';

interface LightboxItem {
  src: string;
  title: string;
  downloadable?: boolean;
}

interface ProjectDetailPageProps {
  onOpenEnquiryModal?: (
    projectName?: string,
    mode?: 'enquiry' | 'site-visit'
  ) => void;
}

const SECTION_LINKS = [
  { id: 'overview', label: 'Overview & Gallery' },
  { id: 'amenities', label: 'Amenities' },
  { id: 'specifications', label: 'Specifications' },
  { id: 'floor-plans', label: 'Floor Plans' },
  { id: 'why-choose', label: 'Highlights' },
  { id: 'location', label: 'Location' },
];

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

function getAmenityIcon(label: string) {
  const text = label.toLowerCase();
  if (text.includes('pool') || text.includes('swim') || text.includes('water')) {
    return Waves;
  }
  if (text.includes('gym') || text.includes('fitness') || text.includes('health')) {
    return Dumbbell;
  }
  if (text.includes('yoga') || text.includes('meditation') || text.includes('spa')) {
    return Sparkles;
  }
  if (
    text.includes('garden') ||
    text.includes('park') ||
    text.includes('green') ||
    text.includes('lawn') ||
    text.includes('landscape') ||
    text.includes('tree')
  ) {
    return Trees;
  }
  if (text.includes('jog') || text.includes('walk') || text.includes('track') || text.includes('cycle')) {
    return Footprints;
  }
  if (text.includes('park') || text.includes('car') || text.includes('ev')) {
    return Car;
  }
  if (text.includes('security') || text.includes('cctv') || text.includes('gated') || text.includes('fire')) {
    return ShieldCheck;
  }
  if (text.includes('lift') || text.includes('elevator') || text.includes('lobby')) {
    return ArrowUpDown;
  }
  if (text.includes('power') || text.includes('backup') || text.includes('solar')) {
    return Zap;
  }
  if (text.includes('club') || text.includes('banquet') || text.includes('lounge') || text.includes('party')) {
    return Users;
  }
  return Check;
}

function getFloorPlanLabel(src: string, index: number): string {
  const lower = src.toLowerCase();
  if (lower.includes('site') || lower.includes('master')) {
    return 'Master / Site Layout';
  }
  if (lower.includes('typ')) {
    return `Typical Floor Plan ${index + 1}`;
  }
  if (lower.includes('villa') || lower.includes('unit')) {
    return `Unit Floor Plan ${index + 1}`;
  }
  return `Floor Plan Layout ${index + 1}`;
}

export function ProjectDetailPage({ onOpenEnquiryModal }: ProjectDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const { isSelected, toggleCompare } = useComparison();
  const prefersReducedMotion = useReducedMotion();

  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [activeFloorPlanIdx, setActiveFloorPlanIdx] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [showMap, setShowMap] = useState(false);
  const [lightboxList, setLightboxList] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const touchStartX = useRef<number | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(heroScrollProgress, [0, 1], ['0%', '16%']);
  const heroImageScale = useTransform(heroScrollProgress, [0, 1], [1.03, 1.12]);

  useEffect(() => {
    setActiveGalleryIdx(0);
    setActiveFloorPlanIdx(0);
    setActiveSection('overview');
    setShowMap(false);
    setLightboxList([]);
    setZoomScale(1);
  }, [slug]);

  useEffect(() => {
    if (project) {
      trackEvent('project_detail_view', {
        project_name: project.name,
        category: project.category,
        rera_number: project.reraNumber,
      });
    }
  }, [project]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    SECTION_LINKS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [slug]);

  const openLightbox = (items: LightboxItem[], startIndex: number) => {
    setLightboxList(items);
    setLightboxIndex(startIndex);
    setZoomScale(1);
  };

  const closeLightbox = useCallback(() => {
    setLightboxList([]);
    setZoomScale(1);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      lightboxList.length > 0
        ? (prev - 1 + lightboxList.length) % lightboxList.length
        : 0
    );
    setZoomScale(1);
  }, [lightboxList.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      lightboxList.length > 0 ? (prev + 1) % lightboxList.length : 0
    );
    setZoomScale(1);
  }, [lightboxList.length]);

  useEffect(() => {
    if (lightboxList.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxList.length, closeLightbox, showPrev, showNext]);

  const uniqueVisuals = useMemo(() => {
    if (!project) return [];
    const seen = new Set<string>();
    const list: string[] = [];
    for (const src of [project.heroImage, project.cardImage, ...project.galleryImages]) {
      if (src && !seen.has(src)) {
        seen.add(src);
        list.push(src);
      }
    }
    return list;
  }, [project]);

  if (!project) {
    return (
      <main className="py-24 bg-[#FAF8F3] min-h-[70vh]">
        <SeoHead
          title="Project Not Found | Shalimar OneWorld Lucknow"
          description="The requested Shalimar OneWorld project record could not be found."
        />
        <div className="mx-auto max-w-2xl px-4 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#766842]">
            Project Record Not Found
          </p>
          <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#2C2E35]">
            The requested Shalimar OneWorld project could not be located.
          </h1>
          <p className="mt-4 text-sm text-[#555960]">
            Browse our complete directory of 14 residential projects and Shalimar Business District on the Master Community page.
          </p>
          <div className="mt-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to OneWorld Master Community</span>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const missingText = 'Available on request';
  const compared = isSelected(project.slug);
  const isCommercial = project.category === 'Commercial';

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const triggerEnquiry = (mode: 'enquiry' | 'site-visit' = 'enquiry') => {
    if (onOpenEnquiryModal) {
      onOpenEnquiryModal(project.name, mode);
    } else {
      scrollToSection('enquiry');
    }
  };

  const handleBrochureClick = () => {
    trackEvent('brochure_request', {
      project_name: project.name,
      has_official_pdf: Boolean(project.brochureUrl),
    });
  };

  const floorPlanItems: LightboxItem[] = project.floorPlanImages.map(
    (src, idx) => ({
      src,
      title: `${project.name} — ${getFloorPlanLabel(src, idx)}`,
      downloadable: true,
    })
  );

  const galleryItems: LightboxItem[] = uniqueVisuals.map((src, idx) => ({
    src,
    title: `${project.name} — Official Visual ${idx + 1}`,
    downloadable: false,
  }));

  const safeGalleryIdx = Math.min(
    activeGalleryIdx,
    Math.max(0, galleryItems.length - 1)
  );
  const activeGalleryItem = galleryItems[safeGalleryIdx] || null;

  const activeFloorPlan =
    floorPlanItems[
      Math.min(activeFloorPlanIdx, Math.max(0, floorPlanItems.length - 1))
    ] || null;

  const sameCategoryRelated = PROJECTS.filter(
    (p) => p.id !== project.id && p.category === project.category
  );
  const fallbackRelated = PROJECTS.filter(
    (p) =>
      p.id !== project.id &&
      p.category !== project.category &&
      p.publishedStatus === 'Ongoing'
  );
  const relatedProjects = [...sameCategoryRelated, ...fallbackRelated].slice(0, 3);

  const currentLightbox =
    lightboxList.length > 0 ? lightboxList[lightboxIndex] : null;

  const fadeUpVariants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: LUXURY_EASE },
    },
  };

  return (
    <main className="bg-white">
      <SeoHead
        title={`${project.name} | Shalimar OneWorld Lucknow`}
        description={`${project.name} (${project.configuration}) at Shalimar OneWorld, Gomti Nagar Extension, Lucknow. RERA: ${project.reraNumber}. Explore architectural showcase, amenities, floor plans, and schedule a site visit.`}
        image={project.heroImage}
        type="article"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          {
            name: isCommercial ? 'Commercial' : 'Residential',
            path: isCommercial ? '/#projects' : '/#residential',
          },
          { name: project.name, path: `/projects/${project.slug}` },
        ]}
        structuredData={{
          '@type': 'Residence',
          name: project.name,
          description: project.shortDescription,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Gomti Nagar Extension, Lucknow',
            addressRegion: 'Uttar Pradesh',
            addressCountry: 'IN',
          },
        }}
      />

      {/* =========================================================
          1. FULL-BLEED CINEMATIC ARCHITECTURAL HERO WITH PARALLAX
      ========================================================= */}
      <section
        ref={heroRef}
        className="relative min-h-[78vh] lg:min-h-[84vh] flex items-end bg-[#010101] overflow-hidden"
      >
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: heroImageY, scale: heroImageScale }
          }
          className="absolute inset-0 will-change-transform"
        >
          <ResilientImage
            src={project.heroImage}
            alt={`${project.name} — Shalimar OneWorld, Gomti Nagar Extension, Lucknow`}
            loading="eager"
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Measured Contrast Scrims */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#010101] via-[#010101]/55 to-[#010101]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#010101]/80 via-[#010101]/25 to-transparent"
        />

        <div className="relative z-10 w-full mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 pt-24 pb-20 sm:pb-24">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-8"
          >
            <div className="max-w-3xl text-white">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#E5DEC9] font-medium">
                <Link to="/" className="hover:text-[#BB9632] transition-colors">
                  Shalimar OneWorld
                </Link>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.publishedStatus}</span>
                <span aria-hidden="true">·</span>
                <span>Gomti Nagar Extension, Lucknow</span>
              </div>

              <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-[60px] leading-[1.06] font-semibold text-white">
                {project.name}
              </h1>

              <p className="mt-4 text-base sm:text-xl text-[#FAF8F3]/90 max-w-2xl leading-relaxed">
                {project.configuration} — {project.shortDescription}
              </p>

              {/* Primary Hero Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => triggerEnquiry('enquiry')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors whitespace-nowrap shrink-0 shadow-lg"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => triggerEnquiry('site-visit')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white border border-white/75 hover:bg-white hover:text-[#010101] rounded-full transition-colors whitespace-nowrap shrink-0"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Schedule Site Visit</span>
                </button>

                {project.brochureUrl ? (
                  <a
                    href={project.brochureUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleBrochureClick}
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-semibold text-white/95 bg-white/10 backdrop-blur-sm border border-white/25 hover:bg-white/20 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-4 h-4 text-[#BB9632]" aria-hidden="true" />
                    <span>Official Brochure</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      handleBrochureClick();
                      triggerEnquiry('enquiry');
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-semibold text-white/95 bg-white/10 backdrop-blur-sm border border-white/25 hover:bg-white/20 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-4 h-4 text-[#BB9632]" aria-hidden="true" />
                    <span>Request Brochure</span>
                  </button>
                )}

                {!isCommercial && (
                  <button
                    type="button"
                    onClick={() => toggleCompare(project)}
                    aria-pressed={compared}
                    className={`inline-flex items-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 ${
                      compared
                        ? 'bg-[#0B5563] text-white border border-[#0B5563]'
                        : 'text-white/90 bg-white/10 backdrop-blur-sm border border-white/25 hover:bg-white/20'
                    }`}
                  >
                    <Scale className="w-4 h-4" aria-hidden="true" />
                    <span>{compared ? 'Added to Compare' : 'Compare'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Project Official Crest & Fullscreen Gallery Trigger */}
            <div className="flex lg:flex-col items-center lg:items-end justify-between gap-4 shrink-0">
              {project.logoImage && (
                <div className="bg-white/95 backdrop-blur-sm border border-[#E5DEC9] rounded-2xl p-3 h-20 w-32 flex items-center justify-center shadow-lg">
                  <img
                    src={project.logoImage}
                    alt={`${project.name} official logo`}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              )}

              {galleryItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => openLightbox(galleryItems, 0)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 hover:bg-black/85 border border-white/25 text-white text-xs font-medium transition-colors whitespace-nowrap"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#BB9632]" aria-hidden="true" />
                  <span>{galleryItems.length} Official Visuals</span>
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          2. CURVED OVERLAPPING ARCHITECTURAL SPECIFICATION STRIP
      ========================================================= */}
      <section className="relative z-10 -mt-10 bg-white rounded-t-[28px] border-b border-[#E5DEC9] shadow-[0_-10px_30px_rgba(0,0,0,0.08)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-4 lg:divide-x lg:divide-[#E5DEC9]">
            <div className="lg:pr-4">
              <div className="flex items-center gap-2 text-xs text-[#766842] font-semibold uppercase tracking-wider">
                <Home className="w-4 h-4 text-[#BB9632] shrink-0" aria-hidden="true" />
                <span>Configurations</span>
              </div>
              <p className="mt-2 font-serif text-lg sm:text-xl font-medium text-[#2C2E35] leading-snug">
                {project.configuration}
              </p>
            </div>

            <div className="lg:px-5">
              <div className="flex items-center gap-2 text-xs text-[#766842] font-semibold uppercase tracking-wider">
                <Building2 className="w-4 h-4 text-[#BB9632] shrink-0" aria-hidden="true" />
                <span>Towers</span>
              </div>
              <p className="mt-2 font-serif text-lg sm:text-xl font-medium text-[#2C2E35] tabular-nums">
                {project.towers || missingText}
              </p>
            </div>

            <div className="lg:px-5">
              <div className="flex items-center gap-2 text-xs text-[#766842] font-semibold uppercase tracking-wider">
                <Users className="w-4 h-4 text-[#BB9632] shrink-0" aria-hidden="true" />
                <span>Scale / Units</span>
              </div>
              <p className="mt-2 font-serif text-lg sm:text-xl font-medium text-[#2C2E35] tabular-nums">
                {project.units || missingText}
              </p>
            </div>

            <div className="lg:px-5">
              <div className="flex items-center gap-2 text-xs text-[#766842] font-semibold uppercase tracking-wider">
                <Layers className="w-4 h-4 text-[#BB9632] shrink-0" aria-hidden="true" />
                <span>Storeys</span>
              </div>
              <p className="mt-2 font-serif text-lg sm:text-xl font-medium text-[#2C2E35] tabular-nums">
                {project.floors || missingText}
              </p>
            </div>

            <div className="col-span-2 md:col-span-1 lg:pl-5">
              <div className="flex items-center gap-2 text-xs text-[#0B5563] font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#0B5563] shrink-0" aria-hidden="true" />
                <span>UP-RERA Record</span>
              </div>
              <p className="mt-2 font-mono text-xs sm:text-sm font-medium text-[#2C2E35] tabular-nums break-words">
                {project.reraNumber}
              </p>
              <p className="mt-1 text-[11px] text-[#555960] tabular-nums">
                Verified {project.lastVerifiedDate}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. STICKY CHAPTER NAVIGATION BAR (SCROLL-SPY)
      ========================================================= */}
      <div className="sticky top-[68px] z-30 bg-[#FAF8F3]/95 backdrop-blur-md border-b border-[#E5DEC9]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4 py-3 overflow-x-auto">
          <nav
            aria-label="Project chapter navigation"
            className="flex items-center gap-6 text-xs sm:text-sm font-medium"
          >
            {SECTION_LINKS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(sec.id);
                  }}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    isActive
                      ? 'border-[#BB9632] text-[#2C2E35] font-semibold'
                      : 'border-transparent text-[#555960] hover:text-[#2C2E35]'
                  }`}
                >
                  {sec.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl(project.name)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('project_sticky_bar', project.name)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#766842] hover:text-[#2C2E35] whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#BB9632]" aria-hidden="true" />
              <span>WhatsApp Desk</span>
            </a>
            <button
              type="button"
              onClick={() => triggerEnquiry('enquiry')}
              className="px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors whitespace-nowrap"
            >
              Get Price Sheet
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================
          4. ARCHITECTURAL VISION & INTERACTIVE GALLERY CAROUSEL
      ========================================================= */}
      <section
        id="overview"
        className="py-16 lg:py-24 bg-[#FAF8F3] border-b border-[#E5DEC9]"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-5 space-y-5"
            >
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#766842]">
                  Architectural Vision
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] font-medium text-[#2C2E35]">
                  Crafted Living at {project.name}
                </h2>
              </div>

              <p className="text-base leading-relaxed text-[#555960]">
                {project.overview}
              </p>

              {project.phaseNote && (
                <div className="pt-4 border-t border-[#E5DEC9] text-sm text-[#2C2E35]">
                  <strong className="font-semibold text-[#766842]">
                    Phase &amp; Scope Note:
                  </strong>{' '}
                  {project.phaseNote}
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => triggerEnquiry('enquiry')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors whitespace-nowrap"
                >
                  <span>Request Pricing &amp; Availability</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                {project.constructionUpdateUrl && (
                  <a
                    href={project.constructionUpdateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-3 text-xs font-semibold text-[#2C2E35] bg-white border border-[#E5DEC9] hover:border-[#BB9632] rounded-full transition-colors whitespace-nowrap"
                  >
                    <span>Construction Update (PDF)</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>

            {/* Right Interactive Gallery Carousel */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-7 space-y-4"
            >
              {activeGalleryItem && (
                <div className="relative aspect-[16/10] w-full rounded-[24px] overflow-hidden bg-[#010101] border border-[#E5DEC9] shadow-sm">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeGalleryItem.src}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, scale: 1.02 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="w-full h-full"
                    >
                      <button
                        type="button"
                        onClick={() => openLightbox(galleryItems, safeGalleryIdx)}
                        className="block w-full h-full relative group"
                        aria-label={`Open ${activeGalleryItem.title} full screen`}
                      >
                        <ResilientImage
                          src={activeGalleryItem.src}
                          alt={activeGalleryItem.title}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#010101]/75 text-white text-xs opacity-90 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Zoom Visual</span>
                        </span>
                      </button>
                    </motion.div>
                  </AnimatePresence>

                  {/* Carousel Overlay Footer Controls */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex items-center justify-between gap-4">
                    <div className="text-white text-xs sm:text-sm font-medium truncate">
                      {activeGalleryItem.title}
                    </div>

                    {galleryItems.length > 1 && (
                      <div className="pointer-events-auto flex items-center gap-2 shrink-0">
                        <span className="text-xs text-white/80 font-mono tabular-nums mr-1">
                          {String(safeGalleryIdx + 1).padStart(2, '0')} /{' '}
                          {String(galleryItems.length).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveGalleryIdx(
                              (safeGalleryIdx - 1 + galleryItems.length) %
                                galleryItems.length
                            )
                          }
                          aria-label="Previous gallery visual"
                          className="w-9 h-9 rounded-full bg-white/15 hover:bg-[#BB9632] text-white border border-white/25 flex items-center justify-center transition-colors"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveGalleryIdx(
                              (safeGalleryIdx + 1) % galleryItems.length
                            )
                          }
                          aria-label="Next gallery visual"
                          className="w-9 h-9 rounded-full bg-white/15 hover:bg-[#BB9632] text-white border border-white/25 flex items-center justify-center transition-colors"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Clickable Thumbnail Strip */}
              {galleryItems.length > 1 && (
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
                  {galleryItems.slice(0, 6).map((item, idx) => {
                    const active = idx === safeGalleryIdx;
                    return (
                      <button
                        key={item.src}
                        type="button"
                        onClick={() => setActiveGalleryIdx(idx)}
                        aria-label={`Select visual ${idx + 1}`}
                        className={`relative aspect-[16/10] rounded-xl overflow-hidden border transition-all ${
                          active
                            ? 'border-[#BB9632] ring-2 ring-[#BB9632]/40 scale-[1.02]'
                            : 'border-[#E5DEC9] opacity-75 hover:opacity-100'
                        }`}
                      >
                        <ResilientImage
                          src={item.src}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. LIFESTYLE & PODIUM AMENITIES (STAGGERED ARCHITECTURAL GRID)
      ========================================================= */}
      <section
        id="amenities"
        className="py-16 lg:py-24 bg-white border-b border-[#E5DEC9]"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#766842]">
                Elevated Everyday Living
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#2C2E35]">
                Amenities &amp; Community Spaces
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#555960] tabular-nums">
                {project.amenities.length} curated lifestyle amenities within {project.name}, complemented by the 212-acre Shalimar OneWorld Central Lake and Club One ecosystem.
              </p>
            </div>

            <Link
              to="/club-one"
              className="self-start lg:self-auto inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#2C2E35] border border-[#2C2E35] hover:bg-[#010101] hover:text-white rounded-full transition-colors whitespace-nowrap"
            >
              <span>Explore Club One</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {project.amenities.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {project.amenities.map((amenity, idx) => {
                const Icon = getAmenityIcon(amenity);
                const num = String(idx + 1).padStart(2, '0');
                return (
                  <motion.div
                    key={amenity}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.45,
                      delay: prefersReducedMotion ? 0 : Math.min(idx * 0.04, 0.35),
                      ease: LUXURY_EASE,
                    }}
                    className="group p-5 bg-[#FAF8F3] border border-[#E5DEC9] rounded-2xl flex items-start justify-between gap-4 hover:border-[#BB9632] hover:bg-[#F6F2E7] transition-colors"
                  >
                    <div>
                      <span className="block font-mono text-xs font-semibold text-[#766842] tabular-nums">
                        {num}
                      </span>
                      <h3 className="mt-1.5 font-sans text-sm sm:text-base font-medium text-[#2C2E35] leading-snug">
                        {amenity}
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white border border-[#E5DEC9] group-hover:border-[#BB9632] flex items-center justify-center shrink-0 text-[#BB9632] transition-colors">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <p className="mt-8 text-center text-sm text-[#555960]">{missingText}</p>
          )}

          <div className="mt-10 text-center">
            <a
              href={BRAND_INFO.phoneHref}
              onClick={() => trackPhoneClick('amenities_cta', project.name)}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Speak With Our Project Desk · {BRAND_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================
          6. ARCHITECTURAL SPECIFICATIONS (STICKY SPLIT EDITORIAL)
      ========================================================= */}
      <section
        id="specifications"
        className="py-16 lg:py-22 bg-[#FAF8F3] border-b border-[#E5DEC9]"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-32">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#766842]">
                Engineering &amp; Finishes
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#2C2E35]">
                Architectural Specifications
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#555960]">
                Published material standards, structural engineering, and interior finish specifications for {project.name}.
              </p>
              <button
                type="button"
                onClick={() => triggerEnquiry('enquiry')}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#010101] hover:bg-[#BB9632] rounded-full transition-colors whitespace-nowrap"
              >
                <span>Request Specification Sheet</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-8">
              {project.specifications && project.specifications.length > 0 ? (
                <div className="bg-white border border-[#E5DEC9] rounded-2xl divide-y divide-[#E5DEC9]">
                  {project.specifications.map((spec, idx) => (
                    <motion.div
                      key={spec.area}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, ease: LUXURY_EASE }}
                      className="p-6 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6"
                    >
                      <span className="font-mono text-xs font-semibold text-[#766842] tabular-nums shrink-0 pt-0.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="font-sans text-base font-semibold text-[#2C2E35]">
                          {spec.area}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#555960]">
                          {spec.details}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="p-6 bg-white border border-[#E5DEC9] rounded-2xl text-sm text-[#555960]">
                  {missingText}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          7. INTERACTIVE FLOOR PLAN & RESIDENCE EXPLORER
      ========================================================= */}
      <section
        id="floor-plans"
        className="py-16 lg:py-24 bg-white border-b border-[#E5DEC9]"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#766842]">
              Unit Layouts &amp; Master Plans
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#2C2E35]">
              Residences &amp; Floor Plan Explorer
            </h2>
            <p className="mt-2.5 text-sm text-[#555960]">
              Switch between available blueprints to examine spatial flow, open the full-screen zoom viewer, or download the layout.
            </p>
          </div>

          {floorPlanItems.length > 0 && activeFloorPlan ? (
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                <div role="tablist" aria-label="Floor plan tabs" className="space-y-3">
                  {floorPlanItems.map((item, idx) => {
                    const isActive = idx === activeFloorPlanIdx;
                    const tabLabel = getFloorPlanLabel(item.src, idx);
                    return (
                      <button
                        key={item.src}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveFloorPlanIdx(idx)}
                        className={`w-full p-3.5 rounded-2xl border text-left flex items-center gap-3.5 transition-all ${
                          isActive
                            ? 'bg-[#010101] border-[#010101] text-white shadow-md'
                            : 'bg-[#FAF8F3] border-[#E5DEC9] text-[#2C2E35] hover:border-[#BB9632]'
                        }`}
                      >
                        <div className="w-14 h-12 rounded-xl overflow-hidden bg-white border border-[#E5DEC9] shrink-0">
                          <ResilientImage
                            src={item.src}
                            alt={tabLabel}
                            className="h-full w-full object-contain p-1"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span
                            className={`block text-[11px] font-mono tabular-nums ${
                              isActive ? 'text-[#BB9632]' : 'text-[#555960]'
                            }`}
                          >
                            Layout {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="block font-medium text-sm truncate">
                            {tabLabel}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="p-5 rounded-2xl bg-[#F6F2E7] border border-[#E5DEC9] space-y-3">
                  <div className="text-xs text-[#555960]">Published Configurations</div>
                  <div className="font-serif text-lg font-medium text-[#2C2E35]">
                    {project.configuration}
                  </div>
                  <button
                    type="button"
                    onClick={() => triggerEnquiry('enquiry')}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors whitespace-nowrap"
                  >
                    <span>Unlock Detailed Dimensions</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-8 bg-[#FAF8F3] border border-[#E5DEC9] rounded-2xl p-4 sm:p-6 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFloorPlan.src}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.25, ease: LUXURY_EASE }}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        openLightbox(floorPlanItems, activeFloorPlanIdx)
                      }
                      className="group relative aspect-[16/10] w-full bg-white rounded-xl border border-[#E5DEC9] overflow-hidden block"
                    >
                      <ResilientImage
                        src={activeFloorPlan.src}
                        alt={activeFloorPlan.title}
                        className="h-full w-full object-contain p-4 transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#010101]/90 text-white text-xs px-3.5 py-1.5 rounded-full">
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Zoom Full Screen</span>
                      </span>
                    </button>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-4 pt-4 border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-[#2C2E35]">
                      {getFloorPlanLabel(activeFloorPlan.src, activeFloorPlanIdx)}
                    </p>
                    <p className="text-xs text-[#555960]">
                      Click blueprint to inspect zoomed unit measurements
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        openLightbox(floorPlanItems, activeFloorPlanIdx)
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#2C2E35] bg-white border border-[#E5DEC9] hover:border-[#BB9632] rounded-full transition-colors whitespace-nowrap"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Zoom Plan</span>
                    </button>
                    <a
                      href={activeFloorPlan.src}
                      download
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download Plan</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-8 p-6 bg-[#FAF8F3] border border-[#E5DEC9] rounded-2xl text-center text-sm text-[#555960]">
              {missingText}
            </div>
          )}
        </div>
      </section>

      {/* =========================================================
          8. DARK LUXURY HIGHLIGHTS & OFFICIAL DOSSIER SHOWCASE
      ========================================================= */}
      <section
        id="why-choose"
        className="py-16 lg:py-24 bg-[#010101] text-white"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#BB9632]">
              Key Project Distinctions
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-white">
              Why Choose {project.name}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {project.projectHighlights.map((highlight, idx) => {
              const bgImg =
                uniqueVisuals.length > 0
                  ? uniqueVisuals[idx % uniqueVisuals.length]
                  : project.heroImage;
              return (
                <motion.div
                  key={highlight}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                    ease: LUXURY_EASE,
                  }}
                  className="group relative min-h-[270px] rounded-[22px] overflow-hidden border border-[#BB9632]/25 bg-[#010101] p-6 flex flex-col justify-between"
                >
                  <div className="absolute inset-0">
                    <ResilientImage
                      src={bgImg}
                      alt=""
                      className="h-full w-full object-cover opacity-50 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#010101] via-[#010101]/65 to-[#010101]/30"
                    />
                  </div>

                  <span className="relative z-10 font-serif text-4xl font-medium text-[#BB9632] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <h3 className="relative z-10 font-serif text-xl font-medium leading-snug text-white">
                    {highlight}
                  </h3>
                </motion.div>
              );
            })}
          </div>

          {/* Featured Brochure / Dossier Callout Banner */}
          <div className="mt-12 rounded-[26px] overflow-hidden bg-[#121316] border border-[#BB9632]/30 grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 relative min-h-[240px] lg:min-h-[320px]">
              <ResilientImage
                src={project.cardImage || project.heroImage}
                alt={`${project.name} Brochure & Architecture`}
                className="lg:h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-transparent to-[#121316]/80 hidden lg:block"
              />
            </div>

            <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#BB9632]">
                Official Project Dossier
              </p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-white leading-tight">
                Discover {project.name} in Complete Detail
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Download the official project brochure to review amenities, unit layouts, and verified highlights—or schedule a guided private tour at Shalimar OneWorld.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.brochureUrl ? (
                  <a
                    href={project.brochureUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleBrochureClick}
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#2C2E35] bg-white hover:bg-[#FAF8F3] rounded-full transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download Project Brochure</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      handleBrochureClick();
                      triggerEnquiry('enquiry');
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#2C2E35] bg-white hover:bg-[#FAF8F3] rounded-full transition-colors whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>Request Latest Brochure</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => triggerEnquiry('site-visit')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Schedule a Site Visit</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          9. LOCATION ADVANTAGE, INTERACTIVE MAP & RELATED COMMUNITIES
      ========================================================= */}
      <section id="location" className="py-16 lg:py-22 bg-[#FAF8F3]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 space-y-16">
          <div className="bg-white border border-[#E5DEC9] rounded-[24px] p-6 sm:p-10 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#766842]">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>Proximity &amp; Master Community Setting</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#2C2E35]">
                  Shalimar OneWorld, Gomti Nagar Extension, Lucknow
                </h2>
                <p className="text-sm leading-relaxed text-[#555960]">
                  Positioned within the 212-acre Shalimar OneWorld Master Community along Shaheed Path with access to the 1.5-acre Central Lake, landscaped greens, and{' '}
                  <Link to="/club-one" className="font-semibold text-[#766842] underline">
                    Club One
                  </Link>
                  . {BRAND_INFO.roleDisclosure}
                </p>

                <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#2C2E35]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#BB9632]" aria-hidden="true" />
                    <span>Shaheed Path &amp; Gomti River Corridor</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Waves className="w-3.5 h-3.5 text-[#BB9632]" aria-hidden="true" />
                    <span>1.5-Acre Central Lake District</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-[#BB9632]" aria-hidden="true" />
                    <span>Shalimar Business District</span>
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                <button
                  type="button"
                  onClick={() => triggerEnquiry('site-visit')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Schedule Guided Visit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowMap((v) => !v)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-[#2C2E35] border border-[#E5DEC9] hover:border-[#BB9632] rounded-full transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 text-[#BB9632]" aria-hidden="true" />
                  <span>{showMap ? 'Hide Map' : 'Interactive Map'}</span>
                </button>
              </div>
            </div>

            {showMap && (
              <div className="h-[340px] rounded-2xl overflow-hidden border border-[#E5DEC9]">
                <iframe
                  title={`Map for ${project.name} at Shalimar OneWorld, Lucknow`}
                  src="https://maps.google.com/maps?q=Shalimar%20OneWorld%2C%20Gomti%20Nagar%20Extension%2C%20Lucknow%2C%20Uttar%20Pradesh&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>

          {relatedProjects.length > 0 && (
            <div id="related">
              <div className="text-center max-w-xl mx-auto">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#766842]">
                  Explore Nearby
                </p>
                <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium text-[#2C2E35]">
                  Related Communities in OneWorld
                </h2>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedProjects.map((rel) => {
                  const relIsCommercial = rel.category === 'Commercial';
                  const relCompared = isSelected(rel.slug);
                  return (
                    <div
                      key={rel.id}
                      className="group bg-white border border-[#E5DEC9] rounded-[22px] overflow-hidden flex flex-col justify-between hover:border-[#BB9632] transition-colors"
                    >
                      <Link to={`/projects/${rel.slug}`} className="block">
                        <div className="relative aspect-[16/10] bg-[#FAF8F3] overflow-hidden">
                          <ResilientImage
                            src={rel.cardImage}
                            alt={rel.name}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                          {rel.logoImage && (
                            <div className="absolute top-3 left-3 bg-white border border-[#E5DEC9] rounded-lg px-2 py-1 shadow-sm h-9 max-w-[110px] flex items-center justify-center">
                              <img
                                src={rel.logoImage}
                                alt=""
                                aria-hidden="true"
                                className="max-h-full max-w-full object-contain"
                              />
                            </div>
                          )}
                        </div>
                        <div className="p-5 pb-3">
                          <p className="text-xs text-[#555960]">
                            {rel.publishedStatus} · {rel.category}
                          </p>
                          <h3 className="mt-1.5 font-serif text-xl font-medium text-[#2C2E35] group-hover:text-[#766842] transition-colors">
                            {rel.name}
                          </h3>
                          <p className="mt-1 text-xs font-semibold text-[#766842]">
                            {rel.configuration}
                          </p>
                          <p className="mt-2 text-xs text-[#555960] line-clamp-2">
                            {rel.shortDescription}
                          </p>
                        </div>
                      </Link>

                      <div className="px-5 py-3.5 border-t border-[#E5DEC9] flex items-center justify-between gap-2 text-xs">
                        <Link
                          to={`/projects/${rel.slug}`}
                          className="inline-flex items-center gap-1 font-semibold text-[#2C2E35] hover:text-[#766842]"
                        >
                          <span>Explore Project</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                        {!relIsCommercial && (
                          <button
                            type="button"
                            onClick={() => toggleCompare(rel)}
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full font-semibold transition-colors ${
                              relCompared
                                ? 'bg-[#BB9632] text-white'
                                : 'bg-[#F6F2E7] text-[#2C2E35] border border-[#E5DEC9] hover:border-[#BB9632]'
                            }`}
                          >
                            <Scale className="w-3 h-3" aria-hidden="true" />
                            <span>{relCompared ? 'Compared' : 'Compare'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================
          10. INLINE ENQUIRY & SITE VISIT SECTION
      ========================================================= */}
      <EnquirySection
        selectedProject={project.name}
        sourcePage={`/projects/${project.slug}`}
      />

      {/* =========================================================
          FULL-SCREEN LIGHTBOX (ZOOM, PREV/NEXT, SWIPE & DOWNLOAD)
      ========================================================= */}
      {currentLightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentLightbox.title}
          className="fixed inset-0 z-50 flex flex-col bg-black/92 text-white"
          onClick={closeLightbox}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            if (Math.abs(delta) > 45) {
              if (delta > 0) showPrev();
              else showNext();
            }
            touchStartX.current = null;
          }}
        >
          <div
            className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-white/15 bg-black/50"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">
                {currentLightbox.title}
              </p>
              <p className="text-xs text-white/65 tabular-nums">
                {lightboxIndex + 1} of {lightboxList.length}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setZoomScale((z) => Math.max(1, Number((z - 0.5).toFixed(2))))
                }
                disabled={zoomScale <= 1}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40"
                aria-label="Zoom out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs tabular-nums min-w-[40px] text-center">
                {Math.round(zoomScale * 100)}%
              </span>
              <button
                type="button"
                onClick={() =>
                  setZoomScale((z) => Math.min(2.5, Number((z + 0.5).toFixed(2))))
                }
                disabled={zoomScale >= 2.5}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40"
                aria-label="Zoom in"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              {currentLightbox.downloadable && (
                <a
                  href={currentLightbox.src}
                  download
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Download</span>
                </a>
              )}
              <button
                type="button"
                onClick={closeLightbox}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20"
                aria-label="Close full-screen viewer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            className="relative flex-1 overflow-auto flex items-center justify-center p-4 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {lightboxList.length > 1 && (
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-black/60 border border-white/20 hover:bg-black/85 text-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <img
              src={currentLightbox.src}
              alt={currentLightbox.title}
              referrerPolicy="no-referrer"
              style={{ transform: `scale(${zoomScale})` }}
              className="max-h-[78vh] w-auto object-contain transition-transform duration-150 origin-center"
            />

            {lightboxList.length > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-black/60 border border-white/20 hover:bg-black/85 text-white"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
