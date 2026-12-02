import { useEffect, useRef } from 'react';

interface MdBirdsProps {
  /** Starts the scene; flips true once when the MD section scrolls into view. */
  play: boolean;
  /** The section the birds fly across. */
  sectionRef: React.RefObject<HTMLElement | null>;
  /** The portrait whose top edge the birds perch on. */
  perchRef: React.RefObject<HTMLElement | null>;
}

// Three birds of different sizes read as near / mid / far. dx/dy are fractions
// of the portrait (from its top-right corner) so each one starts in the plant.
const BIRDS = [
  { size: 42, dx: 0.12, dy: 0.13, takeoff: 0, rise: 0, flap: 0.14 },
  { size: 34, dx: 0.2, dy: 0.22, takeoff: 0.25, rise: 34, flap: 0.12 },
  { size: 27, dx: 0.08, dy: 0.3, takeoff: 0.55, rise: 64, flap: 0.11 },
];

/**
 * Decorative: a small flock lifts out of the plant in the MD's portrait, climbs
 * into the open space above the heading and flies off to the right. Plays once; never rendered for
 * reduced-motion users (the matchMedia branch simply does nothing).
 */
export function MdBirds({ play, sectionRef, perchRef }: MdBirdsProps) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!play) return;
    let revert: (() => void) | undefined;
    let alive = true;

    import('../lib/gsap').then(({ gsap }) => {
      const layer = layerRef.current;
      const section = sectionRef.current;
      const perch = perchRef.current;
      if (!alive || !layer || !section || !perch) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const s = section.getBoundingClientRect();
        const p = perch.getBoundingClientRect();
        const birds = gsap.utils.toArray<SVGSVGElement>('.mdx-bird', layer);
        const wings = gsap.utils.toArray<SVGGElement>('.mdx-wing', layer);

        const top = p.top - s.top;
        birds.forEach((bird, i) => {
          const b = BIRDS[i];
          gsap.set(bird, { x: p.right - s.left - b.dx * p.width - b.size / 2, y: top + b.dy * p.height, autoAlpha: 0, scale: 0.7 });
        });
        gsap.set(wings, { transformOrigin: '50% 60%' });

        // Waits for the heading and message to land first.
        const tl = gsap.timeline({ delay: 1.6 });

        birds.forEach((bird, i) => {
          const b = BIRDS[i];
          const at = b.takeoff;
          const flight = 4.4 - i * 0.3;
          // Climb into the top padding (above the eyebrow), never into the copy.
          const endY = Math.max(12, top - 150 - b.rise);

          tl.to(
            wings[i],
            { scaleY: -0.6, duration: b.flap, ease: 'sine.inOut', repeat: Math.round(flight / b.flap) | 1, yoyo: true },
            at,
          );
          tl.to(bird, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'power2.out' }, at);
          // Climbs fast, then accelerates forward: separate x/y eases curve the path.
          tl.to(bird, { y: endY, duration: flight, ease: 'power3.out' }, at);
          tl.to(bird, { x: s.width + 80, duration: flight, ease: 'power1.in' }, at);
          // Shrinks into the distance and fades before leaving the section.
          tl.to(bird, { scale: 0.6, duration: flight - 0.45, ease: 'none' }, at + 0.45);
          tl.to(bird, { autoAlpha: 0, duration: flight * 0.3, ease: 'power1.in' }, at + flight * 0.7);
        });
      });

      revert = () => mm.revert();
    });

    return () => {
      alive = false;
      revert?.();
    };
  }, [play, sectionRef, perchRef]);

  return (
    <div ref={layerRef} className="mdx-birds" aria-hidden="true">
      {BIRDS.map((b, i) => (
        <svg key={i} className="mdx-bird" width={b.size} height={b.size / 2} viewBox="-17 -11 34 17">
          <g className="mdx-wing">
            <path d="M-16 -3 Q -9 -10 0 3 Q 9 -10 16 -3" />
          </g>
        </svg>
      ))}
    </div>
  );
}
