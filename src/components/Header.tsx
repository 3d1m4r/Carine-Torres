import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { animateMobileMenu } from '../animations/gsapAnimations';

interface HeaderProps {
  onNavigateSection: (sectionId: string) => void;
}

export function Header({ onNavigateSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    animateMobileMenu(mobileDrawerRef.current, isMobileOpen);
  }, [isMobileOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileOpen) {
        setIsMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileOpen]);

  const handleLinkClick = (sectionId: string) => {
    setIsMobileOpen(false);
    onNavigateSection(sectionId);
  };

  const solidHeader = isScrolled || isMobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        solidHeader
          ? 'border-b bg-[#F4EEEC]/95 backdrop-blur-md'
          : 'border-b border-transparent bg-[#F4EEEC]/50 backdrop-blur-md'
      }`}
      style={{
        borderColor: solidHeader ? 'var(--color-border)' : 'transparent',
      }}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-6 md:px-10 lg:px-12">
        {/* 1. Carine Torres */}
        <button
          type="button"
          onClick={() => handleLinkClick('inicio')}
          className="flex min-h-[44px] items-center whitespace-nowrap shrink-0 text-left focus-visible:outline-2"
          aria-label="Voltar ao início - Carine Torres"
        >
          <span
            className="font-editorial text-2xl font-medium tracking-tight md:text-[1.65rem]"
            style={{ color: 'var(--color-wine)' }}
          >
            {siteConfig.brand.name}
          </span>
        </button>

        {/* 2..6. Início | Sobre | Projetos | Serviços | Contato */}
        <nav
          className="hidden items-center gap-7 lg:flex lg:gap-8"
          aria-label="Navegação principal"
        >
          {siteConfig.navigation.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => handleLinkClick(item.sectionId)}
              className="editorial-link py-1 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 hover:opacity-80"
              style={{ color: 'var(--color-wine)' }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* 7. Agendar conversa */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={siteConfig.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[40px] items-center justify-center gap-2 rounded-[2px] px-5 py-2 text-xs font-medium tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 lg:inline-flex"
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
            <span>Agendar conversa</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center lg:hidden"
            style={{ color: 'var(--color-wine)' }}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={isMobileOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      <div
        id="mobile-navigation-drawer"
        ref={mobileDrawerRef}
        style={{
          display: 'none',
          backgroundColor: 'var(--color-offwhite)',
          borderColor: 'var(--color-border)',
        }}
        className="flex-col border-t px-6 pb-8 pt-4 lg:hidden"
      >
        <nav className="flex flex-col" aria-label="Navegação mobile">
          {siteConfig.navigation.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              data-gsap="mobile-nav-item"
              onClick={() => handleLinkClick(item.sectionId)}
              className="flex min-h-[48px] w-full items-center justify-between border-b py-3 text-left font-editorial text-2xl font-medium"
              style={{
                borderColor: 'var(--color-border)',
                color: 'var(--color-wine)',
              }}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div data-gsap="mobile-nav-item" className="mt-6">
          <a
            href={siteConfig.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileOpen(false)}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase transition-colors"
            style={{
              backgroundColor: 'var(--color-wine)',
              color: 'var(--color-offwhite)',
            }}
          >
            <span>Agendar conversa</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
