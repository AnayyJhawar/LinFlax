import { useState } from 'react';
import { Feather, Infinity as InfinityIcon, Wind } from 'lucide-react';
import { EDITORIAL_MEDIA, HOMEPAGE_COLLECTION_CARDS } from '../data/catalog.ts';
import type { ColourVariant, HomepageCollectionCard } from '../types/product.ts';
import { AppLink } from '../lib/router.tsx';
import { EditorialImage } from '../components/EditorialImage.tsx';
import { HeroCarousel } from '../components/HeroCarousel.tsx';

function FlaxBotanicalIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {/* Slender flax stem */}
      <path d="M12 21V9" />
      {/* Ground line */}
      <path d="M8 21h8" />
      {/* Symmetrical narrow flax leaves along the stem */}
      <path d="M12 17c-2.8 0-4.8-1.4-5.5-3.8 2.4-.2 4.4.8 5.5 2.4" />
      <path d="M12 15c2.8 0 4.8-1.4 5.5-3.8-2.4-.2-4.4.8-5.5 2.4" />
      {/* Delicate 3-petal flax blossom crown */}
      <path d="M12 9c-1.8-1.4-2.5-3.2-1.8-5 1.3.9 1.8 2.1 1.8 3.2 0-1.1.5-2.3 1.8-3.2.7 1.8 0 3.6-1.8 5Z" />
      <path d="M12 9c-2.2-.4-3.8-1.6-4.4-3.3 1.7-.1 3.2.6 4.4 1.9" />
      <path d="M12 9c2.2-.4 3.8-1.6 4.4-3.3-1.7-.1-3.2.6-4.4 1.9" />
    </svg>
  );
}

const PHILOSOPHY_CALLOUTS = [
  { label: '100% Natural Fibre', Icon: FlaxBotanicalIcon },
  { label: 'Breathable Comfort', Icon: Wind },
  { label: 'Light & Relaxed', Icon: Feather },
  { label: 'Timeless Appeal', Icon: InfinityIcon },
] as const;

