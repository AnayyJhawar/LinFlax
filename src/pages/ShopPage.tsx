import { useEffect, useMemo, useState } from 'react';
import { Check, SlidersHorizontal, X } from 'lucide-react';
import {
  SHOP_COLOURS,
  SHOP_PRODUCTS,
  SHOP_SEGMENTS,
  SHOP_SIZES,
} from '../data/catalog.ts';
import { fetchShopProducts } from '../lib/api.ts';
import type {
  ColourVariant,
  ShopColour,
  ShopProduct,
  ShopSegment,
  ShopSize,
} from '../types/product.ts';
import { EditorialImage } from '../components/EditorialImage.tsx';

function ShopProductCard({ product }: { product: ShopProduct }) {
  const defaultVariant =
    product.colourVariants.find((v) => v.name === product.colour) ?? product.colourVariants[0];

  const [lockedVariant, setLockedVariant] = useState<ColourVariant>(defaultVariant);
  const [hoveredVariant, setHoveredVariant] = useState<ColourVariant | null>(null);

  useEffect(() => {
    const matched =
      product.colourVariants.find((v) => v.name === product.colour) ?? product.colourVariants[0];
    setLockedVariant(matched);
    setHoveredVariant(null);
  }, [product.id, product.colour, product.colourVariants]);

  const displayedVariant = hoveredVariant ?? lockedVariant;

  return (
    <article className="flex flex-col border border-[var(--line)] bg-[var(--white)]">
      <div className="aspect-[3/4] w-full overflow-hidden bg-[var(--paper)]">
        <EditorialImage
          src={displayedVariant.imageUrl}
          alt={displayedVariant.alt}
          fallbackLabel={`${product.segment} — ${displayedVariant.name}`}
          className="h-full w-full object-cover object-top transition-opacity duration-200"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        {/* Unboxed metadata with typographic separators */}
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--olive)]">
          <span>{product.segment}</span>
          <span aria-hidden="true">·</span>
          <span>{product.leaSpec}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{product.gsmSpec}</span>
        </div>

        <h3 className="mt-2 font-serif-editorial text-[25px] font-medium leading-tight text-[var(--ink)]">
          {product.segment} {displayedVariant.name}
        </h3>

        {/* Interactive Colour Swatches: hover previews, click locks active selection */}
        <div
          className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2"
          role="radiogroup"
          aria-label={`Choose colour for ${product.name}`}
        >
          {product.colourVariants.map((swatch) => {
            const isLocked = lockedVariant.name === swatch.name;
            const isPreviewed = displayedVariant.name === swatch.name;
            return (
              <button
                key={swatch.name}
                type="button"
                role="radio"
                aria-checked={isLocked}
                aria-label={`Select ${swatch.name}`}
                onMouseEnter={() => setHoveredVariant(swatch)}
                onMouseLeave={() => setHoveredVariant(null)}
                onFocus={() => setHoveredVariant(swatch)}
                onBlur={() => setHoveredVariant(null)}
                onClick={() => setLockedVariant(swatch)}
                className={`inline-flex items-center gap-2 py-0.5 text-[12px] transition-colors ${
                  isLocked
                    ? 'font-semibold text-[var(--ink)]'
                    : isPreviewed
                      ? 'font-medium text-[var(--olive-dark)]'
                      : 'text-[var(--muted)] hover:text-[var(--ink)]'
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

        <p className="mt-3 flex-1 text-[14px] leading-[1.68] text-[var(--muted)]">
          {product.description}
        </p>

        {/* Available Sizes: M-40, L-42, XL-44 (presentation only, no cart UI) */}
        <div className="mt-4 border-t border-[var(--line)] pt-3.5">
          <p className="linflax-eyebrow text-[var(--muted)]">Available Sizes</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <span
                key={size}
                className="border border-[var(--line)] bg-[var(--ivory)] px-3 py-1 tabular-nums text-[12px] font-medium tracking-[0.06em] text-[var(--ink)]"
              >
                {size}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ShopPage() {
  const [products, setProducts] = useState<ShopProduct[]>(SHOP_PRODUCTS);
  const [loading, setLoading] = useState(false);

  const [selectedSegment, setSelectedSegment] = useState<ShopSegment | 'All'>('All');
  const [selectedColours, setSelectedColours] = useState<ShopColour[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<ShopSize[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchShopProducts({
      segment: selectedSegment === 'All' ? undefined : selectedSegment,
      colours: selectedColours.length > 0 ? selectedColours : undefined,
      sizes: selectedSizes.length > 0 ? selectedSizes : undefined,
    })
      .then((list) => {
        if (active) setProducts(list);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedSegment, selectedColours, selectedSizes]);

  const toggleColour = (colour: ShopColour) => {
    setSelectedColours((prev) =>
      prev.includes(colour) ? prev.filter((c) => c !== colour) : [...prev, colour],
    );
  };

  const toggleSize = (size: ShopSize) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size],
    );
  };

  const clearFilters = () => {
    setSelectedSegment('All');
    setSelectedColours([]);
    setSelectedSizes([]);
  };

  const hasActiveFilters =
    selectedSegment !== 'All' || selectedColours.length > 0 || selectedSizes.length > 0;

  const groupedBySegment = useMemo(() => {
    return SHOP_SEGMENTS.map((seg) => ({
      ...seg,
      items: products.filter((p) => p.segment === seg.key),
    })).filter((group) => group.items.length > 0);
  }, [products]);

  const filterPanelContent = (
    <div className="space-y-6">
      {/* Segment Filter */}
      <div>
        <h2 className="linflax-eyebrow text-[var(--olive-dark)]">Collection Segment</h2>
        <div className="mt-3 flex flex-col gap-1.5">
          {(['All', 'Essential', 'Signature', 'Prestige'] as const).map((seg) => {
            const active = selectedSegment === seg;
            return (
              <button
                key={seg}
                type="button"
                onClick={() => setSelectedSegment(seg)}
                aria-pressed={active}
                className={`flex items-center justify-between border px-3.5 py-2 text-left text-[13px] transition-colors ${
                  active
                    ? 'border-[var(--olive-dark)] bg-[var(--olive-dark)] font-medium text-[var(--white)]'
                    : 'border-[var(--line)] bg-[var(--white)] text-[var(--ink)] hover:border-[var(--olive)]'
                }`}
              >
                <span>{seg === 'All' ? 'All Segments' : seg}</span>
                {active && <Check className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Shop by Colour */}
      <div className="border-t border-[var(--line)] pt-5">
        <h2 className="linflax-eyebrow text-[var(--olive-dark)]">Shop by Colour</h2>
        <ul className="mt-3.5 space-y-2">
          {SHOP_COLOURS.map(({ name, hex }) => {
            const checked = selectedColours.includes(name);
            return (
              <li key={name}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggleColour(name)}
                  className="group flex w-full items-center justify-between py-1 text-left text-[13px] text-[var(--ink)]"
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-5 w-5 items-center justify-center rounded-full border transition-transform ${
                        checked
                          ? 'scale-105 border-[var(--olive-dark)] p-[2px]'
                          : 'border-[var(--line)] group-hover:border-[var(--olive)]'
                      }`}
                    >
                      <span
                        className="block h-full w-full rounded-full"
                        style={{ backgroundColor: hex }}
                      />
                    </span>
                    <span className={checked ? 'font-semibold text-[var(--olive-dark)]' : ''}>
                      {name}
                    </span>
                  </span>
                  <span
                    className={`inline-flex h-4 w-4 items-center justify-center border text-[10px] ${
                      checked
                        ? 'border-[var(--olive-dark)] bg-[var(--olive-dark)] text-[var(--white)]'
                        : 'border-[var(--line)] bg-[var(--white)]'
                    }`}
                  >
                    {checked && <Check className="h-3 w-3 stroke-[2.2]" aria-hidden="true" />}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Size Filter: M-40, L-42, XL-44 */}
      <div className="border-t border-[var(--line)] pt-5">
        <h2 className="linflax-eyebrow text-[var(--olive-dark)]">Size</h2>
        <div className="mt-3.5 grid grid-cols-3 gap-2">
          {SHOP_SIZES.map((size) => {
            const active = selectedSizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                aria-pressed={active}
                onClick={() => toggleSize(size)}
                className={`border py-2 text-center tabular-nums text-[12px] font-medium tracking-[0.06em] transition-colors ${
                  active
                    ? 'border-[var(--olive-dark)] bg-[var(--olive-dark)] text-[var(--white)]'
                    : 'border-[var(--line)] bg-[var(--white)] text-[var(--ink)] hover:border-[var(--olive-dark)]'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {hasActiveFilters && (
        <div className="border-t border-[var(--line)] pt-5">
          <button
            type="button"
            onClick={clearFilters}
            className="w-full border border-[var(--olive-dark)] px-4 py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[var(--olive-dark)] transition-colors hover:bg-[var(--olive-dark)] hover:text-[var(--white)]"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-[var(--ivory)]">
      {/* Page Header Band */}
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-10 md:py-14">
        <div className="linflax-container">
          <p className="linflax-eyebrow text-[var(--olive)]">Pure Flax Tailoring</p>
          <h1 className="mt-2.5 font-serif-editorial text-[clamp(2.25rem,4.2vw,3.5rem)] font-normal italic leading-[1.08] text-[var(--ink)]">
            The Linen Collection
          </h1>
          <p className="mt-3 max-w-[580px] text-[15px] leading-[1.75] text-[var(--muted)]">
            Explore our three signature expressions of 100% lab-tested pure flax—Essential,
            Signature, and Prestige—tailored across sizes M-40, L-42, and XL-44.
          </p>
        </div>
      </section>

      {/* Main Sidebar + Segmented Catalog Layout */}
      <section className="linflax-section">
        <div className="linflax-container">
          {/* Mobile Filter Toggle */}
          <div className="mb-6 flex items-center justify-between border-b border-[var(--line)] pb-4 min-[961px]:hidden">
            <p className="text-[13px] text-[var(--muted)]">
              Showing <span className="tabular-nums font-medium text-[var(--ink)]">{products.length}</span>{' '}
              {products.length === 1 ? 'shirt' : 'shirts'}
            </p>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 border border-[var(--line)] bg-[var(--white)] px-4 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--ink)]"
            >
              {mobileFiltersOpen ? (
                <>
                  <X className="h-3.5 w-3.5" />
                  <span>Hide Filters</span>
                </>
              ) : (
                <>
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>Filter by Colour &amp; Size</span>
                </>
              )}
            </button>
          </div>

          {mobileFiltersOpen && (
            <div className="mb-8 border border-[var(--line)] bg-[var(--paper)]/60 p-5 min-[961px]:hidden">
              {filterPanelContent}
            </div>
          )}

          <div className="grid grid-cols-1 gap-10 min-[961px]:grid-cols-[256px_1fr] min-[1101px]:gap-14">
            {/* Desktop Left Sidebar Filter */}
            <aside aria-label="Filter collection" className="hidden min-[961px]:block">
              <div className="sticky top-[96px] border border-[var(--line)] bg-[var(--paper)]/55 p-5">
                {filterPanelContent}
              </div>
            </aside>

            {/* Right: 3 Segments (Essential, Signature, Prestige) */}
            <div className="min-w-0">
              <div className="mb-7 hidden items-center justify-between border-b border-[var(--line)] pb-3.5 min-[961px]:flex">
                <p className="text-[13px] text-[var(--muted)]">
                  {loading
                    ? 'Updating collection…'
                    : `Showing ${products.length} ${products.length === 1 ? 'garment' : 'garments'} across ${groupedBySegment.length} ${groupedBySegment.length === 1 ? 'segment' : 'segments'}`}
                </p>
                <p className="linflax-eyebrow text-[var(--olive)]">
                  Lab Tested · Pure European Flax
                </p>
              </div>

              {groupedBySegment.length === 0 ? (
                <div className="border border-[var(--line)] bg-[var(--paper)]/55 p-10 text-center">
                  <p className="font-serif-editorial text-[26px] italic text-[var(--ink)]">
                    No shirts match your current filter selection.
                  </p>
                  <p className="mt-2 text-[14px] text-[var(--muted)]">
                    Try clearing one of the selected colours or segments to view the full linen
                    collection.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 bg-[var(--olive-dark)] px-6 py-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--white)] transition-colors hover:bg-[var(--ink)]"
                  >
                    View All Shirts
                  </button>
                </div>
              ) : (
                <div className="space-y-12">
                  {groupedBySegment.map((segmentGroup) => (
                    <section
                      key={segmentGroup.key}
                      aria-labelledby={`segment-${segmentGroup.key.toLowerCase()}`}
                    >
                      <div className="border-b border-[var(--line)] pb-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-3">
                          <h2
                            id={`segment-${segmentGroup.key.toLowerCase()}`}
                            className="font-serif-editorial text-[clamp(1.8rem,2.9vw,2.5rem)] font-normal text-[var(--ink)]"
                          >
                            {segmentGroup.key}
                          </h2>
                          <span className="linflax-eyebrow text-[var(--olive)]">
                            {segmentGroup.subtitle}
                          </span>
                        </div>
                        <p className="mt-1.5 max-w-[640px] text-[14px] leading-[1.68] text-[var(--muted)]">
                          {segmentGroup.tagline}
                        </p>
                      </div>

                      <div className="mt-6 grid grid-cols-1 gap-7 min-[561px]:grid-cols-2">
                        {segmentGroup.items.map((product) => (
                          <ShopProductCard key={product.id} product={product} />
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
