import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fit?: 'contain' | 'cover';
  reveal?: boolean;
  parallax?: boolean;
  hoverZoom?: boolean;
}

export function EditorialImage({
  src,
  alt,
  width,
  height,
  className = '',
  imgClassName = '',
  priority = false,
  fit = 'cover',
  reveal = true,
  parallax = false,
  hoverZoom = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`portfolio-media-frame relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
      data-gsap={reveal ? 'image-reveal' : undefined}
    >
      {hasError ? (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center"
          style={{
            backgroundColor: 'var(--color-offwhite-soft)',
            color: 'var(--color-taupe)',
          }}
        >
          <ImageOff className="h-6 w-6 opacity-60" aria-hidden="true" />
          <span className="text-xs tracking-wide">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          data-gsap={parallax ? 'parallax' : undefined}
          className={`block h-full w-full ${
            fit === 'contain' ? 'object-contain' : 'object-cover'
          } ${hoverZoom ? 'portfolio-media-img' : ''} ${imgClassName}`}
        />
      )}
    </div>
  );
}
