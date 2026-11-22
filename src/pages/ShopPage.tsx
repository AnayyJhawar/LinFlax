import { useEffect, useMemo, useState } from 'react';
import { Check, SlidersHorizontal, X } from 'lucide-react';
import {
  SHOP_COLOURS,
  SHOP_PRODUCTS,
  SHOP_SEGMENTS,
  SHOP_SIZES,
} from '../data/catalog.ts';
import { fetchShopProducts } from '../lib/api.ts';
import type { ShopColour, ShopProduct, ShopSegment, ShopSize } from '../types/product.ts';
import { EditorialImage } from '../components/EditorialImage.tsx';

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
    <div className="space-y-8">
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
                className={`flex items-center justify-between border px-3.5 py-2.5 text-left text-[13px] transition-colors ${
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
      <div className="border-t border-[var(--line)] pt-7">
        <h2 className="linflax-eyebrow text-[var(--olive-dark)]">Shop by Colour</h2>
        <ul className="mt-4 space-y-2.5">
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
      <div className="border-t border-[var(--line)] pt-7">
        <h2 className="linflax-eyebrow text-[var(--olive-dark)]">Size</h2>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {SHOP_SIZES.map((size) => {
            const active = selectedSizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                aria-pressed={active}
                onClick={() => toggleSize(size)}
                className={`border py-2.5 text-center tabular-nums text-[12px] font-medium tracking-[0.06em] transition-colors ${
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
        <div className="border-t border-[var(--line)] pt-6">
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
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 md:py-20">
        <div className="linflax-container">
          <p className="linflax-eyebrow text-[var(--olive)]">Pure Flax Tailoring</p>
          <h1 className="mt-3 font-serif-editorial text-[clamp(2.35rem,4.4vw,3.75rem)] font-normal italic leading-[1.08] text-[var(--ink)]">
            The Linen Collection
          </h1>
          <p className="mt-4 max-w-[580px] text-[15px] leading-[1.78] text-[var(--muted)]">
            Explore our three signature expressions of 100% lab-tested pure flax—Essential,
            Signature, and Prestige—tailored across sizes M-40, L-42, and XL-44.
          </p>
        </div>
      </section>

      {/* Main Sidebar + Segmented Catalog Layout */}
      <section className="py-12 md:py-16">
        <div className="linflax-container">
          {/* Mobile Filter Toggle */}
          <div className="mb-8 flex items-center justify-between border-b border-[var(--line)] pb-4 min-[961px]:hidden">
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
            <div className="mb-10 border border-[var(--line)] bg-[var(--paper)]/60 p-6 min-[961px]:hidden">
              {filterPanelContent}
            </div>
          )}

          <div className="grid grid-cols-1 gap-12 min-[961px]:grid-cols-[260px_1fr] min-[1101px]:gap-16">
            {/* Desktop Left Sidebar Filter */}
            <aside
              aria-label="Filter collection"
              className="hidden min-[961px]:block"
            >
              <div className="sticky top-[104px] border border-[var(--line)] bg-[var(--paper)]/55 p-6">
                {filterPanelContent}
              </div>
            </aside>

            {/* Right: 3 Segments (Essential, Signature, Prestige) */}
            <div className="min-w-0">
              <div className="mb-8 hidden items-center justify-between border-b border-[var(--line)] pb-4 min-[961px]:flex">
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
                <div className="border border-[var(--line)] bg-[var(--paper)]/55 p-12 text-center">
                  <p className="font-serif-editorial text-[28px] italic text-[var(--ink)]">
                    No shirts match your current filter selection.
                  </p>
                  <p className="mt-2 text-[14px] text-[var(--muted)]">
                    Try clearing one of the selected colours or segments to view the full linen
                    collection.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-6 bg-[var(--olive-dark)] px-6 py-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--white)] transition-colors hover:bg-[var(--ink)]"
                  >
                    View All Shirts
                  </button>
                </div>
              ) : (
                <div className="space-y-16">
                  {groupedBySegment.map((segmentGroup) => (
                    <section
                      key={segmentGroup.key}
                      aria-labelledby={`segment-${segmentGroup.key.toLowerCase()}`}
                    >
                      <div className="border-b border-[var(--line)] pb-5">
                        <div className="flex flex-wrap items-baseline justify-between gap-3">
                          <h2
                            id={`segment-${segmentGroup.key.toLowerCase()}`}
                            className="font-serif-editorial text-[clamp(1.85rem,3vw,2.6rem)] font-normal text-[var(--ink)]"
                          >
                            {segmentGroup.key}
                          </h2>
                          <span className="linflax-eyebrow text-[var(--olive)]">
                            {segmentGroup.subtitle}
                          </span>
                        </div>
                        <p className="mt-2 max-w-[640px] text-[14px] leading-[1.7] text-[var(--muted)]">
                          {segmentGroup.description}
                        </p>
                      </div>

                      <div className="mt-8 grid grid-cols-1 gap-8 min-[561px]:grid-cols-2">
                        {segmentGroup.items.map((product) => (
                          <article
                            key={product.id}
                            className="flex flex-col border border-[var(--line)] bg-[var(--white)]"
                          >
                            <div className="aspect-[3/4] w-full overflow-hidden bg-[var(--paper)]">
                              <EditorialImage
                                src={product.imageUrl}
                                alt={`${product.name} pure flax linen shirt`}
                                fallbackLabel={product.name}
                                className="h-full w-full object-cover object-top"
                              />
                            </div>

                            <div className="flex flex-1 flex-col p-6">
                              {/* Unboxed metadata with typographic separators */}
                              <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--olive)]">
                                <span>{product.segment}</span>
                                <span aria-hidden="true">·</span>
                                <span>{product.leaSpec}</span>
                                <span aria-hidden="true">·</span>
                                <span className="tabular-nums">{product.gsmSpec}</span>
                              </div>

                              <h3 className="mt-2 font-serif-editorial text-[26px] font-medium leading-tight text-[var(--ink)]">
                                {product.name}
                              </h3>

                              <div className="mt-2.5 flex items-center gap-2.5 text-[13px] text-[var(--ink)]">
                                <span
                                  className="inline-block h-3.5 w-3.5 rounded-full border border-[var(--line)]"
                                  style={{ backgroundColor: product.colourHex }}
                                />
                                <span>{product.colour}</span>
                              </div>

                              <p className="mt-3 flex-1 text-[14px] leading-[1.7] text-[var(--muted)]">
                                {product.description}
                              </p>

                              {/* Available Sizes: M-40, L-42, XL-44 (presentation only, no cart UI) */}
                              <div className="mt-5 border-t border-[var(--line)] pt-4">
                                <p className="linflax-eyebrow text-[var(--muted)]">
                                  Available Sizes
                                </p>
                                <div className="mt-2.5 flex flex-wrap gap-2">
                                  {product.sizes.map((size) => (
                                    <span
                                      key={size}
                                      className="border border-[var(--line)] bg-[var(--ivory)] px-3 py-1.5 tabular-nums text-[12px] font-medium tracking-[0.06em] text-[var(--ink)]"
                                    >
                                      {size}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </article>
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
