import { PRODUCTS } from '@/src/data/mockCatalog';
import { useStore } from '@/src/store/useStore';
import { ProductCard } from '@/src/components/ui/ProductCard';
import type { CategorySlug } from '@/src/types/storefront';

const FILTER_TABS: { label: string; value: CategorySlug | 'all' }[] = [
  { label: 'All Bestsellers', value: 'all' },
  { label: 'Flowers', value: 'flowers' },
  { label: 'Chocolates', value: 'chocolates' },
  { label: 'Perfumes', value: 'perfumes' },
  { label: 'Watches', value: 'watches' },
  { label: 'Handmade', value: 'handmade-gifts' },
  { label: 'Hampers', value: 'gift-hampers' },
];

export function BestsellersSection() {
  const activeFilter = useStore((state) => state.activeCategoryFilter);
  const setActiveFilter = useStore((state) => state.setActiveCategoryFilter);
  const setQuickViewProduct = useStore((state) => state.setQuickViewProduct);

  const filtered =
    activeFilter === 'all'
      ? PRODUCTS.filter((p) => p.isBestSeller || p.rating >= 4.9).slice(0, 4)
      : PRODUCTS.filter((p) => p.category === activeFilter);

  const displayProducts = filtered.length > 0 ? filtered : PRODUCTS.slice(0, 4);

  return (
    <section
      id="bestsellers"
      className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-primary">Most Loved in Bangladesh</p>
          <h2 className="mt-1 font-serif text-[26px] font-semibold text-charcoal sm:text-[36px]">
            Best-Selling Gifts
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter bestsellers by category"
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(tab.value)}
                className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-charcoal text-cream'
                    : 'bg-surface-container text-on-surface-variant hover:bg-blush-pink hover:text-charcoal'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {displayProducts.map((product) => (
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
