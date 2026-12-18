import { useEffect, useRef, useState } from 'react';
import { ChatCircleText } from '@phosphor-icons/react';
import { CHENNAI_BENCHMARKS } from '../data/content';
import { responsiveImg } from '../lib/img';

type GsapModule = typeof import('../lib/gsap');

// Where each print sits on the board (wide screens). On narrow screens the
// board becomes a single column and these are ignored.
const LAYOUT = [
  { x: '2%', y: '64px', r: -4, w: '310px' },
  { x: '37%', y: '28px', r: 2.5, w: '300px' },
  { x: '68%', y: '104px', r: -3, w: '310px' },
];

// The small pooja print. It drags and flips like the others (wide screens only).
const DETAIL = {
  src: '/src/assets/images/real_chennai_pooja_unit_1795857021813.jpg',
  alt: 'Carved pooja unit with peacock lattice doors, warm backlighting and lit side glass shelves',
  caption: 'Detail · carved pooja unit',
  title: 'Carved pooja unit',
  summary:
    'Peacock and diya lattice doors, warm golden backlighting, a drawer for pooja essentials and glass niches for lamps.',
  result: 'Built in our own workshop',
  enquiryScope: 'Pooja Room / TV Unit',
};
const DETAIL_INDEX = CHENNAI_BENCHMARKS.length;

/**
 * "Spaces we have finished": finished projects pinned to a board like prints.
 * Wide screens: drag the prints around (GSAP Draggable + inertia); tap one to
 * flip it and read the project. Narrow screens: tap to flip only, since
 * dragging would fight the page scroll.
 */
