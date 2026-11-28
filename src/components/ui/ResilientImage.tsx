import { useState } from 'react';
import { Flower2 } from 'lucide-react';

export interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  fallbackLabel,
}: ResilientImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(!src);

  return (
    <div
      className={`relative overflow-hidden bg-surface-container ${className}`}
    >
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-all duration-500 ease-[var(--ease-atelier)] ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02]'
          } ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-blush-pink via-cream to-surface-container p-4 text-center">
          <Flower2 className="h-7 w-7 text-dusty-rose" strokeWidth={1.5} />
          {fallbackLabel && (
            <span className="font-serif text-xs text-charcoal">{fallbackLabel}</span>
          )}
        </div>
      )}
    </div>
  );
}
