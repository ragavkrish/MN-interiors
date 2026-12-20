import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { SIGNATURE_ROOMS } from '../data/content';
import { responsiveImg } from '../lib/img';
import { useNearViewport } from '../lib/useNearViewport';

interface ServicesFloorPlanProps {
  onEnquire: (scope: string, title: string) => void;
}

/*
 * Floor-plan geometry, viewBox "0 0 600 450".
 * `i` = index into SIGNATURE_ROOMS (0 kitchens, 1 wardrobes, 2 pooja, 3 living, 4 bath, 5 bedroom 2, 6 dining).
 * Array order = reveal order (Living, Kitchen, Pooja, Dining, Bedroom, Bath, Bedroom 2).
 * (x, y, w, h) = room rect, (lx, ly) = label baseline, (px, py) = pin centre.
 */
const ROOMS = [
  { i: 3, x: 20, y: 20, w: 330, h: 240, lx: 40, ly: 238, px: 185, py: 140 },
  { i: 0, x: 350, y: 20, w: 230, h: 180, lx: 390, ly: 160, px: 465, py: 110 },
  { i: 2, x: 350, y: 200, w: 110, h: 100, lx: 368, ly: 268, px: 405, py: 238 },
  { i: 6, x: 460, y: 200, w: 120, h: 100, lx: 478, ly: 268, px: 520, py: 238 },
  { i: 1, x: 20, y: 260, w: 290, h: 170, lx: 64, ly: 412, px: 120, py: 335 },
  { i: 4, x: 310, y: 300, w: 110, h: 130, lx: 326, ly: 412, px: 365, py: 345 },
  { i: 5, x: 420, y: 300, w: 160, h: 130, lx: 438, ly: 412, px: 500, py: 345 },
] as const;

// Non-uniform stagger for room labels + pins during the first reveal (ms).
const REVEAL_DELAYS = [900, 950, 1000, 1050, 1100, 1150, 1200];

// Radius that lets the flood circle cover the whole room from its pin.
const floodRadius = (r: (typeof ROOMS)[number]) =>
  Math.ceil(
    Math.max(
      Math.hypot(r.px - r.x, r.py - r.y),
      Math.hypot(r.x + r.w - r.px, r.py - r.y),
      Math.hypot(r.px - r.x, r.y + r.h - r.py),
      Math.hypot(r.x + r.w - r.px, r.y + r.h - r.py),
    ),
  );

const num = (i: number) => String(i + 1).padStart(2, '0');

type Phase = 'armed' | 'playing' | 'done';

