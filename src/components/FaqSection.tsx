import { useEffect, useRef, useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { faqData, type FaqItem } from '../data/faq';
import { animateAccordionContent } from '../animations/gsapAnimations';

function FaqAccordionItem({
  item,
  index,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      if (contentRef.current) {
        contentRef.current.style.height = isOpen ? 'auto' : '0px';
        contentRef.current.style.opacity = isOpen ? '1' : '0';
      }
      return;
    }
    animateAccordionContent(contentRef.current, isOpen);
  }, [isOpen]);

  return (
    <div
      className="border-b"
      style={{ borderColor: 'var(--color-border)' }}
    >
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`faq-panel-${item.id}`}
          id={`faq-trigger-${item.id}`}
          className="flex min-h-[64px] w-full items-center justify-between gap-6 py-6 text-left transition-opacity hover:opacity-80"
        >
          <span className="flex items-baseline gap-4">
            <span
              className="font-editorial text-lg tabular-nums"
              style={{ color: 'var(--color-rose)' }}
            >
              {String(index + 1).padStart(2, '0')}.
            </span>
            <span
              className="font-editorial text-xl font-medium md:text-2xl"
              style={{ color: 'var(--color-wine)' }}
            >
              {item.question}
            </span>
          </span>

          <span
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center"
            style={{ color: 'var(--color-wine)' }}
            aria-hidden="true"
          >
            {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          </span>
        </button>
      </h3>

      <div
        id={`faq-panel-${item.id}`}
        role="region"
        aria-labelledby={`faq-trigger-${item.id}`}
        ref={contentRef}
        className="overflow-hidden"
      >
        <p
          className="pb-7 pl-9 text-sm leading-relaxed md:max-w-3xl md:text-base"
          style={{ color: 'var(--color-taupe)' }}
        >
          {item.answer}
        </p>
      </div>
    </div>
  );
}

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqData[0]?.id ?? null);

  return (
    <section
      aria-labelledby="faq-heading"
      className="py-20 md:py-28 lg:py-32"
      style={{ backgroundColor: 'var(--color-offwhite-light)' }}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p
              data-gsap="scroll-reveal"
              className="text-xs font-medium tracking-[0.22em] uppercase"
              style={{ color: 'var(--color-taupe)' }}
            >
              Dúvidas frequentes
            </p>
            <h2
              id="faq-heading"
              data-gsap="text-reveal"
              className="mt-4 font-editorial text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-medium tracking-tight"
              style={{ color: 'var(--color-wine)' }}
            >
              Etapas e funcionamento do escritório
            </h2>
            <p
              data-gsap="scroll-reveal"
              className="mt-4 text-sm leading-relaxed"
              style={{ color: 'var(--color-taupe)' }}
            >
              Informações gerais sobre como conduzimos cada fase do seu projeto, desde o primeiro contato até a entrega técnica.
            </p>
          </div>

          <div
            data-gsap="scroll-reveal"
            className="border-t lg:col-span-8"
            style={{ borderColor: 'var(--color-border)' }}
          >
            {faqData.map((item, idx) => (
              <FaqAccordionItem
                key={item.id}
                item={item}
                index={idx}
                isOpen={openId === item.id}
                onToggle={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