function SegmentCollectionCard({ card }: { card: HomepageCollectionCard }) {
  const [lockedVariant, setLockedVariant] = useState<ColourVariant>(card.swatches[0]);
  const [hoveredVariant, setHoveredVariant] = useState<ColourVariant | null>(null);

  const displayedVariant = hoveredVariant ?? lockedVariant;

  return (
    <article className="flex flex-col border border-[var(--line)] bg-[var(--white)]">
      {/* Non-clickable product photograph updating smoothly with swatch hover/click */}
      <div className="aspect-[3/4] w-full overflow-hidden bg-[var(--paper)] select-none">
        <EditorialImage
          src={displayedVariant.imageUrl}
          alt={displayedVariant.alt}
          fallbackLabel={`${card.title} — ${displayedVariant.name}`}
          className="h-full w-full object-cover object-top transition-opacity duration-200"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between border-t border-[var(--line)] bg-[var(--paper)]/60 px-5 py-5">
        <div>
          <h3 className="font-serif-editorial text-[26px] font-medium leading-tight text-[var(--ink)]">
            {card.title}
          </h3>
          <p className="mt-1 text-[13px] leading-[1.6] text-[var(--muted)]">{card.tagline}</p>
        </div>

        {/* Interactive colour swatches: hover previews, click locks selection */}
        <div
          className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--line)] pt-3.5"
          role="radiogroup"
          aria-label={`${card.title} colour options`}
        >
          {card.swatches.map((swatch) => {
            const isLocked = lockedVariant.name === swatch.name;
            const isPreviewed = displayedVariant.name === swatch.name;
            return (
              <button
                key={swatch.name}
                type="button"
                role="radio"
                aria-checked={isLocked}
                aria-label={`Select ${swatch.name} for ${card.title}`}
                onMouseEnter={() => setHoveredVariant(swatch)}
                onMouseLeave={() => setHoveredVariant(null)}
                onFocus={() => setHoveredVariant(swatch)}
                onBlur={() => setHoveredVariant(null)}
                onClick={() => setLockedVariant(swatch)}
                className={`inline-flex items-center gap-2 py-0.5 text-[11px] tracking-[0.08em] transition-colors ${
                  isLocked
                    ? 'font-semibold text-[var(--ink)]'
                    : isPreviewed
                      ? 'font-medium text-[var(--olive-dark)]'
                      : 'font-medium text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex h-4 w-4 items-center justify-center rounded-full border transition-transform ${
                    isLocked
                      ? 'scale-110 border-[var(--olive-dark)] p-[2px]'
                      : isPreviewed
                        ? 'scale-105 border-[var(--olive)] p-[2px]'
                        : 'border-[var(--olive)]/40'
                  }`}
                >
                  <span
                    className="block h-full w-full rounded-full"
                    style={{ backgroundColor: swatch.hex }}
                  />
                </span>
                <span className={isLocked ? 'border-b border-[var(--olive-dark)] pb-[1px]' : ''}>
                  {swatch.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}

export function HomePage() {
  return (
    <>
      {/* 1. Hero Carousel (3 Slides) */}
      <HeroCarousel />

      {/* 2. The Linen Collection (3-column grid: Essential, Signature, Prestige with swatch image switching) */}
      <section
        aria-labelledby="linen-collection-heading"
        className="linflax-section border-b border-[var(--line)] bg-[var(--ivory)]"
      >
        <div className="linflax-container">
          <div className="mx-auto max-w-[680px] text-center">
            <h2
              id="linen-collection-heading"
              className="font-serif-editorial text-[clamp(2.15rem,3.6vw,3.25rem)] font-normal italic leading-[1.12] text-[var(--ink)]"
            >
              The Linen Collection
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.7] text-[var(--muted)]">
              Thoughtfully designed shirts in timeless colours and refined textures.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-7 min-[640px]:grid-cols-2 min-[901px]:grid-cols-3 min-[1101px]:gap-8">
            {HOMEPAGE_COLLECTION_CARDS.map((card) => (
              <SegmentCollectionCard key={card.id} card={card} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Philosophy (Fabric Texture + Statement + Read Our Story CTA + 4 Distinct Icon Callouts) */}
      <section
        aria-labelledby="philosophy-heading"
        className="linflax-section border-b border-[var(--line)] bg-[var(--paper)]"
      >
        <div className="linflax-container">
          <div className="grid grid-cols-1 items-center gap-9 min-[801px]:grid-cols-12 min-[1101px]:gap-14">
            <div className="min-[801px]:col-span-6">
              <div className="aspect-[16/10] w-full overflow-hidden border border-[var(--line)] bg-[var(--ivory)]">
                <EditorialImage
                  src={EDITORIAL_MEDIA.philosophyFabric}
                  alt="Softly draped natural unbleached flax linen fabric catching warm daylight"
                  fallbackLabel="Pure Linen Weave"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="min-[801px]:col-span-6">
              <p className="linflax-eyebrow text-[var(--olive)]">OUR PHILOSOPHY</p>
              <h2
                id="philosophy-heading"
                className="mt-3 font-serif-editorial text-[clamp(2.1rem,3.5vw,3.2rem)] font-normal italic leading-[1.1] text-[var(--ink)]"
              >
                When You Choose Linen, Wear Linen.
              </h2>
              <p className="mt-4 max-w-[490px] text-[15px] leading-[1.78] text-[var(--muted)]">
                We believe in the beauty of natural fibres, the character of genuine linen and the
                elegance of simplicity.
              </p>
              <div className="mt-7">
                <AppLink
                  to="/our-story"
                  className="inline-flex items-center gap-3 whitespace-nowrap border border-[var(--olive-dark)] px-6 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--olive-dark)] transition-colors hover:bg-[var(--olive-dark)] hover:text-[var(--white)]"
                >
                  <span>Read Our Story</span>
                  <span aria-hidden="true">→</span>
                </AppLink>
              </div>
            </div>
          </div>

          {/* 4 Distinct Minimal Line Icon Callouts */}
          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[var(--line)] pt-8 min-[801px]:grid-cols-4">
            {PHILOSOPHY_CALLOUTS.map(({ label, Icon }) => (
              <div key={label} className="flex flex-col items-center gap-2.5 text-center">
                <span className="inline-flex h-10 w-10 items-center justify-center text-[var(--olive-dark)]">
                  <Icon className="h-[22px] w-[22px] stroke-[1.4]" aria-hidden="true" />
                </span>
                <span className="text-[12px] font-medium tracking-[0.12em] text-[var(--ink)]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. The Journey of Linen (Authentic Flax-to-Fabric Craftsmanship Split Banner) */}
      <section
        aria-labelledby="journey-banner-heading"
        className="linflax-section border-b border-[var(--line)] bg-[var(--ivory)]"
      >
        <div className="linflax-container">
          <div className="grid grid-cols-1 items-center gap-8 border border-[var(--line)] bg-[var(--white)] min-[801px]:grid-cols-12">
            {/* Editorial Copy */}
            <div className="order-2 p-7 md:p-11 min-[801px]:order-1 min-[801px]:col-span-5">
              <p className="linflax-eyebrow text-[var(--olive)]">THE JOURNEY OF LINEN</p>
              <h2
                id="journey-banner-heading"
                className="mt-3 font-serif-editorial text-[clamp(2.05rem,3.3vw,3.1rem)] font-normal italic leading-[1.1] text-[var(--ink)]"
              >
                From Flax to Fabric.
              </h2>
              <p className="mt-3.5 text-[15px] leading-[1.75] text-[var(--muted)]">
                Discover how a simple plant is transformed into the remarkable linen fabric we
                cherish.
              </p>
              <div className="mt-7">
                <AppLink
                  to="/journey-of-linen"
                  className="inline-flex items-center gap-3 whitespace-nowrap border border-[var(--olive-dark)] px-6 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--olive-dark)] transition-colors hover:bg-[var(--olive-dark)] hover:text-[var(--white)]"
                >
                  <span>Explore the Journey</span>
                  <span aria-hidden="true">→</span>
                </AppLink>
              </div>
            </div>

            {/* Authentic Flax Plants -> Raw Fibres -> Hand-Woven Linen Fabric Photo */}
            <div className="order-1 aspect-[16/10] h-full w-full overflow-hidden bg-[var(--paper)] min-[801px]:order-2 min-[801px]:col-span-7 min-[801px]:aspect-auto min-[801px]:min-h-[360px]">
              <EditorialImage
                src={EDITORIAL_MEDIA.journeyBanner}
                alt="Fresh flax blossoms, dried flax stalks, combed raw flax fibres, and hand-woven pure linen cloth arranged on an oak worktable"
                fallbackLabel="From Flax to Fabric."
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Crafted for Modern Living (Editorial Model Banner) */}
      <section
        aria-labelledby="modern-living-heading"
        className="linflax-section bg-[var(--paper)]/70"
      >
        <div className="linflax-container">
          <div className="grid grid-cols-1 items-center gap-8 border border-[var(--line)] bg-[var(--ivory)] min-[801px]:grid-cols-12">
            {/* Editorial Model Portrait */}
            <div className="aspect-[4/3] h-full w-full overflow-hidden bg-[var(--paper)] min-[801px]:col-span-6 min-[801px]:aspect-auto min-[801px]:min-h-[400px]">
              <EditorialImage
                src={EDITORIAL_MEDIA.modernLivingModel}
                alt="Gentleman wearing a relaxed pure flax linen shirt in soft morning window light"
                fallbackLabel="Versatile by Nature."
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* Copy & Shop Now CTA */}
            <div className="p-7 md:p-12 min-[801px]:col-span-6">
              <p className="linflax-eyebrow text-[var(--olive)]">CRAFTED FOR MODERN LIVING</p>
              <h2
                id="modern-living-heading"
                className="mt-3 font-serif-editorial text-[clamp(2.1rem,3.5vw,3.2rem)] font-normal italic leading-[1.1] text-[var(--ink)]"
              >
                Versatile by Nature.
              </h2>
              <p className="mt-3.5 max-w-[440px] text-[15px] leading-[1.75] text-[var(--muted)]">
                From professional days to unhurried weekends, linen belongs everywhere.
              </p>
              <div className="mt-7">
                <AppLink
                  to="/shop"
                  className="inline-flex items-center gap-3 whitespace-nowrap bg-[var(--olive-dark)] px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--white)] transition-colors hover:bg-[var(--ink)]"
                >
                  <span>Shop Now</span>
                  <span aria-hidden="true">→</span>
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
