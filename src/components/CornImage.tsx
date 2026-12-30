import { useState } from 'react';
import { Sprout } from 'lucide-react';

interface CornImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function CornImage({ src, alt, className = '', fallbackTitle }: CornImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-[#ECEFE9] text-[#526056] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sprout className="w-8 h-8 text-[#1F6E3D]/70" aria-hidden="true" />
        {fallbackTitle && (
          <span className="text-xs font-medium text-[#526056] px-3 text-center">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
