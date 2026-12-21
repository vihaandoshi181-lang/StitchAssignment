import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface FreshImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function FreshImage({ src, alt, className = '', loading = 'lazy' }: FreshImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low via-surface-container to-secondary-container/60 text-on-surface-variant p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Leaf className="w-7 h-7 text-primary mb-2 opacity-80" aria-hidden="true" />
        <span className="text-xs font-medium text-on-surface-variant/90 max-w-[160px] leading-snug">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
