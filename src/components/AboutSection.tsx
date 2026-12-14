import { siteConfig } from '../config/siteConfig';
import { EditorialImage } from './EditorialImage';

export function AboutSection() {
  const { about, contact } = siteConfig;

  return (
    <section
      id="sobre"
      aria-labelledby="about-heading"
      className="border-t py-20 md:py-28 lg:py-32"
      style={{
        borderColor: 'var(--color-border)',
        backgroundColor: 'var(--color-offwhite)',
      }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[420px] lg:mx-0">
              <EditorialImage
                src={about.portrait.src}
                alt={about.portrait.alt}
                width={about.portrait.width}
                height={about.portrait.height}
                imgClassName="object-top"
              />
            </div>
          </div>

          {/* Institutional Biography Column */}
          <div className="lg:col-span-7 lg:pl-4">
            <p
              data-gsap="scroll-reveal"
              className="text-xs font-medium tracking-[0.22em] uppercase"
              style={{ color: 'var(--color-taupe)' }}
            >
              {about.kicker}
            </p>

            <h2
              id="about-heading"
              data-gsap="text-reveal"
              className="mt-4 font-editorial text-[clamp(2.15rem,3.8vw,3.25rem)] leading-[1.08] font-medium tracking-tight"
              style={{ color: 'var(--color-wine)' }}
            >
              {about.title}
            </h2>

            <div data-gsap="scroll-reveal" className="mt-8 space-y-5">
              {about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="max-w-2xl text-base leading-relaxed"
                  style={{ color: 'var(--color-taupe)' }}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Verified Academic Formation — Clean Unboxed Typography */}
            <div
              data-gsap="scroll-reveal"
              className="mt-10 grid grid-cols-1 gap-6 border-t pt-8 sm:grid-cols-2"
              style={{ borderColor: 'var(--color-border)' }}
            >
              {about.education.map((edu) => (
                <div key={edu.course}>
                  <p
                    className="text-xs font-medium tracking-widest tabular-nums"
                    style={{ color: 'var(--color-rose)' }}
                  >
                    {edu.year}
                  </p>
                  <p
                    className="mt-1 font-editorial text-xl font-medium"
                    style={{ color: 'var(--color-wine)' }}
                  >
                    {edu.course}
                  </p>
                  <p className="mt-0.5 text-sm" style={{ color: 'var(--color-taupe)' }}>
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href={contact.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link py-1 text-xs font-medium tracking-[0.16em] uppercase"
                style={{ color: 'var(--color-wine)' }}
              >
                Instagram {contact.instagram.handle}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
