import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EDITORIAL_MEDIA } from '../data/catalog.ts';
import { AppLink } from '../lib/router.tsx';
import { BrandName } from './BrandName.tsx';
import { EditorialImage } from './EditorialImage.tsx';

const SLIDE_TWO_LINEN_THREADS_IMG =
  '/src/assets/images/fine_linen_yarn_threads_1796570084081.jpg';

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
      className="relative w-full overflow-hidden bg-[#2b2821] text-[var(--white)]"
    >
      {/* SLIDE 1: Model in linen shirt — Lighter left-to-right gradient fade + crisp white copy */}
      <div
        role="group"
        aria-roledescription="slide"
        aria-label="Slide 1 of 3: Naturally Refined"
        aria-hidden={activeSlide !== 0}
        className={`w-full transition-opacity duration-500 ${
          activeSlide === 0
            ? 'relative z-10 opacity-100'
            : 'pointer-events-none absolute inset-0 z-0 opacity-0'
        }`}
      >
        <EditorialImage
          src={EDITORIAL_MEDIA.heroModel}
          alt="Model wearing an ivory pure linen shirt on a sunlit Mediterranean stone terrace"
          fallbackLabel="Naturally Refined"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover object-[72%_25%] md:object-center"
        />
        {/* Restored, lighter left-to-right dark gradient overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,26,21,0.42)_0%,rgba(23,26,21,0.15)_45%,rgba(23,26,21,0)_75%)]"
        />

        <div className="linflax-container relative z-10 flex min-h-[min(680px,78svh)] items-center pt-16 pb-24 md:pt-20 md:pb-24">
          <div className="max-w-[520px] px-10 text-[var(--white)] md:px-14">
            <p className="linflax-eyebrow mb-4 text-[var(--sand)] drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)]">
              Pure European Flax · <BrandName />
            </p>
            <h1 className="font-serif-editorial text-[clamp(2.85rem,5.4vw,4.75rem)] font-normal italic leading-[1.04] text-[var(--white)] drop-shadow-[0_2px_14px_rgba(0,0,0,0.35)]">
              Naturally Refined
            </h1>
            <p className="mt-4 max-w-[400px] text-[16px] leading-[1.7] text-[var(--white)]/95 drop-shadow-[0_1px_8px_rgba(0,0,0,0.32)]">
              Discover the timeless elegance of linen.
            </p>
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
      </div>

      {/* SLIDE 2: Natural Spun Flax Yarn & Linen Threads */}
      <div
        role="group"
        aria-roledescription="slide"
        aria-label="Slide 2 of 3: Made for moments that matter"
        aria-hidden={activeSlide !== 1}
        className={`w-full transition-opacity duration-500 ${
          activeSlide === 1
            ? 'relative z-10 opacity-100'
            : 'pointer-events-none absolute inset-0 z-0 opacity-0'
        }`}
      >
        <EditorialImage
          src={SLIDE_TWO_LINEN_THREADS_IMG}
          alt="Fine natural spun European flax linen yarn bobbins and taut pure linen warp threads in golden daylight"
          fallbackLabel="Made for moments that matter"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,26,21,0.58)_0%,rgba(23,26,21,0.28)_48%,rgba(23,26,21,0.06)_82%)]"
        />

        <div className="linflax-container relative z-10 flex min-h-[min(680px,78svh)] items-center pt-16 pb-24 md:pt-20 md:pb-24">
          <div className="max-w-[560px] px-10 text-[var(--white)] md:px-14">
            <p className="linflax-eyebrow mb-4 text-[var(--sand)] drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)]">
              Spun European Flax · Pure Linen Threads
            </p>
            <h2 className="font-serif-editorial text-[clamp(2.6rem,5vw,4.35rem)] font-normal italic leading-[1.06] text-[var(--white)] drop-shadow-[0_2px_14px_rgba(0,0,0,0.35)]">
              Made for moments that matter
            </h2>
            <p className="mt-4 max-w-[440px] text-[15px] leading-[1.78] text-[var(--white)]/92 drop-shadow-[0_1px_8px_rgba(0,0,0,0.3)]">
              Long-staple flax fibres spun into breathable, resilient yarns crafted to accompany
              every quiet milestone with effortless ease.
            </p>
            <div className="mt-8">
              <AppLink
                to="/journey-of-linen"
                className="inline-flex items-center gap-3 whitespace-nowrap border border-[var(--white)] bg-[var(--white)] px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--ink)] transition-colors hover:bg-transparent hover:text-[var(--white)]"
              >
                <span>Explore the Journey</span>
                <span aria-hidden="true">→</span>
              </AppLink>
            </div>
          </div>
        </div>
      </div>

      {/* SLIDE 3: 100% European Linen. Thoughtfully crafted — Lab Tested, LEA, GSM */}
      <div
        role="group"
        aria-roledescription="slide"
        aria-label="Slide 3 of 3: 100% European Linen. Thoughtfully crafted"
        aria-hidden={activeSlide !== 2}
        className={`w-full transition-opacity duration-500 ${
          activeSlide === 2
            ? 'relative z-10 opacity-100'
            : 'pointer-events-none absolute inset-0 z-0 opacity-0'
        }`}
      >
        <EditorialImage
          src={EDITORIAL_MEDIA.heroQualityLoom}
          alt="Pure natural unbleached linen threads woven on a traditional shuttle loom"
          fallbackLabel="100% European Linen. Thoughtfully crafted"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#171a15]/68"
        />

        <div className="linflax-container relative z-10 flex min-h-[min(680px,78svh)] flex-col justify-center pt-14 pb-24 text-[var(--white)] md:pt-18 md:pb-24">
          <div className="px-10 md:px-14">
            <div className="max-w-[700px]">
              <p className="linflax-eyebrow mb-3 text-[var(--sand)]">
                Verified Linen Standards
              </p>
              <h2 className="font-serif-editorial text-[clamp(2.2rem,4.2vw,3.65rem)] font-normal italic leading-[1.08] text-[var(--white)]">
                100% European Linen. Thoughtfully crafted
              </h2>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 min-[801px]:grid-cols-3 min-[801px]:gap-5">
              {QUALITY_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="border border-[var(--white)]/25 bg-[#171a15]/55 p-5 backdrop-blur-[2px]"
                >
                  <p className="linflax-eyebrow tabular-nums text-[var(--sand)]">{pillar.code}</p>
                  <h3 className="mt-1.5 font-serif-editorial text-[26px] font-normal leading-tight text-[var(--white)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.65] text-[var(--white)]/85">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7">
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
      </div>

      {/* Left / Right Carousel Arrows */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[var(--white)]/35 bg-[#171a15]/35 text-[var(--white)] backdrop-blur-[2px] transition-colors hover:border-[var(--white)] hover:bg-[var(--white)] hover:text-[var(--ink)] md:left-6 md:h-11 md:w-11"
      >
        <ChevronLeft className="h-5 w-5 stroke-[1.6]" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[var(--white)]/35 bg-[#171a15]/35 text-[var(--white)] backdrop-blur-[2px] transition-colors hover:border-[var(--white)] hover:bg-[var(--white)] hover:text-[var(--ink)] md:right-6 md:h-11 md:w-11"
      >
        <ChevronRight className="h-5 w-5 stroke-[1.6]" />
      </button>

      {/* Small Minimal Circular Indicator Dots (7px diameter, clear of all text & CTA buttons) */}
      <div
        role="tablist"
        aria-label="Choose hero slide"
        className="absolute inset-x-0 bottom-5 z-20 flex items-center justify-center gap-2"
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
              className="group inline-flex h-7 w-7 items-center justify-center focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--white)]"
            >
              <span
                className={`block h-[7px] w-[7px] rounded-full transition-all duration-200 ${
                  isCurrent
                    ? 'scale-110 bg-[var(--white)] shadow-[0_0_0_3px_rgba(255,253,248,0.28)]'
                    : 'bg-[var(--white)]/45 group-hover:bg-[var(--white)]/80'
                }`}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
