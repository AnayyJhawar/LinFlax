import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EDITORIAL_MEDIA } from '../data/catalog.ts';
import { AppLink } from '../lib/router.tsx';
import { EditorialImage } from './EditorialImage.tsx';

const QUALITY_PILLARS = [
  {
    code: '01',
    title: 'Lab Tested',
    detail:
      'Every fabric batch is independently lab-certified for 100% pure flax authenticity—free from hidden synthetic blends.',
  },
  {
    code: '02',
    title: 'LEA',
    detail:
      'High-LEA long-staple linen yarn count measuring fibre fineness, creating a smoother handfeel and naturally luminous weave.',
  },
  {
    code: '03',
    title: 'GSM',
    detail:
      'Thoughtfully calibrated grams-per-square-metre fabric weight balancing airy summer breathability with lasting tailored structure.',
  },
] as const;

const SLIDE_COUNT = 3;

export function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const goPrev = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + SLIDE_COUNT) % SLIDE_COUNT);
  }, []);

  const goNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % SLIDE_COUNT);
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDE_COUNT);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="LINFLAX Campaign Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative min-h-[min(740px,82svh)] w-full overflow-hidden bg-[#2b2821] text-[var(--white)]"
    >
      {/* SLIDE 1: Model in linen shirt */}
      <div
        role="group"
        aria-roledescription="slide"
        aria-label="Slide 1 of 3: The Art of Natural Living"
        aria-hidden={activeSlide !== 0}
        className={`absolute inset-0 transition-opacity duration-500 ${
          activeSlide === 0 ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
        }`}
      >
        <EditorialImage
          src={EDITORIAL_MEDIA.heroModel}
          alt="Model wearing an ivory pure linen shirt on a sunlit Mediterranean stone terrace"
          fallbackLabel="The Art of Natural Living."
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover object-[72%_25%] md:object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#f7f4ed]/92 via-[#f7f4ed]/60 to-transparent min-[801px]:via-[#f7f4ed]/45"
        />

        <div className="linflax-container relative z-10 flex h-full min-h-[min(740px,82svh)] items-center py-20">
          <div className="max-w-[520px] text-[var(--ink)]">
            <p className="linflax-eyebrow mb-4 text-[var(--olive-dark)]">
              Pure European Flax · LINFLAX
            </p>
            <h1 className="font-serif-editorial text-[clamp(2.75rem,5.4vw,4.6rem)] font-normal italic leading-[1.04] text-[var(--ink)]">
              The Art of Natural Living.
            </h1>
            <p className="mt-5 max-w-[400px] text-[16px] leading-[1.7] text-[var(--ink)]/85">
              Discover the timeless elegance of linen.
            </p>
            <div className="mt-9">
              <AppLink
                to="/shop"
                className="inline-flex items-center gap-3 whitespace-nowrap bg-[var(--olive-dark)] px-7 py-4 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--white)] transition-colors hover:bg-[var(--ink)]"
              >
                <span>Explore the Collection</span>
                <span aria-hidden="true">→</span>
              </AppLink>
            </div>
          </div>
        </div>
      </div>

      {/* SLIDE 2: Linen / Flax Crop Photography */}
      <div
        role="group"
        aria-roledescription="slide"
        aria-label="Slide 2 of 3: Pure Flax Crop Origins"
        aria-hidden={activeSlide !== 1}
        className={`absolute inset-0 transition-opacity duration-500 ${
          activeSlide === 1 ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
        }`}
      >
        <EditorialImage
          src={EDITORIAL_MEDIA.heroFlaxCrop}
          alt="Sunlit field of blooming pale blue flax crops stretching across open countryside"
          fallbackLabel="From Nature's Flax Fields"
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#211f18]/84 via-[#211f18]/52 to-[#211f18]/18"
        />

        <div className="linflax-container relative z-10 flex h-full min-h-[min(740px,82svh)] items-center py-20">
          <div className="max-w-[580px] text-[var(--white)]">
            <p className="linflax-eyebrow mb-4 text-[var(--sand)]">
              02 · Origin in the Flax Crop
            </p>
            <h2 className="font-serif-editorial text-[clamp(2.5rem,5vw,4.35rem)] font-normal leading-[1.06] text-[var(--white)]">
              Grown by Sun and Rain. Harvested for Purity.
            </h2>
            <p className="mt-5 max-w-[470px] text-[15px] leading-[1.78] text-[var(--white)]/88">
              Long before linen becomes a shirt, it thrives as slender flax stems crowned with
              delicate blue blossoms—yielding naturally breathable, enduring fibres.
            </p>
            <div className="mt-9">
              <AppLink
                to="/journey-of-linen"
                className="inline-flex items-center gap-3 whitespace-nowrap border border-[var(--white)] bg-[var(--white)] px-7 py-4 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--ink)] transition-colors hover:bg-transparent hover:text-[var(--white)]"
              >
                <span>Explore the Journey</span>
                <span aria-hidden="true">→</span>
              </AppLink>
            </div>
          </div>
        </div>
      </div>

      {/* SLIDE 3: Three Quality Pillars — Lab Tested, LEA, GSM */}
      <div
        role="group"
        aria-roledescription="slide"
        aria-label="Slide 3 of 3: Lab Tested, LEA, and GSM Standards"
        aria-hidden={activeSlide !== 2}
        className={`absolute inset-0 transition-opacity duration-500 ${
          activeSlide === 2 ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
        }`}
      >
        <EditorialImage
          src={EDITORIAL_MEDIA.heroQualityLoom}
          alt="Pure natural unbleached linen threads woven on a traditional shuttle loom"
          fallbackLabel="Lab Tested · LEA · GSM"
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#1e1c16]/76"
        />

        <div className="linflax-container relative z-10 flex h-full min-h-[min(740px,82svh)] flex-col justify-center py-20 text-[var(--white)]">
          <div className="max-w-[640px]">
            <p className="linflax-eyebrow mb-3 text-[var(--sand)]">
              03 · Verified Linen Standards
            </p>
            <h2 className="font-serif-editorial text-[clamp(2.25rem,4.4vw,3.75rem)] font-normal leading-[1.08] text-[var(--white)]">
              Measured Purity in Every Thread.
            </h2>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 min-[801px]:grid-cols-3 min-[801px]:gap-7">
            {QUALITY_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="border border-[var(--white)]/25 bg-[#1b1914]/65 p-6 backdrop-blur-[2px]"
              >
                <p className="linflax-eyebrow tabular-nums text-[var(--sand)]">{pillar.code}</p>
                <h3 className="mt-2 font-serif-editorial text-[30px] font-normal leading-tight text-[var(--white)]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.7] text-[var(--white)]/82">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <AppLink
              to="/shop"
              className="inline-flex items-center gap-3 whitespace-nowrap border border-[var(--white)] bg-[var(--white)] px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--ink)] transition-colors hover:bg-transparent hover:text-[var(--white)]"
            >
              <span>Explore the Collection</span>
              <span aria-hidden="true">→</span>
            </AppLink>
          </div>
        </div>
      </div>

      {/* Left / Right Carousel Arrows */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[var(--ink)]/25 bg-[var(--ivory)]/88 text-[var(--ink)] transition-colors hover:border-[var(--olive-dark)] hover:bg-[var(--olive-dark)] hover:text-[var(--white)] md:left-6"
      >
        <ChevronLeft className="h-5 w-5 stroke-[1.6]" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[var(--ink)]/25 bg-[var(--ivory)]/88 text-[var(--ink)] transition-colors hover:border-[var(--olive-dark)] hover:bg-[var(--olive-dark)] hover:text-[var(--white)] md:right-6"
      >
        <ChevronRight className="h-5 w-5 stroke-[1.6]" />
      </button>

      {/* Bottom Indicator Dots & Slide Index */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20">
        <div className="linflax-container flex items-center justify-between">
          <div
            role="tablist"
            aria-label="Choose hero slide"
            className="pointer-events-auto flex items-center gap-2.5 bg-[#1c1a15]/45 px-3.5 py-2 backdrop-blur-[2px]"
          >
            {[0, 1, 2].map((index) => {
              const isCurrent = activeSlide === index;
              return (
                <button
                  key={index}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Go to slide ${index + 1}`}
                  onClick={() => setActiveSlide(index)}
                  className={`h-2.5 transition-all ${
                    isCurrent
                      ? 'w-7 bg-[var(--white)]'
                      : 'w-2.5 bg-[var(--white)]/45 hover:bg-[var(--white)]/80'
                  }`}
                />
              );
            })}
          </div>

          <span className="linflax-eyebrow tabular-nums bg-[#1c1a15]/45 px-3 py-1.5 text-[var(--white)]/90 backdrop-blur-[2px]">
            0{activeSlide + 1} / 0{SLIDE_COUNT}
          </span>
        </div>
      </div>
    </section>
  );
}
