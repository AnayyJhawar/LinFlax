import { EDITORIAL_MEDIA } from '../data/catalog.ts';
import { AppLink } from '../lib/router.tsx';
import { BrandName } from '../components/BrandName.tsx';
import { EditorialImage } from '../components/EditorialImage.tsx';

interface JourneyStage {
  number: string;
  heading: string;
  subheading: string;
  paragraphs: string[];
  imageUrl: string;
  imageAlt: string;
}

const JOURNEY_STAGES: JourneyStage[] = [
  {
    number: '01',
    heading: 'THE FLAX PLANT',
    subheading: 'Where Nature Begins the Story',
    paragraphs: [
      'Every linen fabric begins with the flax plant (Linum usitatissimum).',
      'Cultivated for thousands of years, flax is a versatile natural plant with delicate blue flowers and slender stems. Its fibres, found within the stem, are the foundation of linen.',
      'Unlike many other textile fibres, linen comes from the stem of a plant, giving it its distinctive natural character.',
    ],
    imageUrl: EDITORIAL_MEDIA.heroFlaxCrop,
    imageAlt: 'Sunlit field of blooming flax plants with delicate blue flowers and slender green stems',
  },
  {
    number: '02',
    heading: 'HARVESTING THE FLAX',
    subheading: 'Carefully Gathered from Nature',
    paragraphs: [
      'When flax reaches maturity, the plants are harvested, traditionally by pulling them out with their roots to preserve the full length of the fibres.',
      'The harvested plants are then prepared for the next stage of processing.',
      'The quality of the final linen begins with the quality of the flax and how carefully it is handled.',
    ],
    imageUrl: EDITORIAL_MEDIA.woodlandPath,
    imageAlt: 'Natural golden-hour countryside where mature flax crops are carefully gathered',
  },
  {
    number: '03',
    heading: 'RETTING – RELEASING THE FIBRES',
    subheading: 'Nature Helps Separate the Fibres',
    paragraphs: [
      'Retting is an important process that helps loosen the natural binding substances surrounding the flax fibres.',
      'This is generally achieved through controlled exposure to moisture and microorganisms, commonly through dew retting or water retting.',
      'Once retting is complete, the fibres can be separated more easily from the woody stem.',
    ],
    imageUrl: EDITORIAL_MEDIA.archFlaxWindow,
    imageAlt: 'Dried natural flax stalks resting in soft warm daylight beside raw linen',
  },
  {
    number: '04',
    heading: 'BREAKING AND SCUTCHING',
    subheading: 'Separating Fibre from Stem',
    paragraphs: [
      'The retted flax stems undergo mechanical processing.',
      'Breaking crushes the woody portions of the stem, while scutching removes the broken woody material and other unwanted matter.',
      'This process gradually reveals the long, valuable flax fibres.',
    ],
    imageUrl: EDITORIAL_MEDIA.fabricMacro,
    imageAlt: 'Close-up of raw organic long-staple flax fibres and natural woven texture',
  },
  {
    number: '05',
    heading: 'HACKLING – REFINING THE FIBRES',
    subheading: 'Preparing Fibres for Spinning',
    paragraphs: [
      'The separated fibres are combed through a process known as hackling.',
      'This removes shorter fibres and remaining impurities while aligning the longer fibres into a smoother, more organised form.',
      'The result is a prepared flax fibre suitable for producing linen yarn.',
    ],
    imageUrl: EDITORIAL_MEDIA.philosophyFabric,
    imageAlt: 'Aligned smooth natural flax textile glowing in soft afternoon sunlight',
  },
  {
    number: '06',
    heading: 'SPINNING – FROM FIBRE TO YARN',
    subheading: 'The Making of a Thread',
    paragraphs: [
      'The prepared flax fibres are drawn out and twisted together to create yarn.',
      'The spinning process determines important characteristics such as yarn thickness, strength and uniformity.',
      'The quality of linen yarn plays an important role in the appearance, texture and performance of the final fabric.',
    ],
    imageUrl: EDITORIAL_MEDIA.flaxYarnSpool,
    imageAlt: 'Spun natural unbleached linen yarn wound onto a wooden spool beside blue flax blossoms',
  },
  {
    number: '07',
    heading: 'WEAVING – BRINGING THREADS TOGETHER',
    subheading: 'Where Fabric Takes Shape',
    paragraphs: [
      'Linen yarn is woven by interlacing two sets of threads – warp and weft.',
      'Different weaving structures create different fabric appearances, textures, weights and drapes.',
      'From crisp and structured linen to softer and more relaxed textures, weaving gives linen its distinctive personality.',
    ],
    imageUrl: EDITORIAL_MEDIA.heroQualityLoom,
    imageAlt: 'Natural linen warp and weft threads interlaced on an artisanal wooden shuttle loom',
  },
  {
    number: '08',
    heading: 'FINISHING – THE FINAL CHARACTER',
    subheading: 'Refining the Fabric',
    paragraphs: [
      'After weaving, linen fabric undergoes finishing processes to achieve its desired appearance and feel.',
      'These may include washing, softening, bleaching, dyeing and other treatments depending on the intended fabric.',
      'The finishing process influences the softness, colour, texture and overall character of the linen.',
    ],
    imageUrl: EDITORIAL_MEDIA.preFooterLinen,
    imageAlt: 'Softly washed and finished pure Belgian linen fabric draped on natural oak',
  },
  {
    number: '09',
    heading: 'FROM FABRIC TO SHIRT',
    subheading: 'The Journey Meets Modern Living',
    paragraphs: [
      'The finished linen fabric is carefully selected and transformed into garments through cutting, stitching and finishing.',
      'Every stage contributes to the final shirt – from the feel of the fabric to the fit, construction and finishing details.',
      'And this is where the journey of nature meets the expression of modern style.',
    ],
    imageUrl: EDITORIAL_MEDIA.storyAtelier,
    imageAlt: 'Tailored LINFLAX pure linen shirts folded alongside swatches and tailor shears in the atelier',
  },
];

