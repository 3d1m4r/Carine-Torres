import { ArrowUpRight, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function ContactSection() {
  const { contact } = siteConfig;

  return (
    <section
      id="contato"
      aria-labelledby="contact-heading"
      className="border-t py-20 md:py-28 lg:py-32"
      style={{
        borderColor: 'var(--color-border)',
        backgroundColor: 'var(--color-offwhite)',
      }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Headline & Primary WhatsApp CTA */}
          <div className="lg:col-span-6">
            <p
              data-gsap="scroll-reveal"
              className="text-xs font-medium tracking-[0.22em] uppercase"
              style={{ color: 'var(--color-taupe)' }}
            >
              {contact.kicker}
            </p>

            <h2
              id="contact-heading"
              data-gsap="text-reveal"
              className="mt-4 font-editorial text-[clamp(2.25rem,4.2vw,3.6rem)] leading-[1.06] font-medium tracking-tight"
              style={{ color: 'var(--color-wine)' }}
            >
              {contact.headline}
            </h2>

            <p
              data-gsap="scroll-reveal"
              className="mt-6 max-w-md text-base leading-relaxed"
              style={{ color: 'var(--color-taupe)' }}
            >
              {contact.description}
            </p>

            <div data-gsap="scroll-reveal" className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center gap-3 px-8 py-3.5 text-xs font-medium tracking-[0.16em] uppercase whitespace-nowrap transition-colors"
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
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{contact.whatsappCtaLabel}</span>
              </a>

              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link min-h-[44px] py-2 text-xs font-medium tracking-[0.16em] uppercase"
                style={{ color: 'var(--color-wine)' }}
              >
                Fale sobre seu projeto
              </a>
            </div>
          </div>

          {/* Official Channels Column */}
          <div
            data-gsap="scroll-reveal"
            className="flex flex-col justify-between border-t pt-8 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
              {/* WhatsApp */}
              <div className="py-6 first:pt-0">
                <p
                  className="text-xs font-medium tracking-[0.2em] uppercase"
                  style={{ color: 'var(--color-taupe)' }}
                >
                  Atendimento direto
                </p>
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-3 flex items-center justify-between gap-4 py-1 transition-opacity hover:opacity-80"
                  style={{ color: 'var(--color-wine)' }}
                >
                  <span className="flex items-center gap-3 font-editorial text-2xl font-medium md:text-[1.75rem]">
                    <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>Iniciar atendimento pelo WhatsApp</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </div>

              {/* Instagram */}
              <div className="py-6">
                <p
                  className="text-xs font-medium tracking-[0.2em] uppercase"
                  style={{ color: 'var(--color-taupe)' }}
                >
                  Instagram
                </p>
                <a
                  href={contact.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-3 flex items-center justify-between gap-4 py-1 transition-opacity hover:opacity-80"
                  style={{ color: 'var(--color-wine)' }}
                >
                  <span className="flex items-center gap-3 font-editorial text-2xl font-medium md:text-[1.75rem]">
                    <Instagram className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{contact.instagram.handle}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </div>

              {/* Location */}
              <div className="py-6 last:pb-0">
                <p
                  className="text-xs font-medium tracking-[0.2em] uppercase"
                  style={{ color: 'var(--color-taupe)' }}
                >
                  Localização
                </p>
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-3 flex items-center justify-between gap-4 py-1 transition-opacity hover:opacity-80"
                  style={{ color: 'var(--color-wine)' }}
                >
                  <span className="flex items-center gap-3 font-editorial text-2xl font-medium md:text-[1.75rem]">
                    <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>Ver localização no Google Maps</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
