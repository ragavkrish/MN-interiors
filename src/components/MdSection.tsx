import { useEffect, useRef, useState } from 'react';
import { MD_PROFILE } from '../data/content';
import { responsiveImg } from '../lib/img';

/**
 * "A Message from the Managing Director": copy on the left; portrait layered
 * over a fluted wood panel, a terracotta block and a dot grid, with a slowly
 * turning "20+ years" seal. Fills one screen below the nav. Plays one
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
      className={`mdx w-full bg-[var(--pista-wash)] text-[var(--ink)]${inView ? ' mdx-in' : ''}`}
      aria-labelledby="mdx-heading"
    >
      <div className="container-main mdx-grid">
        <div className="mdx-copy">
          <p className="mdx-eyebrow mdx-rv">Leadership</p>
          <h2 id="mdx-heading" data-split className="mdx-h2">
            {MD_PROFILE.headline} {MD_PROFILE.headlineAccent}
          </h2>
          {MD_PROFILE.message.map((para, i) => (
            <p key={i} className={`mdx-body mdx-rv mdx-d${Math.min(i + 1, 3)}`}>
              {para}
            </p>
          ))}
          <p className="mdx-close mdx-rv mdx-d3">{MD_PROFILE.closing}</p>

          <div className="mdx-foot mdx-rv mdx-d4">
            <span className="mdx-avatar" aria-hidden="true">
              <img {...responsiveImg(MD_PROFILE.imageSrc, '52px')} alt="" width={52} height={52} loading="lazy" decoding="async" />
            </span>
            <span>
              <span className="mdx-sig-name">{signature}</span>
              <span className="mdx-role">{MD_PROFILE.name ? MD_PROFILE.role : 'MN Interiors'}</span>
            </span>
          </div>
        </div>

        <figure className="mdx-visual">
          <span className="mdx-flute" aria-hidden="true" />
          <span className="mdx-block" aria-hidden="true" />
          <span className="mdx-dots" aria-hidden="true" />
          <div className="mdx-photo">
            <div className="mdx-par" data-parallax>
              <img
                {...responsiveImg(MD_PROFILE.imageSrc, '(max-width: 860px) min(350px, 80vw), 420px')}
                alt={MD_PROFILE.imageAlt}
                width={410}
                height={510}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div className="mdx-seal" role="img" aria-label="20+ years of craft, 1556+ projects completed">
            <svg viewBox="0 0 150 150" aria-hidden="true">
              <defs>
                <path id="mdx-seal-path" d="M75,75 m-56,0 a56,56 0 1,1 112,0 a56,56 0 1,1 -112,0" />
              </defs>
              <text fontFamily="Hanken Grotesk Variable, sans-serif" fontSize="9.6" fontWeight="700" letterSpacing="2.2" fill="var(--brass)">
                <textPath href="#mdx-seal-path">20+ YEARS OF CRAFT · 1556+ PROJECTS COMPLETED · </textPath>
              </text>
            </svg>
            <span className="mdx-seal-in" aria-hidden="true">
              <span className="mdx-seal-num">20+</span>
              <span className="mdx-seal-lbl">Years</span>
            </span>
          </div>
        </figure>
      </div>
    </section>
  );
}
