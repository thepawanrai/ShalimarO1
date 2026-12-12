import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  caption,
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#FAF8F3] text-[#BB9632] p-6 text-center ${className}`}
      >
        <Building2 className="w-8 h-8 mb-2 opacity-65" strokeWidth={1.5} />
        <span className="text-xs font-medium text-[#555960] max-w-[22ch] leading-snug">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
      {caption && (
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 bg-[#010101]/75 px-2 py-0.5 text-[11px] tracking-wide text-white/90">
          {caption}
        </span>
      )}
    </div>
  );
}
