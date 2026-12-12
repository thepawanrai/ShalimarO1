import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Scale, X } from 'lucide-react';
import { useComparison } from './ComparisonContext.tsx';
import { trackEvent } from '../utils/analytics.ts';

interface ComparisonTrayProps {
  onEnquireSelected: (projectNames: string) => void;
}

export function ComparisonTray({ onEnquireSelected }: ComparisonTrayProps) {
  const { selectedProjects, notice, clearNotice, removeCompare, clearCompare } =
    useComparison();
  const navigate = useNavigate();
  const location = useLocation();

  if (selectedProjects.length === 0 && !notice) return null;
  if (location.pathname === '/compare' || location.pathname.startsWith('/admin')) {
    return null;
  }

  const handleCompareClick = () => {
    trackEvent('project_comparison_completed', {
      project_count: selectedProjects.length,
      projects: selectedProjects.map((p) => p.name).join(' | '),
    });
    navigate('/compare');
  };

  const handleEnquireAll = () => {
    const names = selectedProjects.map((p) => p.name).join(', ');
    onEnquireSelected(`Comparison Enquiry: ${names}`);
  };

  return (
    <div
      role="region"
      aria-label="Project comparison tray"
      className="fixed bottom-0 inset-x-0 z-30 bg-[#010101] text-white border-t border-[#BB9632]/30 shadow-lg"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <Scale className="w-4 h-4 text-[#BB9632] shrink-0" aria-hidden="true" />
          {notice ? (
            <div className="flex items-center gap-2 text-xs text-[#E5DEC9]">
              <span>{notice}</span>
              <button
                type="button"
                onClick={clearNotice}
                className="underline hover:text-white"
              >
                Dismiss
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              <span className="text-xs font-medium text-white/80 whitespace-nowrap shrink-0 tabular-nums">
                Compare ({selectedProjects.length}/3):
              </span>
              {selectedProjects.map((project) => (
                <span
                  key={project.slug}
                  className="inline-flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-full text-xs text-white whitespace-nowrap shrink-0"
                >
                  <span className="max-w-[140px] truncate">{project.name.replace('Shalimar ', '')}</span>
                  <button
                    type="button"
                    onClick={() => removeCompare(project.slug)}
                    className="hover:text-[#BB9632]"
                    aria-label={`Remove ${project.name} from comparison`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {selectedProjects.length > 0 && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={clearCompare}
              className="px-2.5 py-1.5 text-xs text-white/80 hover:text-white whitespace-nowrap"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={handleEnquireAll}
              className="hidden sm:inline-flex px-3.5 py-1.5 text-xs font-medium text-white border border-white/30 hover:border-[#BB9632] rounded-full transition-colors whitespace-nowrap"
            >
              Enquire Selected
            </button>
            <button
              type="button"
              onClick={handleCompareClick}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors whitespace-nowrap"
            >
              <span>Compare Now</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
