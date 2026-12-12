import { X } from 'lucide-react';
import { LeadForm } from './LeadForm.tsx';

interface EnquiryModalProps {
  open: boolean;
  onClose: () => void;
  defaultProject?: string;
  mode?: 'enquiry' | 'site-visit';
  sourcePage: string;
}

export function EnquiryModal({
  open,
  onClose,
  defaultProject,
  mode = 'enquiry',
  sourcePage,
}: EnquiryModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-white rounded-2xl border border-[#E5DEC9] overflow-hidden my-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#E5DEC9] bg-gradient-to-b from-[#FAF8F3] to-white">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#766842]">
              Shalimar OneWorld
            </p>
            <h2
              id="enquiry-modal-title"
              className="mt-1 font-serif text-2xl font-medium text-[#2C2E35]"
            >
              {mode === 'site-visit'
                ? 'Schedule a Guided Site Visit'
                : 'Get Brochure, Floor Plans & Details'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-[#555960] hover:text-[#2C2E35] hover:bg-[#FAF8F3]"
            aria-label="Close enquiry modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[78vh] overflow-y-auto">
          <LeadForm
            defaultProject={defaultProject}
            mode={mode}
            compact
            sourcePage={sourcePage}
          />
        </div>
      </div>
    </div>
  );
}
