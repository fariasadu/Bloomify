import { CheckCircle2, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '@/src/data/mockCatalog';
import { formatBdt } from '@/src/lib/formatters';
import { useStore } from '@/src/store/useStore';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { ResilientImage } from '@/src/components/ui/ResilientImage';
import { Rating } from '@/src/components/ui/Rating';

export function GiftHampersSection() {
  const addToCart = useStore((state) => state.addToCart);
  const setQuickViewProduct = useStore((state) => state.setQuickViewProduct);

  const hampers = PRODUCTS.filter((p) => p.isHamper);

  return (
    <section
      id="hampers"
      className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-primary">Effortless Elegance</p>
          <h2 className="mt-1 font-serif text-[26px] font-semibold text-charcoal sm:text-[36px]">
            Ready-Made Gift Hampers
          </h2>
        </div>
        <p className="max-w-md text-sm text-on-surface-variant">
          Harmoniously curated sets that unlock free delivery across Bangladesh.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {hampers.map((hamper) => (
          <Card
            key={hamper.id}
            tone="elevated"
            interactive
            className="group flex flex-col overflow-hidden p-4"
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(hamper)}
              className="aspect-[4/3] w-full overflow-hidden rounded-md bg-surface-container text-left"
              aria-label={`Inspect ${hamper.name}`}
            >
              <ResilientImage
                src={hamper.image}
                alt={hamper.imageAlt}
                className="h-full w-full"
                imgClassName="group-hover:scale-[1.04]"
              />
            </button>

            <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-secondary">
                    {hamper.freshNote ?? 'Complimentary Delivery'}
                  </span>
                  <Rating value={hamper.rating} count={hamper.reviewCount} />
                </div>

                <h3 className="mt-2 font-serif text-xl font-semibold text-charcoal">
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(hamper)}
                    className="text-left hover:text-primary transition-colors"
                  >
                    {hamper.name}
                  </button>
                </h3>

                {hamper.includedItems && (
                  <ul className="mt-3 space-y-1.5 border-t border-outline-variant/60 pt-3 text-xs text-on-surface-variant">
                    {hamper.includedItems.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-secondary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-outline-variant/60 pt-3.5">
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-semibold text-charcoal tabular-nums">
                    {formatBdt(hamper.priceBdt)}
                  </span>
                  {hamper.compareAtBdt && (
                    <span className="text-xs text-on-surface-variant line-through tabular-nums">
                      {formatBdt(hamper.compareAtBdt)}
                    </span>
                  )}
                </div>

                <Button
                  size="sm"
                  leftIcon={<ShoppingBag className="h-3.5 w-3.5" />}
                  onClick={() => addToCart(hamper, 1)}
                >
                  Add Hamper
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