export function SpacesMoodboard({
  onEnquire,
}: {
  onEnquire: (scope: string, projectTitle: string) => void;
}) {
  const boardRef = useRef<HTMLDivElement>(null);
  const gsapRef = useRef<GsapModule | null>(null);
  const [flipped, setFlipped] = useState<boolean[]>(() => [...CHENNAI_BENCHMARKS, DETAIL].map(() => false));
  const toggleRef = useRef((i: number) => {});
  toggleRef.current = (i: number) =>
    setFlipped((prev) => prev.map((f, j) => (j === i ? !f : f)));

  // Turn the card to match state
  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    board.querySelectorAll<HTMLElement>('[data-print]').forEach((el) => {
      const i = Number(el.dataset.print);
      const inner = el.querySelector<HTMLElement>('.pin-inner');
      const stamp = el.querySelector<HTMLElement>('.pin-stamp');
      const g = gsapRef.current;
      if (!inner) return;
      if (g) {
        g.gsap.to(inner, { rotationY: flipped[i] ? 180 : 0, duration: reduce ? 0 : 0.5, ease: 'mnOut' });
        if (stamp) g.gsap.to(stamp, { opacity: flipped[i] ? 0 : 1, duration: reduce ? 0 : 0.15 });
      } else {
        inner.style.transform = `rotateY(${flipped[i] ? 180 : 0}deg)`;
        if (stamp) stamp.style.opacity = flipped[i] ? '0' : '1';
      }
    });
  }, [flipped]);

  // Entrance, tilt and dragging (GSAP loads lazily, after first paint)
  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    let alive = true;
    let revert: (() => void) | undefined;

    import('../lib/gsap').then((m) => {
      if (!alive) return;
      gsapRef.current = m;
      const { gsap, Draggable } = m;
      const items = [...board.querySelectorAll<HTMLElement>('[data-tilt]')];
      const prints = [...board.querySelectorAll<HTMLElement>('[data-print]')];
      const mm = gsap.matchMedia();

      mm.add(
        { wide: '(min-width: 900px)', motion: '(prefers-reduced-motion: no-preference)' },
        (ctx) => {
          const { wide, motion } = ctx.conditions as Record<string, boolean>;
          const tilt = (el: HTMLElement) => Number(el.dataset.tilt) * (wide ? 1 : 0.4);
          items.forEach((el) => gsap.set(el, { rotation: tilt(el), x: 0, y: 0 }));

          if (motion) {
            gsap.from(items, {
              y: -50,
              opacity: 0,
              rotation: (_i: number, el: HTMLElement) => tilt(el) + 8,
              duration: 0.8,
              ease: 'back.out(1.3)',
              stagger: 0.1,
              scrollTrigger: { trigger: board, start: 'top 75%', once: true },
            });
          }

          if (wide) {
            let z = 10;
            Draggable.create(items, {
              bounds: board,
              inertia: true,
              edgeResistance: 0.85,
              onPress() {
                const t = this.target as HTMLElement;
                t.style.zIndex = String(++z);
                t.classList.add('is-lifted');
                gsap.to(t, { scale: 1.04, duration: 0.2, ease: 'mnOut' });
              },
              onRelease() {
                const t = this.target as HTMLElement;
                t.classList.remove('is-lifted');
                gsap.to(t, { scale: 1, duration: 0.3, ease: 'mnOut' });
              },
              onClick(e: PointerEvent) {
                const t = this.target as HTMLElement;
                // The enquiry button on the back handles its own click
                if ((e.target as HTMLElement).closest('button')) return;
                if (t.dataset.print) toggleRef.current(Number(t.dataset.print));
              },
            });
            return () => items.forEach((el) => Draggable.get(el)?.kill());
          }

          const onTap = (e: Event) => {
            if ((e.target as HTMLElement).closest('button')) return;
            toggleRef.current(Number((e.currentTarget as HTMLElement).dataset.print));
          };
          prints.forEach((el) => el.addEventListener('click', onTap));
          return () => prints.forEach((el) => el.removeEventListener('click', onTap));
        },
      );
      revert = () => mm.revert();
    });

    return () => {
      alive = false;
      revert?.();
    };
  }, []);

  return (
    <>
      <div className="pin-board" ref={boardRef}>
        <div
          className="pin-print pin-detail"
          data-print={DETAIL_INDEX}
          data-tilt="7"
          style={{ '--x': '21%', '--y': '372px', '--w': '230px' } as React.CSSProperties}
          role="button"
          tabIndex={0}
          aria-pressed={flipped[DETAIL_INDEX]}
          aria-label={`${DETAIL.title}: ${flipped[DETAIL_INDEX] ? 'show photo' : 'show details'}`}
          onKeyDown={(e) => {
            if (e.target !== e.currentTarget) return;
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleRef.current(DETAIL_INDEX);
            }
          }}
        >
          <div className="pin-inner">
            <div className="pin-face" inert={flipped[DETAIL_INDEX]}>
              <img {...responsiveImg(DETAIL.src, '230px')} alt={DETAIL.alt} loading="lazy" decoding="async" draggable={false} />
              <div className="pin-cap">
                <span>{DETAIL.caption}</span>
              </div>
            </div>
            <div className="pin-face pin-back" inert={!flipped[DETAIL_INDEX]}>
              <h3>{DETAIL.title}</h3>
              <p>{DETAIL.summary}</p>
              <p className="pin-result">{DETAIL.result}</p>
              <button type="button" className="pin-enquire" onClick={() => onEnquire(DETAIL.enquiryScope, DETAIL.title)}>
                Get a quote for a pooja unit <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>

        {CHENNAI_BENCHMARKS.map((p, i) => {
          const pos = LAYOUT[i];
          const isFlipped = flipped[i];
          return (
            <div
              key={p.title}
              className="pin-print"
              data-print={i}
              data-tilt={pos.r}
              style={{ '--x': pos.x, '--y': pos.y, '--w': pos.w } as React.CSSProperties}
              role="button"
              tabIndex={0}
              aria-pressed={isFlipped}
              aria-label={`${p.title}: ${isFlipped ? 'show photo' : 'show details'}`}
              onKeyDown={(e) => {
                if (e.target !== e.currentTarget) return;
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleRef.current(i);
                }
              }}
            >
              <span className="pin-tape" aria-hidden="true" />
              <span className="pin-stamp" title={p.result}>
                {p.stamp}
              </span>
              <div className="pin-inner">
                <div className="pin-face" inert={isFlipped}>
                  <img
                    {...responsiveImg(p.imageSrc, '(max-width: 899px) 340px, 310px')}
                    alt={p.imageAlt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                  <div className="pin-cap">
                    <h3>{p.title}</h3>
                    <span>{p.meta}</span>
                  </div>
                </div>
                <div className="pin-face pin-back" inert={!isFlipped}>
                  <span className="eyebrow-label text-[var(--pink-aa)]">Project 0{i + 1}</span>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <p className="pin-result">{p.result}</p>
                  <button type="button" className="pin-enquire" onClick={() => onEnquire(p.enquiryScope, p.title)}>
                    Get a quote for a similar space <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        <div
          className="pin-note"
          data-tilt="-2"
          style={{ '--x': '52%', '--y': '470px' } as React.CSSProperties}
        >
          <span className="pin-note-wide">Drag the prints around. Tap one to read its story.</span>
          <span className="pin-note-narrow">Tap a print to read its story.</span>
          <small>Every piece built in our own workshop</small>
        </div>
      </div>

      <div className="mt-9 text-center">
        <button type="button" onClick={() => onEnquire('', '')} className="btn-pink btn-lg max-[680px]:w-full">
          <ChatCircleText size={18} weight="fill" aria-hidden="true" />
          <span>Book a consultation</span>
        </button>
      </div>
    </>
  );
}
