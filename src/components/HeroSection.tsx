import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface HeroSectionProps {
  onExploreProjects: () => void;
}

export function HeroSection({ onExploreProjects }: HeroSectionProps) {
  const { hero, contact } = siteConfig;

  return (
    <section
      id="inicio"
      className="relative h-[100svh] min-h-[620px] w-full overflow-hidden"
      style={{ backgroundColor: 'var(--color-offwhite)' }}
    >
      {/* Full-Bleed Architectural Photograph — 100vw x 100svh, Zero Margins, Zero Dark Gradients */}
      <picture className="absolute inset-0 block h-full w-full">
        <source media="(max-width: 767px)" srcSet={hero.mobileImage.src} />
        <img
          src={hero.desktopImage.src}
          alt={hero.desktopImage.alt}
          width={hero.desktopImage.width}
          height={hero.desktopImage.height}
          loading="eager"
          decoding="sync"
          referrerPolicy="no-referrer"
          className="block h-full w-full object-cover object-[center_45%] md:object-[center_48%]"
        />
      </picture>

      {/* Discreet Soft Design Editorial Block — Bottom Left, Leaving the Architecture Dominant */}
      <div className="relative z-10 flex h-full w-full items-end px-4 pb-5 md:px-10 md:pb-10 lg:px-12 lg:pb-12">
        <div
          data-gsap="hero-reveal"
          className="w-full max-w-[440px] rounded-[2px] px-6 py-6 backdrop-blur-md md:px-8 md:py-7"
          style={{
            backgroundColor: 'rgba(244, 238, 236, 0.92)',
          }}
        >
          <p
            className="text-[11px] font-medium tracking-[0.22em] uppercase"
            style={{ color: 'var(--color-taupe)' }}
          >
            {hero.kicker} <span aria-hidden="true">·</span> {hero.subtitle}
          </p>

          <h1
            className="mt-3 font-editorial text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.08] font-medium tracking-tight"
            style={{ color: 'var(--color-wine)' }}
          >
            {hero.headline}
          </h1>

          <p
            className="mt-3 text-sm leading-relaxed"
            style={{ color: 'var(--color-taupe)' }}
          >
            {hero.description}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-5">
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] px-6 py-2.5 text-xs font-medium tracking-[0.15em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200"
              style={{
                backgroundColor: 'var(--color-wine)',
                color: 'var(--color-offwhite)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-wine-hover)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-wine)';
              }}
            >
              <span>{hero.primaryCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onExploreProjects}
              className="editorial-link inline-flex min-h-[40px] items-center gap-1.5 py-1 text-xs font-medium tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-opacity hover:opacity-75"
              style={{ color: 'var(--color-wine)' }}
            >
              <span>Ver projetos</span>
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