export function ServicesFloorPlan({ onEnquire }: ServicesFloorPlanProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const timers = useRef<number[]>([]);
  const startedRef = useRef(false);

  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState<Phase>('armed');
  const [selVisible, setSelVisible] = useState(false);
  const [userHasSelected, setUserHasSelected] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [textKey, setTextKey] = useState(0);
  const [tabsReady, setTabsReady] = useState(false);
  // Hidden room photos are only added once the section is close to the screen.
  const nearScreen = useNearViewport(rootRef);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  // First reveal: plays once when the section scrolls into view.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const io = new IntersectionObserver(
      ([entry]) => {
        setOnScreen(entry.isIntersecting);
        if (!entry.isIntersecting || startedRef.current) return;
        startedRef.current = true;
        if (reduced) {
          setSelVisible(true);
          setPhase('done');
          return;
        }
        setPhase('playing');
        timers.current.push(
          window.setTimeout(() => {
            setSelVisible(true); // Kitchen flood plays as a demo
            setTextKey((k) => k + 1);
          }, 1250),
          window.setTimeout(() => setPhase('done'), 1800),
        );
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimers();
    };
  }, []);

  const select = (i: number) => {
    // A user choice during the reveal skips straight to the end state.
    if (phase !== 'done') {
      startedRef.current = true;
      clearTimers();
      setPhase('done');
      setSelVisible(true);
    }
    setUserHasSelected(true);
    if (i !== active) {
      setActive(i);
      setTextKey((k) => k + 1);
    }
  };

  const onRoomKey = (e: KeyboardEvent, i: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      select(i);
    }
  };

  // Mobile tab indicator: measure the active tab and slide the pill behind it.
  useLayoutEffect(() => {
    const place = () => {
      const tabs = tabsRef.current;
      const ind = indicatorRef.current;
      if (!tabs || !ind) return;
      const btn = tabs.querySelector<HTMLButtonElement>(`[data-i="${active}"]`);
      if (!btn) return;
      ind.style.width = `${btn.offsetWidth}px`;
      ind.style.transform = `translateX(${btn.offsetLeft}px)`;
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  useEffect(() => {
    // Enable the indicator slide only after first paint.
    let r2 = 0;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => setTabsReady(true));
    });
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
    };
  }, []);

  useEffect(() => {
    if (!userHasSelected) return;
    const btn = tabsRef.current?.querySelector<HTMLButtonElement>(`[data-i="${active}"]`);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    btn?.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
  }, [active, userHasSelected]);

  const room = SIGNATURE_ROOMS[active];

  return (
    <div
      ref={rootRef}
      className="fp"
      data-phase={phase}
      data-sel={selVisible ? '1' : '0'}
      data-calm={userHasSelected ? '1' : '0'}
      data-offscreen={onScreen ? '0' : '1'}
    >
      <div className="fp-plan">
        {/* Mobile tabs (hidden on desktop) */}
        <div className="fp-tabs" ref={tabsRef} role="group" aria-label="Choose a service">
          <span ref={indicatorRef} className="fp-tabs-ind" data-ready={tabsReady ? '1' : '0'} aria-hidden="true" />
          {SIGNATURE_ROOMS.map((s, i) => (
            <button
              key={s.title}
              type="button"
              data-i={i}
              data-on={i === active ? '1' : '0'}
              aria-pressed={i === active}
              onClick={() => select(i)}
            >
              {s.shortLabel}
            </button>
          ))}
        </div>

        <svg
          className="fp-svg"
          viewBox="0 0 600 450"
          role="group"
          aria-label="Floor plan of a home. Select a room to see that service."
        >
          <defs>
            {ROOMS.map((r) => (
              <clipPath key={r.i} id={`fp-clip-${r.i}`}>
                <rect x={r.x} y={r.y} width={r.w} height={r.h} />
              </clipPath>
            ))}
          </defs>

          {/* Furniture hints */}
          <g className="fp-furniture">
            {/* Living: TV unit, sofa, rug */}
            <rect className="fp-furn-fill" x="120" y="28" width="130" height="14" />
            <rect className="fp-furn" x="110" y="150" width="150" height="44" rx="6" />
            <rect className="fp-furn" x="118" y="150" width="134" height="14" rx="3" />
            <rect className="fp-furn" x="140" y="80" width="90" height="50" rx="3" strokeDasharray="2 3" />
            {/* Kitchen: L counter, hob, sink */}
            <path className="fp-furn-fill" d="M358 28 H572 V160 H550 V50 H358 Z" />
            <circle className="fp-furn" cx="420" cy="39" r="5" />
            <circle className="fp-furn" cx="440" cy="39" r="5" />
            <rect className="fp-furn" x="553" y="90" width="14" height="30" rx="3" />
            {/* Pooja: mandapam */}
            <path className="fp-furn-fill" d="M380 208 h50 v18 h-50 Z" />
            <path className="fp-furn" d="M380 226 q25 -14 50 0" />
            {/* Bedroom: wardrobe strip, bed, pillows */}
            <rect className="fp-furn-fill" x="28" y="268" width="20" height="150" />
            <path className="fp-furn" d="M28 300 h20 M28 334 h20 M28 368 h20 M28 400 h20" />
            <rect className="fp-furn" x="170" y="290" width="110" height="100" rx="4" />
            <rect className="fp-furn" x="180" y="296" width="40" height="18" rx="4" />
            <rect className="fp-furn" x="230" y="296" width="40" height="18" rx="4" />
            {/* Bath: double vanity, basins, glass shower */}
            <rect className="fp-furn-fill" x="396" y="310" width="16" height="62" />
            <circle className="fp-furn" cx="404" cy="328" r="4" />
            <circle className="fp-furn" cx="404" cy="354" r="4" />
            <rect className="fp-furn" x="318" y="308" width="38" height="38" rx="2" strokeDasharray="3 2" />
            {/* Bedroom 2: wardrobe + study strip, bed, pillows */}
            <rect className="fp-furn-fill" x="554" y="308" width="18" height="114" />
            <path className="fp-furn" d="M554 338 h18 M554 368 h18 M554 396 h18" />
            <rect className="fp-furn" x="462" y="310" width="76" height="62" rx="4" />
            <rect className="fp-furn" x="470" y="315" width="27" height="13" rx="3" />
            <rect className="fp-furn" x="503" y="315" width="27" height="13" rx="3" />
            {/* Dining: crockery console, table, chairs */}
            <rect className="fp-furn-fill" x="556" y="210" width="16" height="78" />
            <rect className="fp-furn" x="490" y="210" width="50" height="24" rx="3" />
            <path className="fp-furn" d="M498 206 h12 M520 206 h12 M498 238 h12 M520 238 h12" />
            {/* Doors */}
            <path className="fp-door" d="M350 120 a40 40 0 0 1 -40 40" />
            <path className="fp-door" d="M190 260 a36 36 0 0 0 36 36" />
          </g>

          {/* Walls */}
          <rect className="fp-wall fp-wall-outer" x="20" y="20" width="560" height="410" />
          <path
            className="fp-wall fp-wall-inner"
            d="M350 20 V110 M350 160 V300 M350 200 H580 M350 300 H580 M460 200 V300 M20 260 H190 M226 260 H350 M310 260 V430 M420 300 V430"
          />

          {/* Interactive rooms */}
          {ROOMS.map((r, order) => {
            const s = SIGNATURE_ROOMS[r.i];
            const on = r.i === active;
            return (
              <g
                key={r.i}
                className="fp-room"
                data-on={on ? '1' : '0'}
                style={{ ['--fp-delay' as string]: `${REVEAL_DELAYS[order]}ms` } as CSSProperties}
                role="button"
                tabIndex={0}
                aria-label={s.title}
                aria-pressed={on}
                onClick={() => select(r.i)}
                onFocus={() => select(r.i)}
                onKeyDown={(e) => onRoomKey(e, r.i)}
              >
                <rect className="fp-hit" x={r.x} y={r.y} width={r.w} height={r.h} />
                <circle
                  className="fp-flood"
                  cx={r.px}
                  cy={r.py}
                  r={floodRadius(r)}
                  clipPath={`url(#fp-clip-${r.i})`}
                />
                <rect className="fp-ring" x={r.x + 4} y={r.y + 4} width={r.w - 8} height={r.h - 8} rx="2" />
                <g className="fp-mark">
                  <text className="fp-num" x={r.lx} y={r.ly - 20}>{num(r.i)}</text>
                  <text className="fp-label" x={r.lx} y={r.ly}>{s.roomLabel}</text>
                  <g className="fp-pulse-wrap">
                    <circle className="fp-pulse" cx={r.px} cy={r.py} r="6" />
                  </g>
                  <circle className="fp-pin" cx={r.px} cy={r.py} r="4" />
                </g>
              </g>
            );
          })}
        </svg>

        <p className="fp-hint">
          <i aria-hidden="true" />
          Tap a room to see what we build there
        </p>
      </div>

      <div className="fp-detail" aria-live="polite">
        <div className="fp-photo">
          <div className="fp-par" data-parallax>
            {SIGNATURE_ROOMS.map((s, i) =>
              s.imageSrc ? (
                i !== active && !nearScreen ? null : (
                <img
                  key={s.roomLabel}
                  {...responsiveImg(s.imageSrc, '(max-width: 900px) calc(100vw - 40px), 470px')}
                  alt={i === active ? s.imageAlt : ''}
                  aria-hidden={i === active ? undefined : true}
                  data-on={i === active ? '1' : '0'}
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                )
              ) : (
                <div
                  key={s.roomLabel}
                  className="fp-photo-fallback"
                  role="img"
                  aria-label={s.imageAlt}
                  aria-hidden={i === active ? undefined : true}
                  data-on={i === active ? '1' : '0'}
                >
                  <svg
                    viewBox="0 0 480 300"
                    className="fp-fallback-svg"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="fp-dining-glow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#D6AE78" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#D6AE78" stopOpacity="0.04" />
                      </linearGradient>
                    </defs>
                    {/* Backlit crockery & buffet elevation */}
                    <rect x="64" y="42" width="352" height="168" fill="none" stroke="rgba(214,174,120,0.38)" strokeWidth="1.2" />
                    {/* Left & right fluted glass display towers */}
                    <rect x="74" y="52" width="76" height="148" fill="url(#fp-dining-glow)" stroke="rgba(214,174,120,0.55)" strokeWidth="1" />
                    <path d="M74 88 H150 M74 124 H150 M74 160 H150" stroke="rgba(250,246,240,0.28)" strokeWidth="0.9" />
                    <rect x="330" y="52" width="76" height="148" fill="url(#fp-dining-glow)" stroke="rgba(214,174,120,0.55)" strokeWidth="1" />
                    <path d="M330 88 H406 M330 124 H406 M330 160 H406" stroke="rgba(250,246,240,0.28)" strokeWidth="0.9" />
                    {/* Center buffet niche & backlit shelves */}
                    <rect x="160" y="52" width="160" height="86" fill="rgba(214,174,120,0.08)" stroke="rgba(214,174,120,0.4)" strokeWidth="1" />
                    <line x1="170" y1="95" x2="310" y2="95" stroke="rgba(214,174,120,0.65)" strokeWidth="1.2" />
                    <rect x="160" y="144" width="160" height="56" fill="rgba(250,246,240,0.06)" stroke="rgba(214,174,120,0.45)" strokeWidth="1" />
                    <path d="M213 144 V200 M267 144 V200" stroke="rgba(214,174,120,0.3)" strokeWidth="0.9" />
                    {/* Linear brass pendant */}
                    <path d="M196 18 V70 M284 18 V70" stroke="rgba(214,174,120,0.55)" strokeWidth="1" />
                    <line x1="172" y1="70" x2="308" y2="70" stroke="#E8C99B" strokeWidth="2.4" strokeLinecap="round" />
                    {/* Foreground bespoke dining table & chairs silhouette */}
                    <rect x="122" y="218" width="236" height="11" rx="2" fill="#E8DFD3" fillOpacity="0.9" />
                    <path d="M168 229 V266 M312 229 V266" stroke="rgba(232,223,211,0.75)" strokeWidth="6" strokeLinecap="square" />
                    <path d="M138 238 H158 V266 M218 238 H262 V266 M322 238 H342 V266" fill="none" stroke="rgba(214,174,120,0.45)" strokeWidth="1.2" />
                  </svg>
                  <div className="fp-fallback-cap">
                    <span>{s.roomLabel}</span>
                    <small>Bespoke crockery &amp; dining elevation</small>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>

        <div className="fp-text" key={`${active}-${textKey}`}>
          <p className="fp-kicker">
            <span className="fp-kicker-num">{num(active)}</span>
            <span className="fp-tag">{room.tag}</span>
          </p>
          <h3 className="fp-title">{room.title}</h3>
          <p className="fp-body">{room.body}</p>
          <div className="fp-actions">
            <button
              type="button"
              className="btn-pink fp-cta"
              onClick={() => onEnquire(room.enquiryScope, room.title)}
            >
              Get a quote for {room.ctaNoun}
            </button>
            <span className="fp-spec">{room.spec}</span>
          </div>
        </div>

        <button
          type="button"
          className="fp-commercial tap-target"
          onClick={() => onEnquire('Commercial Spaces', 'Commercial spaces')}
        >
          Commercial spaces too <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
