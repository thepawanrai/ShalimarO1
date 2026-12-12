import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Building2,
  Check,
  Home,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import type { ProjectRecord } from '../shared/types.ts';
import { ResilientImage } from './ResilientImage.tsx';
import { trackEvent } from '../utils/analytics.ts';

interface ProjectCardProps {
  project: ProjectRecord;
  onEnquire: (projectName: string) => void;
}

export function ProjectCard({ project, onEnquire }: ProjectCardProps) {
  const scaleDetail = project.units || project.towers || project.floors;
  const isCommercial = project.category === 'Commercial';

  const handleCardClick = () => {
    trackEvent('project_card_click', {
      project_name: project.name,
      category: project.category,
      published_status: project.publishedStatus,
    });
  };

  return (
    <article className="flip-perspective flip-hover-trigger relative">
      <div className="flip-card-inner relative w-full h-full">
        {/* =====================================================
            FRONT FACE (Visual Showcase + Logo + Icon Specs + Dual Pills)
        ===================================================== */}
        <div className="flip-face bg-white rounded-xl overflow-hidden border border-[#E5DEC9] shadow-xs flex flex-col h-full">
          {/* Card Media with Bottom Gradient Scrim */}
          <div className="relative h-56 w-full overflow-hidden bg-[#2C2E35]">
            <Link
              to={`/projects/${project.slug}`}
              onClick={handleCardClick}
              className="block w-full h-full"
              aria-label={`View details for ${project.name}`}
            >
              <ResilientImage
                src={project.cardImage}
                alt={`${project.name} — Shalimar OneWorld, Lucknow`}
                className="w-full h-full object-cover"
              />
            </Link>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
            />

            {/* Top Action Row: Commercial Badge (if applicable) */}
            {isCommercial && (
              <div className="absolute top-3 left-3 z-10">
                <span className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-black/65 text-[#E5DEC9]">
                  Commercial
                </span>
              </div>
            )}

            {/* Bottom-Left Overlay Heading */}
            <div className="pointer-events-none absolute bottom-3 inset-x-4 z-10">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#E5DEC9]">
                {project.publishedStatus} · {project.category}
              </p>
              <h3 className="mt-0.5 font-sans text-base sm:text-lg font-semibold uppercase tracking-wide text-white truncate">
                {project.name}
              </h3>
            </div>
          </div>

          {/* #F6F2E7 Lower Specs + Official Logo Block */}
          <div className="flex-1 flex flex-col justify-between bg-[#F6F2E7] p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2.5 text-xs text-[#2C2E35] min-w-0 flex-1">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#766842] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Gomti Nagar Extension, Lucknow</span>
                </div>

                <div className="flex items-start gap-2.5">
                  <Home className="w-4 h-4 text-[#766842] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="font-medium line-clamp-2">
                    {project.configuration}
                  </span>
                </div>

                <div className="flex items-start gap-2.5">
                  <Building2 className="w-4 h-4 text-[#766842] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-[#555960] tabular-nums">
                    {scaleDetail ? scaleDetail : 'Details & Inventory On Request'}
                  </span>
                </div>

                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#766842] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-[#555960] truncate tabular-nums">
                    {project.reraNumber}
                  </span>
                </div>
              </div>

              {project.logoImage && (
                <div
                  className="w-20 h-16 rounded-xl bg-white border border-[#E5DEC9] p-1.5 flex items-center justify-center shrink-0 shadow-xs"
                  title={`${project.name} Official Logo`}
                >
                  <img
                    src={project.logoImage}
                    alt={`${project.name} logo`}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              )}
            </div>

            {/* Dual Capsule Buttons */}
            <div className="mt-5 pt-4 border-t border-[#E5DEC9] flex items-center gap-2.5">
              <Link
                to={`/projects/${project.slug}`}
                onClick={handleCardClick}
                className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#2C2E35] border border-[#2C2E35] hover:bg-[#2C2E35] hover:text-white rounded-full transition-colors whitespace-nowrap"
              >
                <span>Explore</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => onEnquire(project.name)}
                className="flex-1 inline-flex items-center justify-center px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors whitespace-nowrap"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </div>

        {/* =====================================================
            BACK FACE (Interactive Highlights + Brochure / Visit)
        ===================================================== */}
        <div className="flip-face flip-face-back absolute inset-0 bg-[#F6F2E7] rounded-xl border border-[#BB9632]/55 p-5 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-start justify-between gap-2.5 pb-3 border-b border-[#E5DEC9]">
              <div className="flex items-center gap-2.5 min-w-0">
                {project.logoImage && (
                  <div className="w-12 h-11 rounded-lg bg-white border border-[#E5DEC9] p-1 flex items-center justify-center shrink-0">
                    <img
                      src={project.logoImage}
                      alt=""
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#766842]">
                    {project.publishedStatus} · {project.category}
                  </p>
                  <h3 className="mt-0.5 font-sans text-sm sm:text-base font-bold uppercase tracking-wide text-[#0B5563] line-clamp-2">
                    {project.name}
                  </h3>
                </div>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#555960] line-clamp-3">
              {project.shortDescription}
            </p>

            <ul className="mt-4 space-y-2 text-xs text-[#2C2E35]">
              {project.projectHighlights.slice(0, 4).map((hl) => (
                <li key={hl} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#766842] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#E5DEC9] space-y-2.5">
            <div className="text-[11px] font-mono text-[#555960] truncate">
              RERA: {project.reraNumber}
            </div>
            <div className="flex items-center gap-2.5">
              <Link
                to={`/projects/${project.slug}`}
                onClick={handleCardClick}
                className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-white bg-[#2C2E35] hover:bg-[#010101] rounded-full transition-colors whitespace-nowrap"
              >
                <span>Open Landing Page</span>
              </Link>
              <button
                type="button"
                onClick={() => onEnquire(project.name)}
                className="flex-1 inline-flex items-center justify-center px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors whitespace-nowrap"
              >
                Get Brochure
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
