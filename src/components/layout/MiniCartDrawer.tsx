import { Minus, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react';
import { useStore } from '@/src/store/useStore';
import {
  amountRemainingForFreeDelivery,
  calculateDeliveryFee,
  formatBdt,
  freeDeliveryProgressPercent,
} from '@/src/lib/formatters';
import { Drawer } from '@/src/components/ui/Drawer';
import { Button } from '@/src/components/ui/Button';
import { ResilientImage } from '@/src/components/ui/ResilientImage';

export function MiniCartDrawer() {
  const cart = useStore((state) => state.cart);
  const isCartOpen = useStore((state) => state.isCartOpen);
  const deliveryZone = useStore((state) => state.deliveryZone);
  const setCartOpen = useStore((state) => state.setCartOpen);
  const setDeliveryZone = useStore((state) => state.setDeliveryZone);
  const updateQuantity = useStore((state) => state.updateQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const showToast = useStore((state) => state.showToast);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.priceBdt * item.quantity,
    0
  );
  const deliveryFee = calculateDeliveryFee(subtotal, deliveryZone);
  const total = subtotal + deliveryFee;
  const remaining = amountRemainingForFreeDelivery(subtotal);
  const progress = freeDeliveryProgressPercent(subtotal);

  return (
    <Drawer
      open={isCartOpen}
      onClose={() => setCartOpen(false)}
      title="Your Gift Bag"
      subtitle="Free delivery across Bangladesh on orders over ৳1,000"
      footer={
        cart.length > 0 ? (
          <div className="space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-on-surface-variant">
                <span>Subtotal</span>
                <span className="font-medium text-charcoal tabular-nums">
                  {formatBdt(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-on-surface-variant">
                <span>
                  Delivery ({deliveryZone === 'inside-dhaka' ? 'Inside Dhaka' : 'Outside Dhaka'})
                </span>
                <span className="font-medium text-charcoal tabular-nums">
                  {deliveryFee === 0 ? (
                    <span className="text-secondary font-semibold">Free</span>
                  ) : (
                    formatBdt(deliveryFee)
                  )}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-outline-variant pt-2 text-base font-semibold text-charcoal">
                <span>Total</span>
                <span className="tabular-nums">{formatBdt(total)}</span>
              </div>
            </div>

            <Button
              fullWidth
              size="lg"
              onClick={() => {
                setCartOpen(false);
                showToast(
                  `Bag ready (${formatBdt(total)}). Full BD checkout & bKash/Nagad arrive in Phase 4.`
                );
              }}
            >
              Proceed to Checkout · {formatBdt(total)}
            </Button>
          </div>
        ) : undefined
      }
    >
      {/* Free Delivery Progress Bar */}
      <div className="rounded-lg bg-blush-pink p-4">
        <div className="flex items-center gap-2 text-xs font-medium text-charcoal">
          <Truck className="h-4 w-4 text-primary shrink-0" />
          {remaining > 0 ? (
            <span>
              Add{' '}
              <strong className="font-semibold text-primary tabular-nums">
                {formatBdt(remaining)}
              </strong>{' '}
              more for free delivery
            </span>
          ) : (
            <span className="text-secondary font-semibold">
              Complimentary Bangladesh delivery unlocked
            </span>
          )}
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Delivery Zone Switcher */}
      <div className="mt-4">
        <p className="mb-2 text-xs font-medium text-on-surface-variant">
          Estimate delivery charge
        </p>
        <div className="grid grid-cols-2 gap-2 rounded-lg bg-surface-container p-1">
          <button
            type="button"
            onClick={() => setDeliveryZone('inside-dhaka')}
            className={`min-h-[40px] rounded-md px-3 text-xs font-medium transition-colors ${
              deliveryZone === 'inside-dhaka'
                ? 'bg-white text-charcoal shadow-xs'
                : 'text-on-surface-variant hover:text-charcoal'
            }`}
          >
            Inside Dhaka · ৳70
          </button>
          <button
            type="button"
            onClick={() => setDeliveryZone('outside-dhaka')}
            className={`min-h-[40px] rounded-md px-3 text-xs font-medium transition-colors ${
              deliveryZone === 'outside-dhaka'
                ? 'bg-white text-charcoal shadow-xs'
                : 'text-on-surface-variant hover:text-charcoal'
            }`}
          >
            Outside Dhaka · ৳130
          </button>
        </div>
      </div>

      {/* Cart Items */}
      {cart.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center gap-4 text-center py-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blush-pink text-primary">
            <ShoppingBag className="h-7 w-7" strokeWidth={1.5} />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-semibold text-charcoal">
              Your gift bag is empty
            </h3>
            <p className="max-w-xs text-xs text-on-surface-variant">
              Explore fresh morning bouquets, chocolates, and personalized hampers crafted in Dhaka.
            </p>
          </div>
          <Button
            variant="soft"
            onClick={() => {
              setCartOpen(false);
              document
                .getElementById('bestsellers')
                ?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore Bestsellers
          </Button>
        </div>
      ) : (
        <ul className="mt-5 divide-y divide-outline-variant/70">
          {cart.map(({ product, quantity }) => (
            <li key={product.id} className="flex gap-3.5 py-4">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-md bg-surface-container">
                <ResilientImage
                  src={product.image}
                  alt={product.imageAlt}
                  className="h-full w-full"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs text-on-surface-variant">
                      {product.categoryLabel}
                    </p>
                    <h4 className="font-serif text-sm font-semibold text-charcoal leading-snug">
                      {product.name}
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(product.id)}
                    aria-label={`Remove ${product.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-on-surface-variant hover:bg-blush-pink hover:text-error"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-2 flex items-center justify-between">
                  <div className="inline-flex items-center rounded-full border border-outline-variant bg-white">
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      aria-label={`Decrease quantity of ${product.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-charcoal hover:bg-blush-pink"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="min-w-[24px] text-center text-xs font-semibold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      aria-label={`Increase quantity of ${product.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-charcoal hover:bg-blush-pink"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>

                  <span className="text-sm font-semibold text-charcoal tabular-nums">
                    {formatBdt(product.priceBdt * quantity)}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
}
