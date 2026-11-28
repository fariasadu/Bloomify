import { Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '@/src/types/storefront';
import { formatBdt } from '@/src/lib/formatters';
import { useStore } from '@/src/store/useStore';
import { Card } from '@/src/components/ui/Card';
import { Rating } from '@/src/components/ui/Rating';
import { ResilientImage } from '@/src/components/ui/ResilientImage';
import { Button } from '@/src/components/ui/Button';

export interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const addToCart = useStore((state) => state.addToCart);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const wishlistIds = useStore((state) => state.wishlistIds);
  const isWishlisted = wishlistIds.includes(product.id);

  return (
    <Card
      tone="elevated"
      interactive
      className="group flex h-full flex-col overflow-hidden p-3"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-surface-container">
        <button
          type="button"
          onClick={() => onQuickView?.(product)}
          className="block h-full w-full text-left"
          aria-label={`View details for ${product.name}`}
        >
          <ResilientImage
            src={product.image}
            alt={product.imageAlt}
            fallbackLabel={product.name}
            className="h-full w-full"
            imgClassName="group-hover:scale-[1.04]"
          />
        </button>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={isWishlisted}
          className="absolute right-2.5 top-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-white/92 text-charcoal shadow-sm backdrop-blur-xs transition-transform duration-200 hover:scale-105"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isWishlisted ? 'fill-primary text-primary' : 'text-charcoal'
            }`}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 px-1.5 pb-1.5 pt-3.5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs text-on-surface-variant">
            <span>{product.categoryLabel}</span>
            {product.freshNote && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-secondary font-medium">{product.freshNote}</span>
              </>
            )}
          </div>

          <h3 className="font-serif text-[17px] font-semibold leading-snug text-charcoal line-clamp-2">
            <button
              type="button"
              onClick={() => onQuickView?.(product)}
              className="text-left hover:text-primary transition-colors"
            >
              {product.name}
            </button>
          </h3>

          <Rating value={product.rating} count={product.reviewCount} />
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-outline-variant/60">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold text-charcoal tabular-nums">
              {formatBdt(product.priceBdt)}
            </span>
            {product.compareAtBdt && (
              <span className="text-xs text-on-surface-variant line-through tabular-nums">
                {formatBdt(product.compareAtBdt)}
              </span>
            )}
          </div>

          <Button
            variant="soft"
            size="sm"
            onClick={() => addToCart(product, 1)}
            leftIcon={<ShoppingBag className="h-3.5 w-3.5" />}
            aria-label={`Add ${product.name} to bag`}
          >
            Add to Bag
          </Button>
        </div>
      </div>
    </Card>
  );
}
