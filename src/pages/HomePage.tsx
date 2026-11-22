import { Feather, Infinity as InfinityIcon, Leaf, Wind } from 'lucide-react';
import { EDITORIAL_MEDIA, HOMEPAGE_COLLECTION_CARDS } from '../data/catalog.ts';
import { AppLink } from '../lib/router.tsx';
import { EditorialImage } from '../components/EditorialImage.tsx';
import { HeroCarousel } from '../components/HeroCarousel.tsx';

const PHILOSOPHY_CALLOUTS = [
  { label: '100% Natural Fibre', Icon: Leaf },
  { label: 'Breathable Comfort', Icon: Wind },
  { label: 'Light & Relaxed', Icon: Feather },
  { label: 'Timeless Appeal', Icon: InfinityIcon },
] as const;

export function HomePage() {
  return (
    <>
      {/* 1. Hero Carousel (3 Slides: Model, Flax Crop, Lab Tested / LEA / GSM) */}
      <HeroCarousel />

      {/* 2. The Linen Collection (3-column non-clickable display cards: Essential, Signature, Prestige) */}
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
            <p className="mt-3 text-[15px] leading-[1.7] text-[var(--muted)]">
              Thoughtfully designed shirts in timeless colours and refined textures.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 min-[640px]:grid-cols-2 min-[901px]:grid-cols-3 min-[1101px]:gap-9">
            {HOMEPAGE_COLLECTION_CARDS.map((card) => (
              <article
                key={card.id}
                className="flex flex-col border border-[var(--line)] bg-[var(--white)] select-none"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[var(--paper)]">
                  <EditorialImage
                    src={card.imageUrl}
                    alt={card.alt}
                    fallbackLabel={card.title}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between border-t border-[var(--line)] bg-[var(--paper)]/60 px-5 py-5">
                  <div>
                    <h3 className="font-serif-editorial text-[26px] font-medium leading-tight text-[var(--ink)]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-[13px] text-[var(--muted)]">{card.subtitle}</p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--line)] pt-3.5">
                    {card.swatches.map((swatch) => (
                      <span
                        key={swatch.name}
                        className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.08em] text-[var(--ink)]"
                      >
                        <span
                          aria-hidden="true"
                          className="inline-block h-3.5 w-3.5 rounded-full border border-[var(--olive)]/40"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span>{swatch.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Philosophy (Fabric Texture + Statement + 4 Icon Callouts) */}
      <section
        aria-labelledby="philosophy-heading"
        className="border-b border-[var(--line)] bg-[var(--paper)]"
      >
        <div className="linflax-container py-16 md:py-24">
          <div className="grid grid-cols-1 items-center gap-10 min-[801px]:grid-cols-12 min-[1101px]:gap-16">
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
                className="mt-3 font-serif-editorial text-[clamp(2.15rem,3.6vw,3.3rem)] font-normal italic leading-[1.1] text-[var(--ink)]"
              >
                When You Choose Linen, Wear Linen.
              </h2>
              <p className="mt-5 max-w-[490px] text-[15px] leading-[1.8] text-[var(--muted)]">
                We believe in the beauty of natural fibres, the character of genuine linen and the
                elegance of simplicity.
              </p>
            </div>
          </div>

          {/* 4 Icon Callouts */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[var(--line)] pt-9 min-[801px]:grid-cols-4">
            {PHILOSOPHY_CALLOUTS.map(({ label, Icon }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-3 text-center"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center text-[var(--olive-dark)]">
                  <Icon className="h-5 w-5 stroke-[1.4]" aria-hidden="true" />
                </span>
                <span className="text-[12px] font-medium tracking-[0.12em] text-[var(--ink)]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. The Journey of Linen (Flax Flower & Linen Yarn Split Banner) */}
      <section
        aria-labelledby="journey-banner-heading"
        className="linflax-section border-b border-[var(--line)] bg-[var(--ivory)]"
      >
        <div className="linflax-container">
          <div className="grid grid-cols-1 items-center gap-10 border border-[var(--line)] bg-[var(--white)] min-[801px]:grid-cols-12">
            {/* Editorial Copy */}
            <div className="order-2 p-8 md:p-12 min-[801px]:order-1 min-[801px]:col-span-5">
              <p className="linflax-eyebrow text-[var(--olive)]">THE JOURNEY OF LINEN</p>
              <h2
                id="journey-banner-heading"
                className="mt-3 font-serif-editorial text-[clamp(2.1rem,3.4vw,3.15rem)] font-normal italic leading-[1.1] text-[var(--ink)]"
              >
                From Flax to Fabric.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.78] text-[var(--muted)]">
                Discover how a simple plant is transformed into the remarkable linen fabric we
                cherish.
              </p>
              <div className="mt-8">
                <AppLink
                  to="/journey-of-linen"
                  className="inline-flex items-center gap-3 whitespace-nowrap border border-[var(--olive-dark)] px-6 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--olive-dark)] transition-colors hover:bg-[var(--olive-dark)] hover:text-[var(--white)]"
                >
                  <span>Explore the Journey</span>
                  <span aria-hidden="true">→</span>
                </AppLink>
              </div>
            </div>

            {/* Flax Flower & Linen Yarn Photograph */}
            <div className="order-1 aspect-[16/10] h-full w-full overflow-hidden bg-[var(--paper)] min-[801px]:order-2 min-[801px]:col-span-7 min-[801px]:aspect-auto min-[801px]:min-h-[380px]">
              <EditorialImage
                src={EDITORIAL_MEDIA.journeyBanner}
                alt="Delicate blue flax blossoms alongside a natural linen yarn spool on woven flax cloth"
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
          <div className="grid grid-cols-1 items-center gap-10 border border-[var(--line)] bg-[var(--ivory)] min-[801px]:grid-cols-12">
            {/* Editorial Model Portrait */}
            <div className="aspect-[4/3] h-full w-full overflow-hidden bg-[var(--paper)] min-[801px]:col-span-6 min-[801px]:aspect-auto min-[801px]:min-h-[440px]">
              <EditorialImage
                src={EDITORIAL_MEDIA.modernLivingModel}
                alt="Gentleman wearing a relaxed pure flax linen shirt in soft morning window light"
                fallbackLabel="Versatile by Nature."
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* Copy & Shop Now CTA */}
            <div className="p-8 md:p-14 min-[801px]:col-span-6">
              <p className="linflax-eyebrow text-[var(--olive)]">CRAFTED FOR MODERN LIVING</p>
              <h2
                id="modern-living-heading"
                className="mt-3 font-serif-editorial text-[clamp(2.15rem,3.6vw,3.3rem)] font-normal italic leading-[1.1] text-[var(--ink)]"
              >
                Versatile by Nature.
              </h2>
              <p className="mt-4 max-w-[440px] text-[15px] leading-[1.78] text-[var(--muted)]">
                From professional days to unhurried weekends, linen belongs everywhere.
              </p>
              <div className="mt-8">
                <AppLink
                  to="/shop"
                  className="inline-flex items-center gap-3 whitespace-nowrap bg-[var(--olive-dark)] px-7 py-4 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--white)] transition-colors hover:bg-[var(--ink)]"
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
