import { OCCASIONS, PRODUCTS } from '@/src/data/mockCatalog';
import { formatBdt } from '@/src/lib/formatters';
import { useStore } from '@/src/store/useStore';
import { ProductCard } from '@/src/components/ui/ProductCard';

export function OccasionSection() {
  const activeOccasion = useStore((state) => state.activeOccasionFilter);
  const setActiveOccasion = useStore((state) => state.setActiveOccasionFilter);
  const setQuickViewProduct = useStore((state) => state.setQuickViewProduct);

  const selectedOccasion =
    OCCASIONS.find((o) => o.slug === activeOccasion) ?? OCCASIONS[0];

  const matchingProducts = PRODUCTS.filter((p) =>
    p.occasions.includes(activeOccasion)
  ).slice(0, 4);

  return (
    <section
      id="occasions"
      className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-primary">Every Milestone</p>
          <h2 className="mt-1 font-serif text-[26px] font-semibold text-charcoal sm:text-[36px]">
            Shop by Occasion
          </h2>
        </div>

        <p className="max-w-md text-sm text-on-surface-variant">
          {selectedOccasion.caption} · Starting at{' '}
          <span className="font-semibold text-charcoal tabular-nums">
            {formatBdt(selectedOccasion.startingBdt)}
          </span>
        </p>
      </div>

      {/* Interactive Occasion Selector Tabs */}
      <div
        role="tablist"
        aria-label="Gift occasions"
        className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
      >
        {OCCASIONS.map((occasion) => {
          const isActive = occasion.slug === activeOccasion;
          return (
            <button
              key={occasion.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveOccasion(occasion.slug)}
              className={`min-h-[42px] rounded-full px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                isActive
                  ? 'bg-primary text-on-primary shadow-xs'
                  : 'bg-white text-charcoal border border-outline-variant hover:border-primary hover:text-primary'
              }`}
            >
              {occasion.name}
            </button>
          );
        })}
      </div>

      {/* Matching Occasion Gifts */}
      <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {matchingProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={setQuickViewProduct}
          />
        ))}
      </div>
    </section>
  );
}
