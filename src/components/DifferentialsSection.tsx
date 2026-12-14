import { differentialsData } from '../data/differentials';

export function DifferentialsSection() {
  return (
    <section
      aria-labelledby="differentials-heading"
      className="border-t py-20 md:py-28"
      style={{
        borderColor: 'var(--color-border)',
        backgroundColor: 'var(--color-offwhite-light)',
      }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-2xl">
          <p
            data-gsap="scroll-reveal"
            className="text-xs font-medium tracking-[0.22em] uppercase"
            style={{ color: 'var(--color-taupe)' }}
          >
            Essência técnica
          </p>
          <h2
            id="differentials-heading"
            data-gsap="text-reveal"
            className="mt-4 font-editorial text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-medium tracking-tight"
            style={{ color: 'var(--color-wine)' }}
          >
            Princípios que orientam cada projeto
          </h2>
        </div>

        <div
          className="mt-14 grid grid-cols-1 gap-x-12 gap-y-10 border-t pt-12 sm:grid-cols-2 lg:grid-cols-3"
          style={{ borderColor: 'var(--color-border)' }}
        >
          {differentialsData.map((item) => (
            <div key={item.index} data-gsap="scroll-reveal">
              <span
                className="font-editorial text-base font-medium tabular-nums"
                style={{ color: 'var(--color-rose)' }}
              >
                {item.index}.
              </span>
              <h3
                className="mt-2 font-editorial text-2xl font-medium tracking-tight"
                style={{ color: 'var(--color-wine)' }}
              >
                {item.title}
              </h3>
              <p
                className="mt-2.5 text-sm leading-relaxed"
                style={{ color: 'var(--color-taupe)' }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
