import {
  ArrowRight,
  ChatCircleText,
  Clock,
  MapPin,
  NavigationArrow,
  PhoneCall,
  Plus,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { BUSINESS_ADDRESS, CONTACT_INFO, FAQS, NEXT_STEPS } from '../data/content';

interface ContactPageProps {
  onOpenEnquiry: () => void;
}

// The FAQ answers a visitor to this page is most likely to want.
const CONTACT_FAQS = FAQS.filter((f) =>
  /located|visit your workshop/i.test(f.question),
);

const MAP_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(
  `MN Interiors, ${BUSINESS_ADDRESS.street}, ${BUSINESS_ADDRESS.locality}, Chennai ${BUSINESS_ADDRESS.postalCode}`,
)}&output=embed`;

/** /contact: name, address and phone (matching the Google Business Profile), map, hours and every way to get in touch. */
export function ContactPage({ onOpenEnquiry }: ContactPageProps) {
  const methods = [
    {
      icon: PhoneCall,
      label: 'Call us',
      value: CONTACT_INFO.phoneDisplay,
      note: 'Talk to us directly about your space',
      href: CONTACT_INFO.phoneHref,
      external: false,
    },
    {
      icon: WhatsappLogo,
      label: 'WhatsApp',
      value: CONTACT_INFO.phoneDisplay,
      note: 'Send photos or a floor plan of your space',
      href: CONTACT_INFO.whatsappHref,
      external: true,
    },
  ];

  return (
    <main>
      {/* Title band */}
      <section className="w-full border-b border-[var(--line)] bg-[var(--mist)] pt-[clamp(40px,6vw,72px)] pb-[clamp(36px,5vw,56px)] text-[var(--ink)]">
        <div className="container-main">
          <nav aria-label="Breadcrumb" className="text-[14px] text-[var(--muted)]">
            <ol className="flex items-center gap-2">
              <li>
                <a href="/" className="tap-target underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--ink)]">
                  Home
                </a>
              </li>
              <li aria-hidden="true">›</li>
              <li aria-current="page" className="text-[var(--ink)]">Contact</li>
            </ol>
          </nav>
          <h1 className="section-h2-xl max-w-[22ch] text-[var(--ink)]">
            Contact MN Interiors, Kundrathur
          </h1>
          <p className="max-w-[620px] text-[17px] leading-[1.68] text-[var(--graphite)] max-[680px]:text-[16px]">
            Book a consultation call to talk through your space, ideas and budget, or come and see our
            office and workshop on Sriperumbudur Main Road, Kundrathur. We take up residential and commercial projects across Chennai.
          </p>
        </div>
      </section>

      {/* Ways to reach us + map */}
      <section className="band-section w-full bg-[var(--white)] text-[var(--ink)]">
        <div className="container-main grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-10 max-[900px]:grid-cols-1">
          <div className="flex flex-col gap-4">
            {methods.map((m) => (
              <a
                key={m.label}
                href={m.href}
                {...(m.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex items-center gap-4 rounded-[16px] border border-[var(--line)] bg-[var(--white)] p-5 transition-colors duration-150 hover:border-[var(--ink)]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--mist)] text-[var(--pink-aa)]">
                  <m.icon size={22} weight="fill" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-medium text-[var(--muted)]">{m.label}</span>
                  <span className="block text-[20px] font-semibold tabular-nums text-[var(--ink)]">{m.value}</span>
                  <span className="block text-[14px] text-[var(--graphite)]">{m.note}</span>
                </span>
                <ArrowRight size={18} weight="bold" className="btn-arrow shrink-0 text-[var(--ink)]" aria-hidden="true" />
              </a>
            ))}

            <div className="rounded-[16px] border border-[var(--line)] p-5">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--mist)] text-[var(--pink-aa)]">
                  <MapPin size={22} weight="fill" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-[var(--muted)]">Office and workshop</p>
                  <address className="mt-0.5 text-[17px] leading-[1.55] font-semibold not-italic text-[var(--ink)]">
                    {CONTACT_INFO.companyName}
                    <br />
                    {CONTACT_INFO.addressLine1},
                    <br />
                    {CONTACT_INFO.addressLine2}
                  </address>
                  <a
                    href={CONTACT_INFO.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tap-target mt-3 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--ink)] underline decoration-[var(--pink)] decoration-2 underline-offset-4 hover:text-[var(--pink-aa)]"
                  >
                    <NavigationArrow size={16} weight="fill" aria-hidden="true" />
                    Get directions on Google Maps
                  </a>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-4 border-t border-[var(--line)] pt-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--mist)] text-[var(--pink-aa)]">
                  <Clock size={22} weight="fill" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[14px] font-medium text-[var(--muted)]">Hours</p>
                  <p className="text-[17px] font-semibold text-[var(--ink)]">{CONTACT_INFO.hours}</p>
                </div>
              </div>
            </div>

            <button type="button" onClick={onOpenEnquiry} className="btn-pink btn-lg mt-2 self-start max-[680px]:w-full">
              <ChatCircleText size={18} weight="fill" aria-hidden="true" />
              <span>Book a consultation</span>
              <ArrowRight size={16} weight="bold" className="btn-arrow" aria-hidden="true" />
            </button>
          </div>

          <div className="min-h-[420px] overflow-hidden rounded-[16px] border border-[var(--line)] bg-[var(--mist)] max-[900px]:min-h-[320px]">
            <iframe
              title="Map showing the MN Interiors office and workshop in Kundrathur, Chennai"
              src={MAP_EMBED_SRC}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-full min-h-[inherit] w-full border-0"
            />
          </div>
        </div>
      </section>

      {/* What happens next */}
      <section className="band-section w-full border-t border-[var(--line)] bg-[var(--mist)] text-[var(--ink)]">
        <div className="container-narrow">
          <h2 className="section-h2 text-center text-[var(--ink)]">
            What happens <em>after you call</em>
          </h2>
          <ol className="mt-10 grid grid-cols-3 gap-6 max-[680px]:grid-cols-1">
            {NEXT_STEPS.map((step, i) => (
              <li key={step.title} className="rounded-[16px] bg-[var(--white)] p-6">
                <span className="font-display text-[30px] leading-none text-[var(--pink-aa)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="mt-3 block text-[17px] font-semibold text-[var(--ink)]">{step.title}</span>
                <span className="mt-1 block text-[15px] leading-[1.55] text-[var(--graphite)]">{step.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Questions about visiting and quotes */}
      <section className="band-section w-full bg-[var(--white)] text-[var(--ink)]">
        <div className="container-narrow">
          <h2 className="section-h2 text-center text-[var(--ink)]">Before you visit</h2>
          <div className="mt-10 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {CONTACT_FAQS.map((faq) => (
              <details key={faq.question} className="faq-item group">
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
          <p className="mt-8 text-center text-[16px] text-[var(--graphite)]">
            Want to see our work first?{' '}
            <a href="/#our-work" className="tap-target font-semibold text-[var(--ink)] underline decoration-[var(--pink)] decoration-2 underline-offset-4 hover:text-[var(--pink-aa)]">
              Browse finished projects
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
