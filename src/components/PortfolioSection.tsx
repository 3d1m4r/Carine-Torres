import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { portfolioPhotos } from '../data/projects';
import { EditorialImage } from './EditorialImage';

export function PortfolioSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % portfolioPhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + portfolioPhotos.length) % portfolioPhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const getEditorialLayoutClass = (index: number, width: number, height: number): string => {
    const isLandscape = width > height;
    if (isLandscape) {
      return index % 2 === 0 ? 'lg:col-span-7' : 'lg:col-span-8 lg:col-start-5';
    }
    const pattern = index % 3;
    if (pattern === 0) return 'lg:col-span-5';
    if (pattern === 1) return 'lg:col-span-5 lg:mt-16';
    return 'lg:col-span-4 lg:mt-10';
  };

  const activePhoto =
    lightboxIndex !== null ? portfolioPhotos[lightboxIndex] ?? null : null;

  return (
    <section
      id="projetos"
      aria-labelledby="portfolio-heading"
      className="py-20 md:py-28 lg:py-32"
      style={{ backgroundColor: 'var(--color-offwhite)' }}
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
        <div
          className="border-b pb-8"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <p
            data-gsap="scroll-reveal"
            className="text-xs font-medium tracking-[0.22em] uppercase"
            style={{ color: 'var(--color-taupe)' }}
          >
            Portfólio
          </p>
          <h2
            id="portfolio-heading"
            data-gsap="text-reveal"
            className="mt-3 font-editorial text-[clamp(2.15rem,3.8vw,3.3rem)] leading-[1.08] font-medium tracking-tight"
            style={{ color: 'var(--color-wine)' }}
          >
            Projetos
          </h2>
        </div>

        {/* Pure Visual Editorial Gallery — Varied Natural Proportions, Zero Invented Texts or Overlays */}
        <div className="mt-14 grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-20">
          {portfolioPhotos.map((photo, index) => (
            <div
              key={photo.id}
              className={`portfolio-item ${getEditorialLayoutClass(
                index,
                photo.width,
                photo.height
              )}`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="block w-full cursor-zoom-in focus-visible:outline-2"
                aria-label={`Ampliar fotografia ${index + 1}`}
              >
                <EditorialImage
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  hoverZoom
                  reveal={false}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Clean Lightbox — Zero Invented Captions */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Visualização ampliada da fotografia"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1A0505]/95 p-4 md:p-10"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="flex w-full max-w-6xl items-center justify-between pb-4 text-xs tracking-widest uppercase text-[#F4EEEC]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="tabular-nums">
              {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
              {String(portfolioPhotos.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="inline-flex h-11 w-11 items-center justify-center text-[#F4EEEC] transition-opacity hover:opacity-75"
              aria-label="Fechar visualização"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div
            className="relative flex max-h-[78vh] w-full max-w-6xl items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[78vh] w-auto max-w-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          <div
            className="mt-5 flex items-center justify-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + portfolioPhotos.length) %
                    portfolioPhotos.length
                )
              }
              className="inline-flex h-10 w-10 items-center justify-center border border-[#F4EEEC]/30 text-[#F4EEEC] hover:border-[#F4EEEC]"
              aria-label="Fotografia anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % portfolioPhotos.length)
              }
              className="inline-flex h-10 w-10 items-center justify-center border border-[#F4EEEC]/30 text-[#F4EEEC] hover:border-[#F4EEEC]"
              aria-label="Próxima fotografia"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
