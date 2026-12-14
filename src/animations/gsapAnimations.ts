import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function initHomeAnimations(scope: HTMLElement | null): () => void {
  if (!scope) return () => {};
  if (prefersReducedMotion()) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    // 1. Hero entrance (immediate, gentle)
    const heroElements = scope.querySelectorAll('[data-gsap="hero-reveal"]');
    if (heroElements.length > 0) {
      gsap.from(heroElements, {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }

    const heroMedia = scope.querySelector('[data-gsap="hero-image"]');
    if (heroMedia) {
      gsap.from(heroMedia, {
        clipPath: 'inset(6% 0% 6% 0%)',
        opacity: 0,
        duration: 1.05,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'clipPath,opacity',
      });
    }

    // 2. Text Reveal on section titles
    scope.querySelectorAll<HTMLElement>('[data-gsap="text-reveal"]').forEach((el) => {
      gsap.from(el, {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });
    });

    // 3. Scroll Reveal on sections / blocks
    scope.querySelectorAll<HTMLElement>('[data-gsap="scroll-reveal"]').forEach((el) => {
      gsap.from(el, {
        y: 20,
        opacity: 0,
        duration: 0.75,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });
    });

    // 4. Image Reveal with editorial mask
    scope.querySelectorAll<HTMLElement>('[data-gsap="image-reveal"]').forEach((el) => {
      gsap.from(el, {
        clipPath: 'inset(8% 0% 8% 0%)',
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'clipPath,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });
    });

    // 5. Subtle Parallax on featured photographs (desktop only)
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      scope.querySelectorAll<HTMLElement>('[data-gsap="parallax"]').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement || img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    });
  }, scope);

  return () => {
    ctx.revert();
  };
}

export function animatePageEnter(container: HTMLElement | null): void {
  if (!container || prefersReducedMotion()) return;
  gsap.fromTo(
    container,
    { opacity: 0, y: 14 },
    {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    }
  );
}

export function animateMobileMenu(drawer: HTMLElement | null, open: boolean): void {
  if (!drawer) return;
  if (prefersReducedMotion()) {
    drawer.style.display = open ? 'flex' : 'none';
    drawer.style.opacity = open ? '1' : '0';
    return;
  }

  const links = drawer.querySelectorAll('[data-gsap="mobile-nav-item"]');
  if (open) {
    gsap.set(drawer, { display: 'flex' });
    gsap.fromTo(
      drawer,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.32, ease: 'power3.out' }
    );
    if (links.length > 0) {
      gsap.fromTo(
        links,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.38,
          stagger: 0.05,
          delay: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }
  } else {
    gsap.to(drawer, {
      opacity: 0,
      y: -8,
      duration: 0.22,
      ease: 'power2.in',
      onComplete: () => {
        drawer.style.display = 'none';
      },
    });
  }
}

export function animateAccordionContent(contentEl: HTMLElement | null, isOpen: boolean): void {
  if (!contentEl) return;
  if (prefersReducedMotion()) {
    contentEl.style.height = isOpen ? 'auto' : '0px';
    contentEl.style.opacity = isOpen ? '1' : '0';
    return;
  }

  if (isOpen) {
    gsap.set(contentEl, { height: 'auto', opacity: 1 });
    const targetHeight = contentEl.offsetHeight;
    gsap.fromTo(
      contentEl,
      { height: 0, opacity: 0 },
      {
        height: targetHeight,
        opacity: 1,
        duration: 0.36,
        ease: 'power3.out',
        onComplete: () => {
          contentEl.style.height = 'auto';
        },
      }
    );
  } else {
    gsap.to(contentEl, {
      height: 0,
      opacity: 0,
      duration: 0.28,
      ease: 'power2.inOut',
    });
  }
}
