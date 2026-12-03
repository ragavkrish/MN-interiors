import { useState } from 'react';
import { ArrowRight, Star } from '@phosphor-icons/react';
import { responsiveImg } from '../lib/img';

interface HeroProps {
  onOpenEnquiry: () => void;
}

const HERO_BG_IMAGE = '/src/assets/images/hero_chennai_home_1795844117606.jpg';

export function Hero({ onOpenEnquiry }: HeroProps) {
  const [bgFailed, setBgFailed] = useState(false);

  return (
    <section id="top" className="hero-fold flex w-full flex-col bg-[var(--ink)] text-[var(--white)]">
      {/* One real room, full bleed; the words sit on its darkened lower edge */}
      <div data-hero className="relative flex w-full flex-1 items-end overflow-hidden bg-[var(--ink)]">
        {/* Background Interior Photography + Resilient Fallback */}
        {!bgFailed ? (
          <img
            {...responsiveImg(HERO_BG_IMAGE, '100vw')}
            fetchPriority="high"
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

        {/* Darkened only along the bottom, where the words sit: the rest of the room stays as shot */}
        <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0" />

        <div
          data-hero-content
          className="container-main relative z-10 pt-[160px] pb-[72px] max-[1000px]:pb-[60px] max-[680px]:pt-[200px] max-[680px]:pb-[40px]"
        >
          <div className="max-w-[720px]">
            <h1 className="hero-h1 text-[var(--white)]">
              <span className="hero-line">
                <span className="hero-line-inner" style={{ animationDelay: '0ms' }}>
                  Interiors built in
                </span>
              </span>{' '}
              <span className="hero-line">
                <span className="hero-line-inner" style={{ animationDelay: '85ms' }}>
                  our own workshop.
                </span>
              </span>
            </h1>

            <p
              className="hero-enter-rise mt-5 max-w-[520px] text-[18px] leading-[1.6] text-[var(--white)]/90 max-[680px]:text-[16px]"
              style={{ animationDelay: '260ms' }}
            >
              Free site visit and quote. 10-year warranty on the woodwork.
            </p>

            <div
              className="hero-enter-rise mt-7 flex flex-wrap items-center gap-x-5 gap-y-4 max-[680px]:flex-col max-[680px]:items-stretch"
              style={{ animationDelay: '330ms' }}
            >
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="btn-pink btn-lg max-[680px]:w-full"
              >
                <span>Book a free site visit</span>
                <ArrowRight size={16} weight="bold" className="btn-arrow" aria-hidden="true" />
              </button>
              <p className="hero-rating">
                <Star size={15} weight="fill" aria-hidden="true" />
                <span>4.9 on Google</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
