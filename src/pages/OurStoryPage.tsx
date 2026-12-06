import { EDITORIAL_MEDIA } from '../data/catalog.ts';
import { AppLink } from '../lib/router.tsx';
import { BrandName } from '../components/BrandName.tsx';
import { EditorialImage } from '../components/EditorialImage.tsx';

const CRAFT_FOCUS_POINTS = [
  'Carefully considered fabric selection.',
  'Refined silhouettes and contemporary fits.',
  'Attention to stitching and finishing.',
  'Colours and designs that remain timeless.',
  'Packaging and presentation that reflect the premium experience.',
] as const;

export function OurStoryPage() {
  return (
    <div className="bg-[var(--ivory)] text-[var(--ink)]">
      {/* Editorial Intro Header */}
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-10 md:py-14">
        <div className="linflax-container max-w-[920px] text-center">
          <p className="linflax-eyebrow text-[var(--olive)]">OUR STORY</p>
          <h1 className="mt-4 font-serif-editorial text-[clamp(2.4rem,4.6vw,4rem)] font-normal italic leading-[1.08] text-[var(--ink)]">
            The Beginning of <BrandName />
          </h1>
          <p className="mx-auto mt-5 max-w-[600px] text-[15px] leading-[1.8] text-[var(--muted)]">
            A story rooted in nature, pure flax authenticity, and understated everyday elegance.
          </p>
        </div>
      </section>

      {/* Section 1: The Beginning of LINFLAX */}
      <section className="linflax-section border-b border-[var(--line)]">
        <div className="linflax-container grid grid-cols-1 items-center gap-12 min-[801px]:grid-cols-12 min-[1101px]:gap-20">
          <div className="min-[801px]:col-span-6">
            <p className="linflax-eyebrow text-[var(--olive)]">
              01 · THE BEGINNING OF <BrandName />
            </p>
            <h2 className="mt-3 font-serif-editorial text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.12] text-[var(--ink)]">
              A Story Rooted in Nature.
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-[1.85] text-[var(--muted)]">
              <p className="font-medium text-[var(--ink)]">
                <BrandName /> was born from a simple thought – clothing should feel as natural as it
                looks.
              </p>
              <p>
                In a world where fashion is constantly changing, we wanted to create something
                timeless. Something that brings together the beauty of natural fabrics, understated
                elegance and everyday comfort.
              </p>
              <p>
                Our journey began with linen – a fabric that has been appreciated for generations
                for its natural character, distinctive texture and effortless appeal.
              </p>
              <p>
                We envisioned a brand that celebrates linen in its true form and brings it closer to
                the modern man.
              </p>
              <p className="font-serif-editorial text-[22px] italic text-[var(--olive-dark)]">
                And that vision became <BrandName />.
              </p>
            </div>
          </div>

          <div className="min-[801px]:col-span-6">
            <div className="relative pb-[28px] pl-[28px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[28px_28px_0_0] bg-[var(--paper)]"
              />
              <div className="relative z-10 aspect-[4/5] w-full overflow-hidden border border-[var(--line)] bg-[var(--paper)]">
                <EditorialImage
                  src={EDITORIAL_MEDIA.storyAtelier}
                  alt="Folded pure linen shirts and raw flax bundles on an oak atelier table"
                  fallbackLabel="The Beginning of LINFLAX"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Why Linen? */}
      <section className="linflax-section border-b border-[var(--line)] bg-[var(--paper)]">
        <div className="linflax-container grid grid-cols-1 items-center gap-12 min-[801px]:grid-cols-12 min-[1101px]:gap-20">
          <div className="order-2 min-[801px]:order-1 min-[801px]:col-span-5">
            <div className="linflax-arch-frame mx-auto aspect-[3/4] max-w-[400px] border border-[var(--line)] bg-[var(--ivory)]">
              <EditorialImage
                src={EDITORIAL_MEDIA.archFlaxWindow}
                alt="Pure linen shirt suspended beside sunlit open window and dried flax stalks"
                fallbackLabel="Why Linen?"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="order-1 min-[801px]:order-2 min-[801px]:col-span-7">
            <p className="linflax-eyebrow text-[var(--olive)]">02 · WHY LINEN?</p>
            <h2 className="mt-3 font-serif-editorial text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.12] text-[var(--ink)]">
              Nature Has Its Own Way of Defining Luxury.
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-[1.85] text-[var(--muted)]">
              <p>
                Linen is more than just a fabric. It is a reflection of nature, simplicity and
                timeless style.
              </p>
              <p>
                Made from the fibres of the flax plant, linen carries a distinctive character that
                makes every garment unique.
              </p>
              <p>
                Its natural texture, breathable feel and relaxed appearance make it an ideal choice
                for those who appreciate comfort without compromising on style.
              </p>
              <p>
                At <BrandName />, we believe that true luxury doesn&apos;t need to be loud. Sometimes, it
                is found in the simplicity of a natural fabric.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Philosophy */}
      <section className="linflax-section border-b border-[var(--line)] bg-[var(--ivory)]">
        <div className="linflax-container grid grid-cols-1 items-center gap-12 min-[801px]:grid-cols-12 min-[1101px]:gap-20">
          <div className="min-[801px]:col-span-7">
            <p className="linflax-eyebrow text-[var(--olive)]">03 · OUR PHILOSOPHY</p>
            <h2 className="mt-3 font-serif-editorial text-[clamp(2rem,3.4vw,3rem)] font-normal italic leading-[1.12] text-[var(--ink)]">
              When You Choose Linen, Wear Linen.
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-[1.85] text-[var(--muted)]">
              <p className="font-medium text-[var(--ink)]">
                We believe in celebrating linen for what it truly is.
              </p>
              <p>
                Not every fabric that looks like linen is pure linen. Blends may offer a different
                appearance and feel, but the character of genuine linen is unique.
              </p>
              <p>
                Our philosophy is simple: understand the fabric, appreciate its natural qualities
                and make an informed choice.
              </p>
              <p>
                <BrandName /> is built around this belief – bringing greater awareness, appreciation and
                authenticity to linen clothing.
              </p>
            </div>
          </div>

          <div className="min-[801px]:col-span-5">
            <div className="aspect-square w-full overflow-hidden border border-[var(--line)] bg-[var(--paper)]">
              <EditorialImage
                src={EDITORIAL_MEDIA.fabricMacro}
                alt="Macro detail of pure unbleached flax linen fabric weave and mother-of-pearl button"
                fallbackLabel="Pure Flax Authenticity"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Crafted for Modern Living */}
      <section className="linflax-section border-b border-[var(--line)] bg-[var(--paper)]">
        <div className="linflax-container grid grid-cols-1 items-center gap-12 min-[801px]:grid-cols-12 min-[1101px]:gap-20">
          <div className="order-2 min-[801px]:order-1 min-[801px]:col-span-5">
            <div className="aspect-[3/4] w-full overflow-hidden border border-[var(--line)] bg-[var(--ivory)]">
              <EditorialImage
                src={EDITORIAL_MEDIA.modernLivingModel}
                alt="Man wearing a relaxed ivory pure flax shirt in soft natural daylight"
                fallbackLabel="Crafted for Modern Living"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="order-1 min-[801px]:order-2 min-[801px]:col-span-7">
            <p className="linflax-eyebrow text-[var(--olive)]">04 · CRAFTED FOR MODERN LIVING</p>
            <h2 className="mt-3 font-serif-editorial text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.12] text-[var(--ink)]">
              Timeless Fabric. Contemporary Expression.
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-[1.85] text-[var(--muted)]">
              <p>
                We bring the natural character of linen into thoughtfully designed shirts for the
                modern man.
              </p>
              <p>
                From professional settings to relaxed weekends, our approach is to create versatile
                clothing that feels comfortable and looks effortlessly refined.
              </p>
              <p className="pt-2 font-medium text-[var(--ink)]">We focus on:</p>
              <ul className="space-y-2.5 border-t border-[var(--line)] pt-4">
                {CRAFT_FOCUS_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[15px] text-[var(--ink)]">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--olive)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-3 font-serif-editorial text-[22px] italic text-[var(--olive-dark)]">
                Every detail matters because we believe elegance lies in simplicity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: What LINFLAX Stands For */}
      <section className="linflax-section border-b border-[var(--line)] bg-[var(--ivory)]">
        <div className="linflax-container max-w-[820px] text-center">
          <p className="linflax-eyebrow text-[var(--olive)]">
            05 · WHAT <BrandName /> STANDS FOR
          </p>
          <h2 className="mt-3 font-serif-editorial text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.12] text-[var(--ink)]">
            Beyond Fashion. A Way of Choosing.
          </h2>
          <div className="mt-7 space-y-5 text-[15px] leading-[1.85] text-[var(--muted)]">
            <p>
              <BrandName /> represents a conscious appreciation of natural fabrics, timeless dressing and
              understated sophistication.
            </p>
            <p>
              We are not here to follow every passing trend. We want to build a brand around a
              fabric that has stood the test of time.
            </p>
            <p className="text-[var(--ink)]">
              Our aspiration is to make linen a natural choice in the modern man&apos;s wardrobe.
            </p>
          </div>
        </div>
      </section>

      {/* Section 6: Our Thought */}
      <section className="bg-[var(--paper)] py-12 md:py-16">
        <div className="linflax-container max-w-[820px] text-center">
          <p className="linflax-eyebrow text-[var(--olive)]">06 · OUR THOUGHT</p>
          <blockquote className="mt-4 font-serif-editorial text-[clamp(2rem,4vw,3.3rem)] font-normal italic leading-[1.2] text-[var(--ink)]">
            “Rooted in Nature, Crafted for Modern Living.”
          </blockquote>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <AppLink
              to="/journey-of-linen"
              className="border border-[var(--olive-dark)] px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--olive-dark)] transition-colors hover:bg-[var(--olive-dark)] hover:text-[var(--white)]"
            >
              The Journey of Linen →
            </AppLink>
            <AppLink
              to="/shop"
              className="bg-[var(--olive-dark)] px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--white)] transition-colors hover:bg-[var(--ink)]"
            >
              Explore the Collection →
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
