import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight, PhoneCall, Plus, WhatsappLogo } from '@phosphor-icons/react';
import { CONTACT_INFO, TESTIMONIALS } from '../data/content';
import {
  COST_DRIVERS,
  FINISHES,
  KITCHEN_FAQS,
  KITCHEN_GALLERY,
  KITCHEN_HERO,
  KITCHEN_LAYERS,
  KITCHEN_LAYOUTS,
  KITCHEN_STEPS,
  SURFACES,
  type KitchenLayout,
} from '../data/modularKitchen';
import { responsiveImg } from '../lib/img';

interface ModularKitchenPageProps {
  onOpenEnquiry: () => void;
  onEnquireStyle: (scope: string, projectTitle: string) => void;
}

const WHATSAPP_KITCHEN = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
  'Hi MN Interiors, I would like to enquire about a modular kitchen.',
)}`;

const REVIEW = TESTIMONIALS.find((t) => t.name === 'Praveen Civil');

/** Top view of one kitchen layout: counters, sink, hob, fridge and the walking line between them. */
function LayoutPlan({ layout }: { layout: KitchenLayout }) {
  const { sink, hob, fridge } = layout;
  const door = layout.door ?? 'bottom';
  return (
    <svg className="mk-plan" viewBox="0 0 480 380" role="img" aria-label={`Top view of a ${layout.name} kitchen`}>
      <rect x="34" y="34" width="412" height="312" className="mk-wall" />
      {door === 'bottom' ? (
        <>
          <path d="M350 346h84" className="mk-gap" />
          <path d="M350 346v-84a84 84 0 0 1 84 84" className="mk-door" />
        </>
      ) : (
        <>
          <path d="M446 148v84" className="mk-gap" />
          <path d="M446 232h-84a84 84 0 0 1 84-84" className="mk-door" />
        </>
      )}
      <g key={layout.id} className="mk-plan-in">
        {layout.counters.map(([x, y, w, h]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} className="mk-counter" />
        ))}
        {layout.stools?.map(([x, y]) => <circle key={x} cx={x} cy={y} r="11" className="mk-item" />)}

        <rect x={fridge[0] - 25} y={fridge[1] - 25} width="50" height="50" rx="2" className="mk-item" />
        <rect x={sink[0] - 19} y={sink[1] - 19} width="38" height="38" rx="7" className="mk-item" />
        <circle cx={sink[0]} cy={sink[1]} r="3" className="mk-item" />
        <rect x={hob[0] - 27} y={hob[1] - 20} width="54" height="40" rx="3" className="mk-item" />
        <circle cx={hob[0] - 12} cy={hob[1]} r="8" className="mk-item" />
        <circle cx={hob[0] + 12} cy={hob[1]} r="8" className="mk-item" />

        <path d={`M${fridge}L${sink}L${hob}${layout.id === 'straight' ? '' : 'Z'}`} className="mk-walk" />
        {[fridge, sink, hob].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" className="mk-node" />
        ))}
        {(
          [
            ['Fridge', layout.labels.fridge],
            ['Sink', layout.labels.sink],
            ['Hob', layout.labels.hob],
          ] as const
        ).map(([text, [x, y]]) => (
          <text key={text} x={x} y={y} textAnchor="middle" className="mk-plan-label">
            {text}
          </text>
        ))}
      </g>
    </svg>
  );
}

/** The layouts as tabs: pick one, the plan and the advice change. */
function LayoutPicker({ onEnquireStyle }: Pick<ModularKitchenPageProps, 'onEnquireStyle'>) {
  const [active, setActive] = useState(2);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const layout = KITCHEN_LAYOUTS[active];

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + KITCHEN_LAYOUTS.length) % KITCHEN_LAYOUTS.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="mk-picker">
      <div className="mk-tabs" role="tablist" aria-label="Kitchen layouts" onKeyDown={onKeyDown}>
        {KITCHEN_LAYOUTS.map((l, i) => (
          <button
            key={l.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`mk-tab-${l.id}`}
            aria-selected={i === active}
            aria-controls="mk-layout-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {l.name}
          </button>
        ))}
      </div>
      <div id="mk-layout-panel" role="tabpanel" aria-labelledby={`mk-tab-${layout.id}`} className="mk-panel">
        <LayoutPlan layout={layout} />
        <div className="mk-advice">
          <h3>{layout.name} kitchen</h3>
          <p>{layout.text}</p>
          <dl>
            <div>
              <dt>Suits</dt>
              <dd>{layout.suits}</dd>
            </div>
            <div>
              <dt>Watch for</dt>
              <dd>{layout.watch}</dd>
            </div>
          </dl>
          <button
            type="button"
            className="btn-pink btn-md"
            onClick={() => onEnquireStyle('Modular Kitchen', `${layout.name} kitchen layout`)}
          >
            <span>Ask about this layout</span>
            <ArrowRight size={16} weight="bold" className="btn-arrow" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

/** Front view of a kitchen wall. Its four layers line up with the four text rows beside it. */
function Elevation() {
  const cols = [0, 100, 200, 300, 400, 500];
  return (
    <svg className="mk-elev" viewBox="-1 -1 602 502" aria-hidden="true">
      {/* Loft: 0–96 */}
      {cols.map((x) => (
        <g key={`l${x}`}>
          <rect x={x} y="0" width="100" height="90" />
          <path d={`M${x + 40} 80h20`} className="mk-handle" />
        </g>
      ))}
      {/* Wall cabinets: 96–220, chimney over the hob */}
      {[0, 100, 400].map((x) => (
        <g key={`w${x}`}>
          <rect x={x} y="96" width="100" height="124" />
          <path d={`M${x + 40} 210h20`} className="mk-handle" />
        </g>
      ))}
      <path d="M228 96h44v70h-44zM204 206l24-40h44l24 40v14h-92z" />
      <rect x="300" y="96" width="100" height="124" />
      <path d="M312 108h76v100h-76zM312 141h76M312 175h76" className="mk-thin" />
      <path d="M0 223h200M300 223h200" className="mk-glow" />
      {/* Counter: 220–330 */}
      <path d="M0 320h500v10H0z" className="mk-solid" />
      <path d="M50 320v-46a15 15 0 0 1 30 0v12" />
      <path d="M214 320v-8h72v8M222 312v-30h26v30M218 282h34M260 312v-18h22v18" className="mk-thin" />
      <path d="M340 320v-34h18v34M364 320v-26h16v26M430 320v-50h28v50M424 270h40" className="mk-thin" />
      {/* Tall unit with oven */}
      <rect x="500" y="96" width="100" height="384" />
      <path d="M512 180h76v62h-76zM512 254h76v84h-76zM522 268h56" className="mk-thin" />
      <path d="M500 350h100" />
      <path d="M540 364h20" className="mk-handle" />
      {/* Base units: 330–480 */}
      <path d="M0 336h100v144H0zM50 336v144" />
      <path d="M42 352v24M58 352v24" className="mk-handle" />
      <path d="M100 336h200v144H100zM100 372h200M100 426h200" />
      <path d="M185 344h30M185 382h30M185 436h30" className="mk-handle" />
      <path d="M300 336h70v144h-70zM370 336h130v144H370zM370 408h130" />
      <path d="M325 346h20M422 346h26M422 418h26" className="mk-handle" />
      <path d="M8 480h584v20H8z" className="mk-thin" />
    </svg>
  );
}

/** /services/modular-kitchens */
export function ModularKitchenPage({ onOpenEnquiry, onEnquireStyle }: ModularKitchenPageProps) {
  return (
    <main className="mk">
      <section className="mk-hero">
        <div className="container-main">
          <nav aria-label="Breadcrumb" className="mk-crumb">
            <ol>
              <li>
                <a href="/" className="tap-target">Home</a>
              </li>
              <li aria-hidden="true">›</li>
              <li aria-current="page">Modular kitchens</li>
            </ol>
          </nav>
          <div className="mk-hero-top">
            <h1>
              Modular kitchens built around <span className="accent-on-light">how you cook</span>
            </h1>
            <div>
              <p>
                Heavy vessels, daily tempering, a wet grinder that needs a home. We plan the kitchen around all of it,
                then build it in our own workshop in Kundrathur, Chennai.
              </p>
              <div className="mk-ctas">
                <button type="button" onClick={() => onEnquireStyle('Modular Kitchen', '')} className="btn-pink btn-lg">
                  <span>Get a kitchen estimate</span>
                  <ArrowRight size={16} weight="bold" className="btn-arrow" aria-hidden="true" />
                </button>
                <a href={WHATSAPP_KITCHEN} target="_blank" rel="noopener noreferrer" className="btn-ink btn-lg">
                  <WhatsappLogo size={19} weight="fill" className="text-[var(--live)]" aria-hidden="true" />
                  <span>WhatsApp us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="mk-hero-photo">
          <img
            {...responsiveImg(KITCHEN_HERO.src, '100vw')}
            alt={KITCHEN_HERO.alt}
            width={1376}
            height={768}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="mk-facts">
          <ul className="container-main">
            <li><b>10-year</b> warranty on workmanship and woodwork</li>
            <li><b>Our own</b> workshop, open for you to visit</li>
            <li><b>{CONTACT_INFO.googleRating} ★</b> rated by our clients on Google</li>
          </ul>
        </div>
      </section>

      <section className="mk-band" id="layouts">
        <div className="container-main">
          <div className="mk-head" data-reveal>
            <h2 className="section-h2">Which layout fits your kitchen?</h2>
            <p>
              Your walls, window and door usually decide it. The dashed line is the walk between fridge, sink and hob:
              the shorter it is, the easier the kitchen is to work in.
            </p>
          </div>
          <LayoutPicker onEnquireStyle={onEnquireStyle} />
        </div>
      </section>

      <section className="mk-band mk-dark">
        <div className="container-main">
          <div className="mk-head" data-reveal>
            <h2 className="section-h2">
              A place for everything, <span className="hero-accent">floor to ceiling</span>
            </h2>
          </div>
          <div className="mk-layers">
            <Elevation />
            <ul>
              {KITCHEN_LAYERS.map((l) => (
                <li key={l.title}>
                  <h3>{l.title}</h3>
                  <p>{l.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mk-band">
        <div className="container-main">
          <div className="mk-head" data-reveal>
            <h2 className="section-h2">Materials and finishes</h2>
            <p>
              Cabinets are waterproof plywood, chosen for Chennai's humidity. What you see and touch is up to you, and
              you can compare the samples at our workshop.
            </p>
          </div>
          <div className="mk-surfaces">
            {SURFACES.map((s) => (
              <figure key={s.name}>
                <div>
                  <img
                    {...responsiveImg(s.src, '1376px')}
                    alt={s.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: s.focus, transformOrigin: s.focus, transform: `scale(${s.zoom})` }}
                  />
                </div>
                <figcaption>
                  <b>{s.name}</b>
                  {s.where}
                </figcaption>
              </figure>
            ))}
          </div>
          <h3 className="mk-sub">Choosing a shutter finish</h3>
          <div className="mk-table" role="table" aria-label="Shutter finishes compared">
            <div role="row" className="mk-table-head">
              <span role="columnheader">Finish</span>
              <span role="columnheader">Look</span>
              <span role="columnheader">Living with it</span>
              <span role="columnheader">Cost</span>
            </div>
            {FINISHES.map((f) => (
              <div role="row" key={f.name}>
                <b role="cell">{f.name}</b>
                <span role="cell">{f.look}</span>
                <span role="cell">{f.living}</span>
                <span role="cell" className="mk-cost">{f.cost}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mk-band mk-mist">
        <div className="container-main">
          <div className="mk-head" data-reveal>
            <h2 className="section-h2">See one you like?</h2>
            <p>Tap a kitchen and we will use it as the starting point for yours.</p>
          </div>
          <div className="mk-gallery">
            {KITCHEN_GALLERY.map((k) => (
              <button key={k.title} type="button" onClick={() => onEnquireStyle('Modular Kitchen', k.title)}>
                <span className="mk-shot">
                  <img
                    {...responsiveImg(k.src, '(max-width: 760px) 100vw, 680px')}
                    alt={k.alt}
                    width={1376}
                    height={768}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="mk-shot-cap">
                  <b>{k.title}</b>
                  <span>
                    I want something like this <ArrowRight size={14} weight="bold" className="btn-arrow" aria-hidden="true" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mk-band">
        <div className="container-main mk-price">
          <div data-reveal>
            <h2 className="section-h2">What decides the price</h2>
            <p>
              Two kitchens of the same size can cost very different amounts. These four choices make most of the
              difference, so they are what we go through with you first.
            </p>
            <button type="button" onClick={() => onEnquireStyle('Modular Kitchen', '')} className="btn-pink btn-lg">
              <span>Get a kitchen estimate</span>
              <ArrowRight size={16} weight="bold" className="btn-arrow" aria-hidden="true" />
            </button>
          </div>
          <dl>
            {COST_DRIVERS.map((c) => (
              <div key={c.title}>
                <dt>{c.title}</dt>
                <dd>{c.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mk-band mk-terra">
        <div className="container-main">
          <h2 className="section-h2" data-reveal>From empty room to first meal</h2>
          <ol className="mk-steps">
            {KITCHEN_STEPS.map((s, i) => (
              <li key={s.title}>
                <span aria-hidden="true">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {REVIEW && (
        <section className="mk-quote">
          <figure className="container-narrow" data-reveal>
            <blockquote>
              “The design, finishing, material quality, and execution were all very good.”
            </blockquote>
            <figcaption>
              <b>{REVIEW.name}</b> · {REVIEW.role} · {REVIEW.source}
            </figcaption>
          </figure>
        </section>
      )}

      <section className="mk-band">
        <div className="container-narrow">
          <h2 className="section-h2 text-center">Kitchen questions</h2>
          <div className="mt-10 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {KITCHEN_FAQS.map((faq, i) => (
              <details key={faq.question} className="faq-item group" open={i === 0}>
                <summary className="flex items-center justify-between gap-4 py-[22px] text-[17px] leading-[1.45] font-semibold text-[var(--ink)]">
                  <span>{faq.question}</span>
                  <span
                    className="faq-disc flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[var(--mist)] text-[var(--ink)]"
                    aria-hidden="true"
                  >
                    <Plus size={16} weight="bold" />
                  </span>
                </summary>
                <div className="faq-answer max-w-[68ch] pb-[24px] pr-10 text-[16px] leading-[1.72] text-[var(--graphite)] max-[680px]:pr-0">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mk-close">
        <div className="container-main">
          <h2 className="section-h2">Send us a photo of your kitchen</h2>
          <p>Even an empty room or a floor plan is enough. WhatsApp it to <span className="whitespace-nowrap">{CONTACT_INFO.phoneDisplay}</span> and we will talk it through.</p>
          <div className="mk-ctas">
            <a href={WHATSAPP_KITCHEN} target="_blank" rel="noopener noreferrer" className="btn-pink btn-lg">
              <WhatsappLogo size={19} weight="fill" aria-hidden="true" />
              <span>WhatsApp a photo</span>
            </a>
            <a href={CONTACT_INFO.phoneHref} className="btn-ghost btn-lg">
              <PhoneCall size={18} weight="fill" aria-hidden="true" />
              <span>Call us</span>
            </a>
            <button type="button" onClick={onOpenEnquiry} className="btn-ghost btn-lg">
              Book a consultation
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
