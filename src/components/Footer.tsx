import { ExternalLink, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  const { brand, contact, navigation } = siteConfig;
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t py-16 md:py-20"
      style={{
        borderColor: 'var(--color-border)',
        backgroundColor: 'var(--color-offwhite-soft)',
        color: 'var(--color-wine)',
      }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <img
                src={brand.logoUrl}
                alt={`Emblema ${brand.fullTitle}`}
                width={52}
                height={52}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-13 w-13 rounded-full object-cover"
              />
              <div>
                <p className="font-editorial text-2xl font-medium tracking-tight">
                  {brand.name}
                </p>
                <p
                  className="text-xs tracking-[0.2em] uppercase"
                  style={{ color: 'var(--color-taupe)' }}
                >
                  {brand.subtitle}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <p
              className="text-xs font-medium tracking-[0.2em] uppercase"
              style={{ color: 'var(--color-taupe)' }}
            >
              Navegação
            </p>
            <ul className="mt-5 space-y-2.5">
              {navigation.map((item) => (
                <li key={item.sectionId}>
                  <button
                    type="button"
                    onClick={() => onNavigateSection(item.sectionId)}
                    className="editorial-link py-1 text-sm transition-opacity hover:opacity-75"
                    style={{ color: 'var(--color-wine)' }}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Contact Channels & Location */}
          <div className="md:col-span-4">
            <p
              className="text-xs font-medium tracking-[0.2em] uppercase"
              style={{ color: 'var(--color-taupe)' }}
            >
              Canais oficiais
            </p>

            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-opacity hover:opacity-75"
                  style={{ color: 'var(--color-wine)' }}
                >
                  <MessageCircle className="h-4 w-4 shrink-0" style={{ color: 'var(--color-taupe)' }} aria-hidden="true" />
                  <span>Agendar conversa (WhatsApp)</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
              </li>

              <li>
                <a
                  href={contact.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-opacity hover:opacity-75"
                  style={{ color: 'var(--color-wine)' }}
                >
                  <Instagram className="h-4 w-4 shrink-0" style={{ color: 'var(--color-taupe)' }} aria-hidden="true" />
                  <span>{contact.instagram.handle}</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
              </li>

              <li>
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-opacity hover:opacity-75"
                  style={{ color: 'var(--color-wine)' }}
                >
                  <MapPin className="h-4 w-4 shrink-0" style={{ color: 'var(--color-taupe)' }} aria-hidden="true" />
                  <span>Ver localização no Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-14 flex flex-col justify-between gap-4 border-t pt-8 text-xs sm:flex-row sm:items-center"
          style={{
            borderColor: 'var(--color-border)',
            color: 'var(--color-taupe)',
          }}
        >
          <p>
            © {currentYear} {brand.fullTitle}. Todos os direitos reservados.
          </p>
          <p>Arquitetura Residencial & Design de Interiores</p>
        </div>
      </div>
    </footer>
  );
}
