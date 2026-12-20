import { gsap, SplitText } from './gsap';

/**
 * Page-wide scroll motion (GSAP). Markup hooks:
 *  - [data-split]        section headings: lines rise out of a mask, matching the hero headline
 *  - [data-hero]         hero block; [data-hero-bg] drifts/zooms and [data-hero-content] recedes on scroll
 *  - [data-parallax]     image wrapper inside an overflow-hidden frame; drifts ±4% (desktop only)
 *
 * Everything is created inside gsap.matchMedia, so the returned cleanup reverts
 * all splits, tweens and ScrollTriggers.
 */
export function initSiteMotion(): () => void {
  const mm = gsap.matchMedia();

  mm.add(
    {
      motion: '(prefers-reduced-motion: no-preference)',
      reduced: '(prefers-reduced-motion: reduce)',
      desktop: '(min-width: 900px)',
    },
    (ctx) => {
      const { motion, desktop } = ctx.conditions as Record<string, boolean>;

      // 1. Section headings — the hero's line-by-line rise, repeated as the site's signature.
      // Each heading is split only when it comes within one screen of the viewport:
      // splitting every heading on load cost ~300 ms of main-thread stalls on phones.
      const splitHeading = (el: HTMLElement) => {
        const scrollTrigger = { trigger: el, start: 'top 97%', once: true };

        if (!motion) {
          gsap.from(el, { opacity: 0, duration: 0.3, ease: 'none', scrollTrigger });
          return;
        }

        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'mn-line',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 105,
              duration: 0.7,
              ease: 'mnOut',
              stagger: 0.085,
              scrollTrigger,
            }),
        });
      };

      const headingIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            headingIO.unobserve(entry.target);
            // ctx.add records the split/tweens so mm.revert() still cleans them up.
            ctx.add(() => splitHeading(entry.target as HTMLElement));
          });
        },
        { rootMargin: '0px 0px 100% 0px' },
      );
      document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => headingIO.observe(el));

      if (!motion) return () => headingIO.disconnect();

      // 2. Hero recedes as the page takes over (replaces the endless Ken Burns loop).
      const hero = document.querySelector<HTMLElement>('[data-hero]');
      if (hero) {
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
        });
        const bg = hero.querySelector('[data-hero-bg]');
        const content = hero.querySelector('[data-hero-content]');
        if (bg) tl.fromTo(bg, { scale: 1, yPercent: 0 }, { scale: 1.08, yPercent: 8 }, 0);
        if (content) tl.fromTo(content, { y: 0, opacity: 1 }, { y: -40, opacity: 0.35 }, 0);
      }

      // 4. Image depth inside photo frames — desktop only.
      if (desktop) {
        document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((wrap) => {
          // Oversize the wrapper so the drift never exposes the frame's edges.
          gsap.set(wrap, { top: '-5%', height: '110%' });
          gsap.fromTo(
            wrap,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: wrap.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        });
      }

      return () => headingIO.disconnect();
    },
  );

  return () => mm.revert();
}
