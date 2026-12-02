import { useState } from 'react';
import { ArrowRight, ChatCircleText, PhoneCall, WhatsappLogo } from '@phosphor-icons/react';
import { CONTACT_INFO, MARQUEE_ITEMS } from '../data/content';

interface HeroProps {
  onOpenEnquiry: () => void;
}

const HERO_BG_IMAGE = '/src/assets/images/hero_chennai_home_1795844117606.jpg';

export function Hero({ onOpenEnquiry }: HeroProps) {
  const [bgFailed, setBgFailed] = useState(false);

  return (
    <section id="top" className="w-full bg-[var(--ink)] text-[var(--white)]">
      {/* Full-bleed dark editorial hero with completed Tamil Nadu home interior backdrop */}
      <div data-hero className="relative flex min-h-[660px] w-full items-center overflow-hidden bg-[var(--ink)] max-[1000px]:min-h-[580px] max-[680px]:min-h-0">
        {/* Background Interior Photography + Resilient Fallback */}
        {!bgFailed ? (
          <img
            src={HERO_BG_IMAGE}
            alt="Completed contemporary Tamil Nadu home living and dining interior crafted by MN Interiors with custom fluted walnut wall paneling and warm cove lighting"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            data-hero-bg
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none max-[680px]:object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="hero-fallback-bg pointer-events-none absolute inset-0"
          />
        )}

        {/* Measured directional dark scrim: AAA text contrast on left, luminous room reveal on right */}
        <div
          aria-hidden="true"
          className="hero-scrim-side pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="hero-scrim-edge pointer-events-none absolute inset-0"
        />

        {/* Foreground Content */}
        <div data-hero-content className="container-main relative z-10 py-[96px] max-[1000px]:py-[76px] max-[680px]:py-[56px]">
          <div className="max-w-[680px]">
            {/* Quiet editorial eyebrow with Google rating and homes completed */}
            <p className="eyebrow-label hero-enter-fade mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[var(--tint)]">
              <span>4.9 ★ on Google across 71 reviews</span>
              <span aria-hidden="true" className="h-3 w-px bg-[var(--white)]/30" />
              <span>1556+ homes done</span>
            </p>

            {/* Statement entrance: calm Cormorant Garamond serif + italic terracotta line */}
            <h1 className="hero-h1 text-[var(--white)]">
              <span className="hero-line">
                <span className="hero-line-inner" style={{ animationDelay: '0ms' }}>
                  Interior Designers
                </span>
              </span>{' '}
              <span className="hero-line">
                <span className="hero-line-inner" style={{ animationDelay: '85ms' }}>
                  Trusted For 20 Years
                </span>
              </span>{' '}
              <span className="hero-line">
                <em className="hero-line-inner" style={{ animationDelay: '175ms' }}>
                  Across Tamil Nadu
                </em>
              </span>
            </h1>

            <p
              className="hero-enter-rise mt-6 max-w-[560px] text-[17px] leading-[1.68] font-normal text-[var(--white)]/85 max-[680px]:text-[15.5px]"
              style={{ animationDelay: '340ms' }}
            >
              Over 20 years of designing and building custom homes and commercial spaces from our
              own workshop in Tamil Nadu with neat finishing clear pricing and woodwork built to last
            </p>

            {/* Primary & Ghost CTA buttons */}
            <div
              className="hero-enter-rise mt-8 flex flex-wrap items-center gap-3.5 max-[680px]:flex-col max-[680px]:items-stretch"
              style={{ animationDelay: '410ms' }}
            >
              <button
                type="button"
                onClick={onOpenEnquiry}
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
                className="btn-ghost btn-lg bg-[var(--ink-glass)] backdrop-blur-xs max-[680px]:w-full"
              >
                <WhatsappLogo
                  size={19}
                  weight="fill"
                  className="text-[var(--live)]"
                  aria-hidden="true"
                />
                <span>WhatsApp {CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>

            <p
              className="hero-enter-rise mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] leading-[1.55] text-[var(--white)]/80"
              style={{ animationDelay: '470ms' }}
            >
              <span>Free site visit across Tamil Nadu</span>
              <span aria-hidden="true" className="h-3.5 w-px bg-[var(--white)]/25" />
              <span>10 year warranty</span>
              <span aria-hidden="true" className="h-3.5 w-px bg-[var(--white)]/25" />
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-semibold text-[var(--white)] underline decoration-[var(--pink)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--tint)] tabular-nums"
              >
                <PhoneCall
                  size={15}
                  weight="fill"
                  className="text-[var(--pink)]"
                  aria-hidden="true"
                />
                <span>Call {CONTACT_INFO.phoneLocal}</span>
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Subtle Warm-Ink Marquee Ticker with terracotta diamond separators (keeps terracotta restraint) */}
      <div
        className="w-full overflow-hidden border-y border-[var(--line-dark)] bg-[var(--ink-2)] text-[var(--white)]/90"
        aria-label="MN Interiors Highlights"
      >
        <div className="marquee-track">
          {[0, 1].map((dupIndex) => (
            <div key={dupIndex} className="flex shrink-0 items-center" aria-hidden={dupIndex === 1}>
              {MARQUEE_ITEMS.map((phrase, idx) => (
                <div
                  key={`${dupIndex}-${idx}`}
                  className="flex items-center px-[22px] py-[14px] text-[15px] font-medium whitespace-nowrap text-[var(--white)]/90"
                >
                  <span>{phrase}</span>
                  <span
                    className="ml-[22px] text-[11px] text-[var(--pink)]"
                    aria-hidden="true"
                  >
                    ◆
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
