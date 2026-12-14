import { siteConfig } from '../config/siteConfig';

export function ManifestoSection() {
  const { manifesto } = siteConfig;

  return (
    <section
      aria-labelledby="manifesto-heading"
      className="border-t border-b py-20 md:py-28 lg:py-32"
      style={{
        borderColor: 'var(--color-border)',
        backgroundColor: 'var(--color-offwhite-light)',
      }}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2
              id="manifesto-heading"
              data-gsap="text-reveal"
              className="font-editorial text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.12] font-normal tracking-tight"
              style={{ color: 'var(--color-wine)' }}
            >
              {manifesto.headline}
            </h2>
          </div>

          <div className="lg:col-span-4 lg:pb-1">
            <div
              className="mb-4 h-px w-12"
              style={{ backgroundColor: 'var(--color-rose)' }}
              aria-hidden="true"
            />
            <p
              data-gsap="scroll-reveal"
              className="text-sm leading-relaxed md:text-base"
              style={{ color: 'var(--color-taupe)' }}
            >
              {manifesto.body}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
