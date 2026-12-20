import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  MapPin,
  NavigationArrow,
  PhoneCall,
  Plus,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { BUSINESS_ADDRESS, CONTACT_INFO, FAQS, HOMES_DONE, MD_PROFILE } from '../data/content';
import { responsiveImg } from '../lib/img';

interface ContactPageProps {
  onOpenEnquiry: () => void;
}

const HERO_IMAGE = '/src/assets/images/real_chennai_kitchen_1795857019817.jpg';

// The FAQ answers a visitor to this page is most likely to want.
const CONTACT_FAQS = FAQS.filter((f) => /located|visit your workshop|consultation call/i.test(f.question));

const FULL_ADDRESS = `${CONTACT_INFO.companyName}, ${CONTACT_INFO.addressLine1}, ${CONTACT_INFO.addressLine2}`;

const MAP_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(
  `MN Interiors, ${BUSINESS_ADDRESS.street}, ${BUSINESS_ADDRESS.locality}, Chennai ${BUSINESS_ADDRESS.postalCode}`,
)}&output=embed`;

/** What happens after someone gets in touch (facts from the FAQ answers). */
const STEPS = [
  { title: 'You call or WhatsApp', text: 'Tell us which rooms you want done. Send photos or a floor plan on WhatsApp if you have them.' },
  { title: 'Consultation call', text: 'We talk through your space, your ideas and your budget, and explain how we would build it.' },
  { title: 'Measurements', text: 'If you want to go ahead, we come and take measurements of the space.' },
  { title: 'Room-wise estimate', text: 'A clear estimate for each room, with no obligation. Then you decide.' },
];

/** Small pill that copies text and confirms for a moment. */
function CopyButton({ text, label, tone }: { text: string; label: string; tone: 'light' | 'dark' }) {
  const [done, setDone] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard blocked: the text is still on screen to select by hand.
    }
    setDone(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(false), 1600);
  };

  return (
    <button type="button" onClick={copy} className={`ct-copy ct-copy-${tone}`} aria-live="polite">
      {done ? <Check size={14} weight="bold" aria-hidden="true" /> : <Copy size={14} weight="bold" aria-hidden="true" />}
      <span>{done ? 'Copied' : label}</span>
    </button>
  );
}

/** Hand-drawn locator for the workshop. Schematic only, so it says "not to scale". */
function SketchMap() {
  return (
    <svg className="ct-sketch-svg" viewBox="0 0 600 500" aria-hidden="true">
      <defs>
        <pattern id="ct-grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30" fill="none" stroke="rgba(250,250,248,.07)" />
        </pattern>
      </defs>
      <rect width="600" height="500" fill="url(#ct-grid)" />
      <path d="M-20 330 C 160 300, 300 300, 620 250" fill="none" stroke="rgba(250,250,248,.9)" strokeWidth="14" strokeLinecap="round" />
      <path d="M-20 330 C 160 300, 300 300, 620 250" fill="none" stroke="#934126" strokeWidth="2" strokeDasharray="6 8" />
      <path d="M330 296 L 350 120" fill="none" stroke="rgba(250,250,248,.6)" strokeWidth="6" strokeLinecap="round" />
      <path d="M190 306 L 170 470" fill="none" stroke="rgba(250,250,248,.35)" strokeWidth="5" strokeLinecap="round" />
      <path d="M470 270 L 500 470" fill="none" stroke="rgba(250,250,248,.35)" strokeWidth="5" strokeLinecap="round" />
      <text x="40" y="360" fill="rgba(250,250,248,.85)" fontFamily="Manrope Variable, sans-serif" fontSize="14" fontWeight="700" letterSpacing="1.5">
        SRIPERUMBUDUR MAIN ROAD
      </text>
      <g className="ct-pin">
        <path d="M344 84c-16 0-28 12-28 28 0 20 28 46 28 46s28-26 28-46c0-16-12-28-28-28z" fill="#16181D" />
        <circle cx="344" cy="112" r="9" fill="#FAFAF8" />
      </g>
      <rect x="380" y="70" width="196" height="58" rx="10" fill="#FAFAF8" />
      <text x="394" y="96" fontFamily="Cormorant Garamond, serif" fontSize="22" fontWeight="600" fill="#16181D">
        MN Interiors
      </text>
      <text x="394" y="116" fontFamily="Manrope Variable, sans-serif" fontSize="12" fill="#5F6268">
        No. 16, Ganapathy Nagar 1st St
      </text>
    </svg>
  );
}

/** /contact: name, address and phone (matching the Google Business Profile), map, hours and every way to get in touch. */
export function ContactPage({ onOpenEnquiry }: ContactPageProps) {
  const [liveMap, setLiveMap] = useState(false);

  return (
    <main className="ct">
      {/* Hero */}
      <section className="ct-hero">
        <div className="container-main ct-hero-grid">
          <div>
            <nav aria-label="Breadcrumb" className="ct-crumb">
              <ol>
                <li>
                  <a href="/" className="tap-target">Home</a>
                </li>
                <li aria-hidden="true">›</li>
                <li aria-current="page">Contact</li>
              </ol>
            </nav>
            <p className="ct-eyebrow ct-eyebrow-dark">Contact · Kundrathur, Chennai</p>
            <h1 className="ct-h1">
              Talk to the people <span className="ct-accent">who build it</span>
            </h1>
            <p className="ct-lead">
              Call or WhatsApp us, or come to our office and workshop on Sriperumbudur Main Road. Twenty years of
              kitchens, wardrobes and pooja rooms, built by our own team, for homes and shops across Chennai.
            </p>
            <div className="ct-ctas">
              <a href={CONTACT_INFO.phoneHref} className="btn-pink btn-lg">
                <PhoneCall size={18} weight="fill" aria-hidden="true" />
                <span>Call {CONTACT_INFO.phoneDisplay}</span>
              </a>
              <a href={CONTACT_INFO.whatsappHref} target="_blank" rel="noopener noreferrer" className="ct-btn-ghost btn-lg">
                <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
                <span>WhatsApp us</span>
              </a>
            </div>
          </div>

          <figure className="ct-photo">
            <img
              {...responsiveImg(HERO_IMAGE, '(max-width: 900px) 100vw, 480px')}
              alt="A modular kitchen with wood-finish drawers and soft under-cabinet lighting, finished by MN Interiors in Chennai"
              width={1376}
              height={768}
              fetchPriority="high"
              decoding="async"
            />
            <span className="ct-photo-cap">A kitchen we finished in Chennai</span>
            <div className="ct-badge">
              <div>
                <b>{CONTACT_INFO.googleRating} ★</b>
                <span>Google rating</span>
              </div>
              <div>
                <b>{HOMES_DONE}+</b>
                <span>Projects done</span>
              </div>
              <div>
                <b>10 yrs</b>
                <span>Warranty</span>
              </div>
            </div>
          </figure>
        </div>
      </section>

      {/* Ways to reach us */}
      <section className="ct-ways" aria-label="Ways to reach us">
        <div className="container-main ct-ways-grid">
          <div className="ct-way">
            <span className="ct-way-k">
              <PhoneCall size={16} weight="fill" aria-hidden="true" />
              Call
            </span>
            <a className="ct-way-v" href={CONTACT_INFO.phoneHref}>{CONTACT_INFO.phoneDisplay}</a>
            <p className="ct-way-n">Talk to us directly about your space. Open daily until 9 PM.</p>
            <div className="ct-way-row">
              <CopyButton text={CONTACT_INFO.phoneDisplay} label="Copy number" tone="dark" />
            </div>
          </div>
          <div className="ct-way">
            <span className="ct-way-k">
              <WhatsappLogo size={16} weight="fill" aria-hidden="true" />
              WhatsApp
            </span>
            <a className="ct-way-v" href={CONTACT_INFO.whatsappHref} target="_blank" rel="noopener noreferrer">
              {CONTACT_INFO.phoneDisplay}
            </a>
            <p className="ct-way-n">Best for photos of your rooms or a floor plan. Same number as calls.</p>
            <div className="ct-way-row">
              <a className="ct-pill" href={CONTACT_INFO.whatsappHref} target="_blank" rel="noopener noreferrer">
                <WhatsappLogo size={14} weight="fill" aria-hidden="true" />
                Open chat
              </a>
            </div>
          </div>
          <div className="ct-way">
            <span className="ct-way-k">
              <MapPin size={16} weight="fill" aria-hidden="true" />
              Office and workshop
            </span>
            <span className="ct-way-v ct-way-v-sm">Sriperumbudur Main Road, Kundrathur</span>
            <p className="ct-way-n">
              No. 16, Ganapathy Nagar 1st Street, {CONTACT_INFO.addressLine2}
            </p>
            <div className="ct-way-row">
              <a className="ct-pill" href={CONTACT_INFO.mapsHref} target="_blank" rel="noopener noreferrer">
                <NavigationArrow size={14} weight="fill" aria-hidden="true" />
                Directions
              </a>
              <CopyButton text={FULL_ADDRESS} label="Copy address" tone="dark" />
            </div>
          </div>
        </div>
      </section>

      {/* What happens after you call */}
      <section className="ct-after">
        <div className="container-main ct-after-grid">
          <aside className="ct-md">
            <figure>
              <img
                {...responsiveImg(MD_PROFILE.imageSrc, '(max-width: 900px) 420px, 400px')}
                alt={`${MD_PROFILE.name}, ${MD_PROFILE.role}`}
                width={640}
                height={800}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <q>{MD_PROFILE.message[1]}</q>
                <small>
                  <b>{MD_PROFILE.name}</b> · {MD_PROFILE.role}
                </small>
              </figcaption>
            </figure>
          </aside>
          <div>
            <p className="ct-eyebrow">After you get in touch</p>
            <h2 className="ct-h2">What happens after you call</h2>
            <p className="ct-sub">No sales pitch and no surprise costs. Four steps, and nothing is final until you say so.</p>
            <ol className="ct-steps">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <span className="ct-step-num">{i + 1}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    {i === STEPS.length - 1 && <span className="ct-tag">No obligation · 10-year warranty on the work</span>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Find the workshop */}
      <section className="ct-find">
        <div className="container-main ct-find-grid">
          <div>
            <p className="ct-eyebrow ct-eyebrow-tint">Find the workshop</p>
            <h2 className="ct-h2">Come and touch the finishes</h2>
            <address>
              <b>{CONTACT_INFO.companyName}</b>
              <br />
              {CONTACT_INFO.addressLine1},
              <br />
              {CONTACT_INFO.addressLine2}
            </address>
            <p className="ct-find-hours">
              <Clock size={16} weight="fill" aria-hidden="true" />
              {CONTACT_INFO.hours}
            </p>
            <div className="ct-find-btns">
              <a href={CONTACT_INFO.mapsHref} target="_blank" rel="noopener noreferrer" className="ct-btn-white btn-lg">
                <NavigationArrow size={18} weight="fill" aria-hidden="true" />
                <span>Get directions</span>
              </a>
              <CopyButton text={FULL_ADDRESS} label="Copy address" tone="dark" />
            </div>
          </div>
          <div className="ct-sketch">
            <button type="button" className="ct-sketch-toggle" aria-pressed={liveMap} onClick={() => setLiveMap((v) => !v)}>
              {liveMap ? 'Show sketch' : 'Show live map'}
            </button>
            {liveMap ? (
              <iframe
                title="Map showing the MN Interiors office and workshop in Kundrathur, Chennai"
                src={MAP_EMBED_SRC}
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <>
                <SketchMap />
                <span className="ct-sketch-note">Sketch, not to scale</span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Questions about visiting and the call */}
      <section className="band-section w-full bg-[var(--white)] text-[var(--ink)]">
        <div className="container-narrow">
          <h2 className="section-h2 text-center text-[var(--ink)]">Before you get in touch</h2>
          <div className="mt-10 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {CONTACT_FAQS.map((faq) => (
              <details key={faq.question} className="faq-item group">
                <summary className="flex items-center justify-between gap-4 py-[22px] text-[17px] leading-[1.45] font-semibold text-[var(--ink)]">
                  <span>{faq.question}</span>
                  <span
                    className="faq-disc flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[var(--tint)] text-[var(--ink)]"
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
          <p className="mt-8 text-center text-[16px] text-[var(--graphite)]">
            Want to see our work first?{' '}
            <a href="/#our-work" className="tap-target font-semibold text-[var(--ink)] underline decoration-[var(--pink)] decoration-2 underline-offset-4 hover:text-[var(--pink-aa)]">
              Browse finished projects
            </a>
          </p>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="ct-close">
        <div className="container-main">
          <h2 className="ct-h2"><span className="ct-accent">One call</span> is enough to get started</h2>
          <p>Call or WhatsApp {CONTACT_INFO.phoneDisplay}. We'll take it from there.</p>
          <div className="ct-ctas ct-ctas-center">
            <a href={CONTACT_INFO.phoneHref} className="btn-pink btn-lg">
              <PhoneCall size={18} weight="fill" aria-hidden="true" />
              <span>Call MN Interiors</span>
            </a>
            <button type="button" onClick={onOpenEnquiry} className="ct-btn-ghost btn-lg">
              <span>Book a consultation</span>
              <ArrowRight size={16} weight="bold" className="btn-arrow" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
