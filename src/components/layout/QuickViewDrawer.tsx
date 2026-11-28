import { CheckCircle2, Heart, ShoppingBag, Truck } from 'lucide-react';
import { useStore } from '@/src/store/useStore';
import { formatBdt } from '@/src/lib/formatters';
import { Drawer } from '@/src/components/ui/Drawer';
import { Button } from '@/src/components/ui/Button';
import { Rating } from '@/src/components/ui/Rating';
import { ResilientImage } from '@/src/components/ui/ResilientImage';

export function QuickViewDrawer() {
  const product = useStore((state) => state.quickViewProduct);
  const deliveryZone = useStore((state) => state.deliveryZone);
  const wishlistIds = useStore((state) => state.wishlistIds);
  const setQuickViewProduct = useStore((state) => state.setQuickViewProduct);
  const setDeliveryZone = useStore((state) => state.setDeliveryZone);
  const addToCart = useStore((state) => state.addToCart);
  const toggleWishlist = useStore((state) => state.toggleWishlist);

  const isWishlisted = product ? wishlistIds.includes(product.id) : false;

  return (
    <Drawer
      open={Boolean(product)}
      onClose={() => setQuickViewProduct(null)}
      title={product?.name ?? 'Gift Details'}
      subtitle={product ? `${product.categoryLabel} · ${product.subtitle}` : undefined}
      footer={
        product ? (
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => toggleWishlist(product.id, product.name)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            >
              <Heart
                className={`h-4 w-4 ${
                  isWishlisted ? 'fill-primary text-primary' : 'text-charcoal'
                }`}
              />
            </Button>
            <Button
              fullWidth
              size="lg"
              leftIcon={<ShoppingBag className="h-4 w-4" />}
              onClick={() => {
                addToCart(product, 1);
                setQuickViewProduct(null);
              }}
            >
              Add to Bag · {formatBdt(product.priceBdt)}
            </Button>
          </div>
        ) : undefined
      }
    >
      {product && (
        <div className="space-y-5">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-surface-container">
            <ResilientImage
              src={product.image}
              alt={product.imageAlt}
              className="h-full w-full"
            />
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-2xl font-semibold text-charcoal tabular-nums">
                {formatBdt(product.priceBdt)}
              </span>
              {product.compareAtBdt && (
                <span className="text-sm text-on-surface-variant line-through tabular-nums">
                  {formatBdt(product.compareAtBdt)}
                </span>
              )}
            </div>
            <Rating value={product.rating} count={product.reviewCount} size="md" />
          </div>

          <p className="text-sm leading-relaxed text-on-surface-variant">
            {product.description}
          </p>

          {product.includedItems && product.includedItems.length > 0 && (
            <div className="rounded-lg bg-white p-4 border border-outline-variant/80">
              <h3 className="font-serif text-sm font-semibold text-charcoal mb-2.5">
                What’s inside this hamper
              </h3>
              <ul className="space-y-1.5 text-xs text-on-surface-variant">
                {product.includedItems.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-secondary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Bangladesh Delivery Estimate */}
          <div className="rounded-lg bg-blush-pink p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-charcoal">
              <Truck className="h-4 w-4 text-primary shrink-0" />
              <span>Delivery Estimate</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDeliveryZone('inside-dhaka')}
                className={`min-h-[38px] rounded-md px-2.5 text-xs font-medium transition-colors ${
                  deliveryZone === 'inside-dhaka'
                    ? 'bg-white text-charcoal shadow-xs'
                    : 'text-on-surface-variant hover:text-charcoal'
                }`}
              >
                Inside Dhaka (৳70)
              </button>
              <button
                type="button"
                onClick={() => setDeliveryZone('outside-dhaka')}
                className={`min-h-[38px] rounded-md px-2.5 text-xs font-medium transition-colors ${
                  deliveryZone === 'outside-dhaka'
                    ? 'bg-white text-charcoal shadow-xs'
                    : 'text-on-surface-variant hover:text-charcoal'
                }`}
              >
                Outside Dhaka (৳130)
              </button>
            </div>

            <p className="text-xs text-on-surface-variant leading-relaxed">
              {product.priceBdt >= 1000
                ? 'Qualifies for complimentary delivery across Bangladesh.'
                : deliveryZone === 'inside-dhaka'
                  ? '৳70 rider delivery inside Dhaka (free over ৳1,000).'
                  : '৳130 nationwide courier delivery (free over ৳1,000).'}
              {product.sameDayEligible &&
                deliveryZone === 'inside-dhaka' &&
                ' Eligible for same-day arrival before 4 PM.'}
            </p>
          </div>
        </div>
      )}
    </Drawer>
  );
}
