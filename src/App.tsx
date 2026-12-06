import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChatCircleText,
  Clock,
  MapPin,
  PhoneCall,
  Plus,
  Star,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { BookingModal } from './components/BookingModal';
import { BrandMark } from './components/BrandMark';
import CountUp from './components/CountUp';
import { Hero } from './components/Hero';
import { MdSection } from './components/MdSection';
import { Navbar } from './components/Navbar';
import { ServicesFloorPlan } from './components/ServicesFloorPlan';
import { WorkShowcase } from './components/WorkShowcase';
import {
  CHENNAI_BENCHMARKS,
  CONTACT_INFO,
  FAQS,
  STATS_BAND,
  TESTIMONIALS,
  type Testimonial,
} from './data/content';
import { useScrollReveal } from './lib/useScrollReveal';

// What happens after someone gets in touch (facts from the FAQ answers)
const NEXT_STEPS = [
  { title: 'Get in touch', text: 'Call, WhatsApp or send a quick enquiry.' },
  { title: 'Free site visit', text: 'We measure and talk through your ideas and budget.' },
  { title: 'Clear estimate', text: 'A room-wise estimate, with no obligation.' },
];

/** Review card: quotes are clamped to six lines so cards stay even; the full text is one tap away. */
function ReviewCard({ review: t }: { review: Testimonial }) {
  const [open, setOpen] = useState(false);
  const [clamped, setClamped] = useState(false);
  const quoteRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const el = quoteRef.current;
    if (!el) return;
    const measure = () => {
      if (!open) setClamped(el.scrollHeight > el.clientHeight + 1);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [open]);

  return (
    <article
      className={`flex flex-col justify-between rounded-[16px] border bg-[var(--ink-2)] p-[28px] text-[var(--white)] max-[680px]:p-[22px] ${
        t.featured ? 'border-[var(--accent-border)]' : 'border-[var(--line-dark)]'
      }`}
    >
      <div>
        <div className="flex items-center gap-1 text-[var(--pink)]" aria-label="5 out of 5 stars">
          {[0, 1, 2, 3, 4].map((starIdx) => (
            <Star key={starIdx} size={17} weight="fill" aria-hidden="true" />
          ))}
        </div>

        <p
          ref={quoteRef}
          data-open={open ? '1' : '0'}
          className="review-quote mt-5 text-[16px] leading-[1.72] tracking-[0.005em] text-[var(--white)]/85"
        >
          &ldquo;{t.quote}&rdquo;
        </p>
        {(clamped || open) && (
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="tap-target mt-3 cursor-pointer text-[14px] font-semibold text-[var(--tint)] underline decoration-[var(--pink)] decoration-2 underline-offset-4"
          >
            {open ? 'Show less' : 'Read full review'}
          </button>
        )}
      </div>

      <div className="mt-6 border-t border-[var(--line-dark)] pt-4">
        <p className="font-display text-[22px] leading-[1.2] font-semibold tracking-[-0.01em] text-[var(--white)]">
          {t.name}
        </p>
        <p className="mt-1 text-[14px] text-[var(--white)]/70">{t.role}</p>
        <p className="mt-1.5 text-[14px] font-medium text-[var(--tint)]">{t.source}</p>
      </div>
    </article>
  );
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [enquiryScope, setEnquiryScope] = useState('');
  const [enquiryNote, setEnquiryNote] = useState('');

  useScrollReveal();

  // GSAP scroll motion loads after first paint and after the serif font is ready
  // (SplitText must measure lines in the final font).
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    document.fonts.ready
      .then(() => import('./lib/siteMotion'))
      .then(({ initSiteMotion }) => {
        if (!cancelled) cleanup = initSiteMotion();
      });
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  const openEnquiry = () => {
    setEnquiryScope('');
    setEnquiryNote('');
    setModalOpen(true);
  };

  const handleEnquireStyle = (scope: string, projectTitle: string) => {
    setEnquiryScope(scope);
    setEnquiryNote(
      projectTitle ? `Interested in a similar style to: ${projectTitle}` : '',
    );
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen w-full bg-[var(--white)] text-[var(--ink)]">
      <Navbar onOpenEnquiry={openEnquiry} />

      <main>
        {/* BAND 1: DARK HERO WITH COMPLETED HOME BACKDROP + WARM INK MARQUEE */}
        <Hero onOpenEnquiry={openEnquiry} />

        {/* BAND 2: WARM PAPER 4-UP STATS STRIP */}
        <section className="w-full border-b border-[var(--line)] bg-[var(--white)]">
          <div className="container-main">
            <div className="stats-grid" data-reveal-group>
              {STATS_BAND.map((stat, i) => (
                <div
                  key={stat.caption}
                  className="stats-cell px-6 py-10 text-center max-[680px]:px-4 max-[680px]:py-7"
                >
                  <p
                    className={`stats-num ${
                      stat.accent ? 'text-[var(--pink-aa)]' : 'text-[var(--ink)]'
                    }`}
                  >
                    {stat.count ? (
                      <CountUp {...stat.count} delay={i * 80} />
                    ) : (
                      stat.value
                    )}
                  </p>
                  <p className="mx-auto mt-2 max-w-[220px] text-[15px] leading-[1.5] text-[var(--muted)]">
                    {stat.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BAND 3: STONE FILTERABLE BENTO WORK SHOWCASE + LIGHTBOX */}
        <WorkShowcase onEnquireStyle={handleEnquireStyle} />

        {/* BAND 4: WARM PAPER SIGNATURE ROOMS 4-UP GRID */}
        <section id="services" className="band-section band-joined w-full bg-[var(--white)] text-[var(--ink)]">
          <div className="container-main">
            <div className="mx-auto max-w-[740px] text-center" data-reveal-group>
              <h2 data-split className="section-h2 text-[var(--ink)]">
                Every space
                <br />
                <em>made with care</em>
              </h2>
              <p className="mx-auto max-w-[600px] text-[17px] leading-[1.68] text-[var(--graphite)] max-[680px]:text-[16px]">
                Whether you need a complete 2BHK, 3BHK, or independent house interior, a brand-new
                kitchen and wardrobes, or neat interiors for your commercial space, we build it with care.
              </p>
            </div>

            <ServicesFloorPlan onEnquire={handleEnquireStyle} />
          </div>
        </section>

        {/* BAND 5: STONE CHENNAI HOMES COMPLETED */}
        <section className="band-section w-full bg-[var(--mist)] text-[var(--ink)]">
          <div className="container-main">
            <div className="mx-auto max-w-[740px] text-center" data-reveal-group>
              <h2 data-split className="section-h2 text-[var(--ink)]">
                Spaces we have <em>finished</em>
              </h2>
              <p className="mx-auto max-w-[600px] text-[17px] leading-[1.68] text-[var(--graphite)] max-[680px]:text-[16px]">
                From residential spaces like houses and apartments to commercial spaces, our work speaks for
                itself.
              </p>
            </div>

            <div className="grid-3 card-rail mt-12" data-reveal-group>
              {CHENNAI_BENCHMARKS.map((project) => {
                const isFeatured = Boolean(project.featured);
                return (
                  <article
                    key={project.title}
                    className={`flex flex-col justify-between rounded-[16px] border bg-[var(--white)] p-[28px] text-[var(--ink)] ${
                      isFeatured ? 'border-[var(--pink)]' : 'border-[var(--line)]'
                    }`}
                  >
                    <div>
                      <h3 className="font-display text-[clamp(22px,2.1vw,26px)] leading-[1.15] font-semibold tracking-[-0.01em] text-[var(--ink)] min-[1001px]:min-h-[2.3em]">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-[14px] font-medium text-[var(--muted)]">
                        {project.meta}
                      </p>

                      <p className="mt-4 text-[16px] leading-[1.65] text-[var(--graphite)]">
                        {project.summary}
                      </p>
                    </div>

                    <div
                      className={`mt-6 rounded-[10px] px-4 py-3 text-[14px] font-semibold ${
                        isFeatured
                          ? 'bg-[var(--tint)] text-[var(--pink-aa)]'
                          : 'border border-[var(--line)] bg-[var(--mist)] text-[var(--ink)]'
                      }`}
                    >
                      {project.result}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* BAND 6: WARM INK VERIFIED GOOGLE REVIEWS */}
        <section id="reviews" className="band-section w-full bg-[var(--ink)] text-[var(--white)]">
          <div className="container-main">
            <div className="mx-auto max-w-[740px] text-center" data-reveal-group>
              <h2 data-split className="section-h2 text-[var(--white)]">
                What our <em>clients say</em>
              </h2>
              <p className="mx-auto max-w-[600px] text-[17px] leading-[1.68] text-[var(--white)]/75 max-[680px]:text-[16px]">
                Feedback from residential and commercial owners who trusted MN Interiors with their spaces.
              </p>
            </div>

            <div
              className="grid-3 card-rail mt-12"
              data-reveal-group
              role="region"
              aria-label="Client reviews"
              tabIndex={0}
            >
              {TESTIMONIALS.map((t) => (
                <ReviewCard key={t.name} review={t} />
              ))}
            </div>
          </div>
        </section>

        {/* MEET OUR MD: EDITORIAL PORTRAIT + MESSAGE */}
        <MdSection />

        {/* BAND 7: WARM PAPER FAQ ACCORDION (NATIVE <details>, NARROW 900PX) */}
        <section id="faq" className="band-section w-full bg-[var(--white)] text-[var(--ink)]">
          <div className="container-narrow">
            <div className="text-center" data-reveal-group>
              <h2 data-split className="section-h2 text-[var(--ink)]">
                Frequently asked
                <br />
                <em>questions</em>
              </h2>
            </div>

            <div
              className="mt-12 divide-y divide-[var(--line)] border-y border-[var(--line)]"
              data-reveal
            >
              {FAQS.map((faq, idx) => (
                <details key={faq.question} className="faq-item group" open={idx === 0}>
                  <summary className="flex items-center justify-between gap-4 py-[22px] text-[17px] leading-[1.45] font-semibold text-[var(--ink)]">
                    <span>{faq.question}</span>
                    <span
                      className="faq-disc flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[var(--mist)] text-[var(--ink)]"
                      aria-hidden="true"
                    >
                      <Plus size={16} weight="bold" />
                    </span>
                  </summary>
                  <div className="faq-answer pb-[24px] pr-10 text-[16px] leading-[1.72] text-[var(--graphite)] max-[680px]:pr-0">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* BAND 8: WARM STONE FINAL CTA BAND */}
        <section className="band-final w-full border-t border-[var(--line)] bg-[var(--mist)] text-[var(--ink)]">
          <div className="container-narrow text-center" data-reveal-group>
            <h2 data-split className="section-h2-xl text-[var(--ink)]">
              Talk to us about
              <br />
              <em>your requirement</em>
            </h2>
            <p className="mx-auto max-w-[600px] text-[17px] leading-[1.68] text-[var(--graphite)] max-[680px]:text-[16px]">
              Send us a quick enquiry for a free site visit, or call and
              WhatsApp us directly on{' '}
              <a
                href={CONTACT_INFO.phoneHref}
                className="tap-target font-semibold text-[var(--ink)] underline decoration-[var(--pink)] decoration-2 underline-offset-4 tabular-nums transition-colors hover:text-[var(--pink-aa)]"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
              .
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 max-[680px]:flex-col max-[680px]:items-stretch">
              <button
                type="button"
                onClick={openEnquiry}
                className="btn-pink btn-lg max-[680px]:w-full"
              >
                <ChatCircleText size={18} weight="fill" aria-hidden="true" />
                <span>Get a free quote</span>
                <ArrowRight size={16} weight="bold" className="btn-arrow" aria-hidden="true" />
              </button>
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ink btn-lg max-[680px]:w-full"
              >
                <WhatsappLogo
                  size={20}
                  weight="fill"
                  className="text-[var(--live)]"
                  aria-hidden="true"
                />
                <span>WhatsApp {CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>

            <p className="mt-6 text-[15px] text-[var(--muted)]">{CONTACT_INFO.hours}</p>

            <ol className="mx-auto mt-12 grid max-w-[760px] grid-cols-3 gap-6 border-t border-[var(--line)] pt-8 text-left max-[680px]:mt-9 max-[680px]:gap-3 max-[680px]:pt-6 max-[680px]:text-center">
              {NEXT_STEPS.map((step, i) => (
                <li key={step.title} className="flex items-start gap-3 max-[680px]:flex-col max-[680px]:items-center max-[680px]:gap-1.5">
                  <span className="font-display text-[26px] leading-none text-[var(--pink-aa)] italic">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <span className="block text-[15px] font-semibold text-[var(--ink)] max-[680px]:text-[14px] max-[680px]:leading-[1.3]">{step.title}</span>
                    <span className="mt-1 block text-[14px] leading-[1.5] text-[var(--graphite)] max-[680px]:hidden">
                      {step.text}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      {/* BAND 9: WARM INK FOOTER WITH FULL REAL ADDRESS, PHONE, WHATSAPP & DIRECTIONS */}
      <footer className="w-full border-t border-[var(--line-dark)] bg-[var(--ink)] py-14 text-[var(--white)]">
        <div className="container-main">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-16 gap-y-8 border-b border-[var(--line-dark)] pb-10 max-[760px]:grid-cols-1">
            <div className="max-w-[490px]">
              <a
                href="#top"
                className="inline-flex items-center gap-3 text-[var(--white)]"
                aria-label="MN Interiors, back to top"
              >
                <BrandMark tone="dark" className="h-[52px] w-auto" />
                <span className="font-display pt-[4px] text-[19px] leading-none font-semibold tracking-[0.2em] uppercase">
                  Interiors
                </span>
              </a>

              <div className="mt-4 space-y-2.5 text-[15px] leading-[1.6] text-[var(--white)]/80">
                <p className="flex items-start gap-2.5">
                  <MapPin
                    size={17}
                    weight="fill"
                    className="mt-1 shrink-0 text-[var(--pink)]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[var(--white)]">
                      Office and workshop:
                    </strong>{' '}
                    {CONTACT_INFO.addressLine1},{' '}
                    <span className="whitespace-nowrap">{CONTACT_INFO.addressLine2}</span>
                  </span>
                </p>

                <p className="flex items-center gap-2.5">
                  <PhoneCall
                    size={17}
                    weight="fill"
                    className="shrink-0 text-[var(--pink)]"
                    aria-hidden="true"
                  />
                  <span>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="tap-target font-semibold text-[var(--white)] tabular-nums hover:text-[var(--tint)]"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </span>
                </p>

                <p className="flex items-center gap-2.5">
                  <Clock
                    size={17}
                    weight="fill"
                    className="shrink-0 text-[var(--pink)]"
                    aria-hidden="true"
                  />
                  <span>
                    {CONTACT_INFO.hours} · 4.9 ★ Google rated
                  </span>
                </p>
              </div>
            </div>

            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-12 max-[760px]:gap-x-8">
              <a
                href="#our-work"
                className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-[var(--white)]/80 transition-colors duration-150 hover:text-[var(--white)]"
              >
                Our work
              </a>
              <a
                href="#services"
                className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-[var(--white)]/80 transition-colors duration-150 hover:text-[var(--white)]"
              >
                Services
              </a>
              <a
                href="#reviews"
                className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-[var(--white)]/80 transition-colors duration-150 hover:text-[var(--white)]"
              >
                Reviews
              </a>
              <a
                href="#faq"
                className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-[var(--white)]/80 transition-colors duration-150 hover:text-[var(--white)]"
              >
                FAQ
              </a>
              <a
                href={CONTACT_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-[var(--white)]/80 transition-colors duration-150 hover:text-[var(--white)]"
              >
                Google Maps
              </a>
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-[var(--white)]/80 transition-colors duration-150 hover:text-[var(--white)]"
              >
                WhatsApp
              </a>
              <button
                type="button"
                onClick={openEnquiry}
                className="inline-flex min-h-[44px] cursor-pointer items-center text-left text-[15px] font-medium text-[var(--white)]/80 transition-colors duration-150 hover:text-[var(--white)]"
              >
                Free enquiry
              </button>
            </nav>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 text-[14px] text-[var(--white)]/70">
            <p>© 2026 MN Interiors. Over 20 years of craftsmanship.</p>
            <p>
              {CONTACT_INFO.website} · 10-year warranty ·{' '}
              <span className="text-[var(--white)]/85">
                Made by <span className="font-semibold text-[var(--white)]">linkkmedia</span>
              </span>
            </p>
          </div>
        </div>
      </footer>

      {/* INTERACTIVE FREE ENQUIRY MODAL */}
      <BookingModal
        isOpen={modalOpen}
        initialScope={enquiryScope}
        initialNote={enquiryNote}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