export function JourneyOfLinenPage() {
  return (
    <div className="bg-[var(--ivory)] text-[var(--ink)]">
      {/* Intro Hero Band */}
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-10 md:py-14">
        <div className="linflax-container grid grid-cols-1 items-center gap-10 min-[801px]:grid-cols-12">
          <div className="min-[801px]:col-span-6">
            <p className="linflax-eyebrow text-[var(--olive)]">THE JOURNEY OF LINEN</p>
            <h1 className="mt-2.5 font-serif-editorial text-[clamp(2.3rem,4.3vw,3.6rem)] font-normal italic leading-[1.06] text-[var(--ink)]">
              From Flax to Fabric
            </h1>
            <p className="mt-4 font-serif-editorial text-[23px] leading-snug text-[var(--olive-dark)]">
              Every thread has a story. Ours begins with nature.
            </p>
            <div className="mt-4 space-y-3.5 text-[15px] leading-[1.78] text-[var(--muted)]">
              <p>
                Long before linen becomes a shirt, it begins its journey as a flax plant. Through
                nature, careful processing and skilled craftsmanship, flax fibres are transformed
                into one of the world&apos;s most distinctive natural textiles.
              </p>
              <p>
                At <BrandName />, we believe understanding the fabric is the first step towards
                appreciating it.
              </p>
              <p className="font-medium text-[var(--ink)]">Discover the journey behind linen.</p>
            </div>
          </div>

          <div className="min-[801px]:col-span-6">
            <div className="aspect-[16/10] w-full overflow-hidden border border-[var(--line)] bg-[var(--ivory)]">
              <EditorialImage
                src={EDITORIAL_MEDIA.journeyBanner}
                alt="Fresh flax blossoms, dried flax stalks, combed raw flax fibres, and hand-woven pure linen cloth on an oak table"
                fallbackLabel="From Flax to Fabric"
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 9 Numbered Stages */}
      <section aria-label="Nine stages from flax to shirt" className="linflax-section">
        <div className="linflax-container space-y-12 md:space-y-16">
          {JOURNEY_STAGES.map((stage, index) => {
            const imageOnRight = index % 2 === 0;
            return (
              <article
                key={stage.number}
                className="grid grid-cols-1 items-center gap-8 border-t border-[var(--line)] pt-9 min-[801px]:grid-cols-12 min-[1101px]:gap-14"
              >
                <div
                  className={`${
                    imageOnRight
                      ? 'min-[801px]:col-span-6'
                      : 'min-[801px]:order-2 min-[801px]:col-span-6'
                  }`}
                >
                  <p className="linflax-eyebrow tabular-nums text-[var(--olive)]">
                    {stage.number}. {stage.heading}
                  </p>
                  <h2 className="mt-3 font-serif-editorial text-[clamp(1.85rem,3.2vw,2.75rem)] font-normal leading-[1.14] text-[var(--ink)]">
                    {stage.subheading}
                  </h2>
                  <div className="mt-5 space-y-4 text-[15px] leading-[1.82] text-[var(--muted)]">
                    {stage.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div
                  className={`${
                    imageOnRight
                      ? 'min-[801px]:col-span-6'
                      : 'min-[801px]:order-1 min-[801px]:col-span-6'
                  }`}
                >
                  <figure className="border border-[var(--line)] bg-[var(--paper)]">
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <EditorialImage
                        src={stage.imageUrl}
                        alt={stage.imageAlt}
                        fallbackLabel={`${stage.number}. ${stage.heading}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <figcaption className="flex items-center justify-between border-t border-[var(--line)] bg-[var(--white)] px-4 py-3 text-[11px] tracking-[0.14em] uppercase text-[var(--muted)]">
                      <span className="tabular-nums text-[var(--olive-dark)]">
                        Stage {stage.number}
                      </span>
                      <span>{stage.heading}</span>
                    </figcaption>
                  </figure>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Closing Band: THE LINFLAX BELIEF */}
      <section className="border-t border-[var(--line)] bg-[var(--paper)] py-12 md:py-16">
        <div className="linflax-container max-w-[780px] text-center">
          <p className="linflax-eyebrow text-[var(--olive)]">
            THE <BrandName /> BELIEF
          </p>
          <h2 className="mt-3 font-serif-editorial text-[clamp(2.15rem,4vw,3.4rem)] font-normal italic leading-[1.12] text-[var(--ink)]">
            When You Choose Linen, Wear Linen.
          </h2>
          <div className="mt-7 space-y-4 text-[15px] leading-[1.84] text-[var(--muted)]">
            <p>
              We believe that appreciating linen begins with understanding what goes into making it.
            </p>
            <p>
              The journey from flax to fabric is a remarkable transformation shaped by nature,
              traditional knowledge and craftsmanship.
            </p>
            <p>
              At <BrandName />, we celebrate this journey through thoughtfully designed linen clothing.
            </p>
          </div>
          <p className="mt-7 font-serif-editorial text-[24px] italic text-[var(--olive-dark)]">
            Rooted in Nature, Crafted for Modern Living.
          </p>
          <div className="mt-9">
            <AppLink
              to="/shop"
              className="inline-flex items-center gap-3 bg-[var(--olive-dark)] px-7 py-4 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--white)] transition-colors hover:bg-[var(--ink)]"
            >
              <span>Explore the Collection</span>
              <span aria-hidden="true">→</span>
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
