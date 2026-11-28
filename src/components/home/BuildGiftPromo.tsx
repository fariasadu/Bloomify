import { ArrowRight, Check, Gift } from 'lucide-react';
import { CUSTOM_ATELIER_IMAGE, PRODUCTS } from '@/src/data/mockCatalog';
import { formatBdt } from '@/src/lib/formatters';
import { useStore } from '@/src/store/useStore';
import { Button } from '@/src/components/ui/Button';
import { ResilientImage } from '@/src/components/ui/ResilientImage';

const BUILDER_STEPS = [
  '01. Select fresh flowers & foliage',
  '02. Pair with Belgian chocolates or plush',
  '03. Add perfume, jewelry, or wristwatch',
  '04. Choose linen box, ribbon & wax-sealed card',
];

export function BuildGiftPromo() {
  const addToCart = useStore((state) => state.addToCart);
  const showToast = useStore((state) => state.showToast);

  const featuredCustomBox = PRODUCTS.find((p) => p.id === 'prod-atelier-rose-note');

  return (
    <section
      id="build-your-gift"
      className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="overflow-hidden rounded-xl border border-outline-variant/80 bg-blush-pink p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Photograph */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-lg bg-white p-2 shadow-[var(--shadow-card)]">
              <ResilientImage
                src={CUSTOM_ATELIER_IMAGE}
                alt="Custom Bloomify gift box with blush roses, chocolate bar, silk ribbons, and wax-sealed calligraphy note"
                className="h-full w-full rounded-md"
              />
            </div>
          </div>

          {/* Copy & Interactive Preview */}
          <div className="space-y-5 lg:col-span-6">
            <p className="text-xs font-medium text-primary">
              Signature Bloomify Experience
            </p>
            <h2 className="font-serif text-[28px] font-semibold leading-tight text-charcoal sm:text-[38px]">
              Build Your Own Personalized Gift Box
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-on-surface-variant">
              Combine fresh flowers, artisanal chocolates, perfumes, watches, and
              handwritten cards into one cohesive keepsake box—styled to your story and
              wrapped in silk ribbon.
            </p>

            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 pt-1">
              {BUILDER_STEPS.map((step) => (
                <li
                  key={step}
                  className="flex items-start gap-2 rounded-md bg-white/80 px-3.5 py-2.5 text-xs font-medium text-charcoal"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-secondary" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                size="lg"
                leftIcon={<Gift className="h-4 w-4" />}
                onClick={() =>
                  showToast(
                    'Interactive 7-step Gift Builder Studio launches in Phase 5. Preview our signature curated box below!'
                  )
                }
              >
                Create Your Own Gift
              </Button>

              {featuredCustomBox && (
                <Button
                  variant="outline"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => addToCart(featuredCustomBox, 1)}
                >
                  Order Sample Box · {formatBdt(featuredCustomBox.priceBdt)}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
