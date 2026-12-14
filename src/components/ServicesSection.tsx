import { ArrowUpRight } from 'lucide-react';
import { servicesData } from '../data/services';
import { siteConfig } from '../config/siteConfig';

export function ServicesSection() {
  return (
    <section
      id="servicos"
      aria-labelledby="services-heading"
      className="border-t py-20 md:py-28 lg:py-32"
      style={{
        borderColor: 'var(--color-border)',
        backgroundColor: 'var(--color-offwhite-light)',
      }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p
              data-gsap="scroll-reveal"
              className="text-xs font-medium tracking-[0.22em] uppercase"
              style={{ color: 'var(--color-taupe)' }}
            >
              Serviços
            </p>
            <h2
              id="services-heading"
              data-gsap="text-reveal"
              className="mt-4 font-editorial text-[clamp(2.15rem,3.8vw,3.25rem)] leading-[1.08] font-medium tracking-tight"
              style={{ color: 'var(--color-wine)' }}
            >
              Soluções pensadas para cada espaço.
            </h2>
          </div>

          <a
            data-gsap="scroll-reveal"
            href={siteConfig.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link inline-flex min-h-[44px] items-center gap-2 py-1 text-xs font-medium tracking-[0.16em] uppercase whitespace-nowrap shrink-0"
            style={{ color: 'var(--color-wine)' }}
          >
            <span>Agendar conversa</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div
          className="mt-14 grid grid-cols-1 border-t md:grid-cols-2"
          style={{ borderColor: 'var(--color-border)' }}
        >
          {servicesData.map((service, index) => (
            <article
              key={service.number}
              data-gsap="scroll-reveal"
              className={`border-b py-10 md:py-12 ${
                index % 2 === 0 ? 'md:pr-12' : 'md:border-l md:pl-12'
              }`}
              style={{ borderColor: 'var(--color-border)' }}
            >
              <span
                className="font-editorial text-lg font-medium tabular-nums"
                style={{ color: 'var(--color-rose)' }}
              >
                {service.number}.
              </span>

              <h3
                className="mt-3 font-editorial text-2xl font-medium tracking-tight md:text-[1.75rem]"
                style={{ color: 'var(--color-wine)' }}
              >
                {service.title}
              </h3>

              <p
                className="mt-3 max-w-md text-sm leading-relaxed md:text-base"
                style={{ color: 'var(--color-taupe)' }}
              >
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
