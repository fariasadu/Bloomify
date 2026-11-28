import {
  Flower2,
  Gem,
  Gift,
  HeartHandshake,
  Sparkles,
  Watch,
} from 'lucide-react';
import { CATEGORIES } from '@/src/data/mockCatalog';
import { useStore } from '@/src/store/useStore';
import { Card } from '@/src/components/ui/Card';
import { ResilientImage } from '@/src/components/ui/ResilientImage';
import type { CategorySlug } from '@/src/types/storefront';

function CategoryEmblem({ slug }: { slug: CategorySlug }) {
  switch (slug) {
    case 'teddy-bears':
      return <HeartHandshake className="h-7 w-7 text-primary" strokeWidth={1.5} />;
    case 'jewelry':
      return <Gem className="h-7 w-7 text-primary" strokeWidth={1.5} />;
    case 'handmade-gifts':
      return <Sparkles className="h-7 w-7 text-secondary" strokeWidth={1.5} />;
    case 'watches':
      return <Watch className="h-7 w-7 text-primary" strokeWidth={1.5} />;
    case 'gift-hampers':
      return <Gift className="h-7 w-7 text-primary" strokeWidth={1.5} />;
    default:
      return <Flower2 className="h-7 w-7 text-primary" strokeWidth={1.5} />;
  }
}

export function CategoryGrid() {
  const setActiveCategoryFilter = useStore((state) => state.setActiveCategoryFilter);

  const handleSelectCategory = (slug: CategorySlug) => {
    setActiveCategoryFilter(slug);
    document.getElementById('bestsellers')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="categories"
      className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-primary">Curated Collections</p>
          <h2 className="mt-1 font-serif text-[26px] font-semibold text-charcoal sm:text-[36px]">
            Shop by Category
          </h2>
        </div>
        <p className="max-w-md text-sm text-on-surface-variant">
          From morning-harvest blooms to fine fragrances and heirloom keepsakes.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6">
        {CATEGORIES.map((category) => (
          <button
            key={category.slug}
            type="button"
            onClick={() => handleSelectCategory(category.slug)}
            className="text-left focus-visible:rounded-lg"
          >
            <Card
              tone="elevated"
              interactive
              className="group flex h-full flex-col overflow-hidden p-3"
            >
              <div
                className={`aspect-[4/3] w-full overflow-hidden rounded-md ${
                  category.accentTone === 'blush'
                    ? 'bg-blush-pink'
                    : category.accentTone === 'sage'
                      ? 'bg-secondary-container/70'
                      : 'bg-surface-container'
                }`}
              >
                {category.image ? (
                  <ResilientImage
                    src={category.image}
                    alt={`${category.name} collection`}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/85 shadow-xs transition-transform duration-200 group-hover:scale-105">
                      <CategoryEmblem slug={category.slug} />
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-3 px-1">
                <h3 className="font-serif text-base font-semibold text-charcoal group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="mt-0.5 text-xs text-on-surface-variant truncate">
                  {category.tagline} ·{' '}
                  <span className="tabular-nums">{category.itemCount}</span>
                </p>
              </div>
            </Card>
          </button>
        ))}
      </div>
    </section>
  );
}
