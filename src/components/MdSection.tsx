import { useEffect, useRef, useState } from 'react';
import { MD_PROFILE } from '../data/content';

/**
 * "A Message from the Managing Director" — editorial layout: portrait in an
 * offset terracotta frame, a large quotation mark, the MD's message, a
 * closing thank-you and a signature with a hand-drawn underline. Plays one
 * entrance when the section scrolls into view.
 */
export function MdSection() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const signature = MD_PROFILE.name || 'Managing Director';

  return (
    <section
      ref={ref}
      id="our-md"
      className={`mdx band-section w-full bg-[var(--pista-wash)] text-[var(--ink)]${inView ? ' mdx-in' : ''}`}
      aria-labelledby="mdx-heading"
    >
      <div className="container-main mdx-grid">
        <figure className="mdx-fig mdx-rv">
          <span className="mdx-frame" aria-hidden="true" />
          <div className="mdx-photo">
            <div className="mdx-par" data-parallax>
              <img
                src={MD_PROFILE.imageSrc}
                alt={MD_PROFILE.imageAlt}
                width={360}
                height={450}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </figure>

        <div>
          <span className="mdx-mark mdx-rv mdx-d1" aria-hidden="true">
            “
          </span>
          <h2 id="mdx-heading" data-split className="mdx-h2">
            {MD_PROFILE.headline} <em>{MD_PROFILE.headlineAccent}</em>
          </h2>
          {MD_PROFILE.message.map((para, i) => (
            <p key={i} className={`mdx-body mdx-rv mdx-d${Math.min(i + 2, 3)}`}>
              {para}
            </p>
          ))}
          <p className="mdx-close mdx-rv mdx-d3">{MD_PROFILE.closing}</p>

          <div className="mdx-foot mdx-rv mdx-d4">
            <div>
              <div className="mdx-sig">
                <span className="mdx-sig-name">{signature}</span>
                <svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength={1} d="M2 9 C 40 3, 80 12, 120 6 S 180 4, 198 8" />
                </svg>
              </div>
              <span className="mdx-role">{MD_PROFILE.name ? MD_PROFILE.role : 'MN Interiors'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
