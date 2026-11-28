import { Gift, Heart, Home, Search, ShoppingBag } from 'lucide-react';
import { useStore } from '@/src/store/useStore';

export function MobileBottomBar() {
  const cart = useStore((state) => state.cart);
  const wishlistIds = useStore((state) => state.wishlistIds);
  const setCartOpen = useStore((state) => state.setCartOpen);
  const setSearchOpen = useStore((state) => state.setSearchOpen);
  const showToast = useStore((state) => state.showToast);

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav
      aria-label="Mobile quick actions"
      className="fixed bottom-0 left-0 right-0 z-30 flex h-[54px] items-center justify-around border-t border-outline-variant bg-white/96 px-2 backdrop-blur-md md:hidden"
    >
      <a
        href="#top"
        className="flex min-w-[52px] flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-medium text-charcoal"
      >
        <Home className="h-4 w-4 text-primary" />
        <span>Home</span>
      </a>

      <button
        type="button"
        onClick={() => setSearchOpen(true)}
        className="flex min-w-[52px] flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-medium text-charcoal"
      >
        <Search className="h-4 w-4" />
        <span>Search</span>
      </button>

      <a
        href="#build-your-gift"
        className="flex min-w-[60px] flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold text-primary"
      >
        <Gift className="h-4 w-4" />
        <span>Build Gift</span>
      </a>

      <button
        type="button"
        onClick={() =>
          showToast(
            wishlistIds.length > 0
              ? `${wishlistIds.length} saved gift${wishlistIds.length > 1 ? 's' : ''} in wishlist`
              : 'Tap the heart on any gift to save it'
          )
        }
        className="relative flex min-w-[52px] flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-medium text-charcoal"
      >
        <Heart className="h-4 w-4" />
        <span>Saved</span>
        {wishlistIds.length > 0 && (
          <span className="absolute right-2.5 top-0.5 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-sage-green px-1 text-[9px] font-semibold text-white tabular-nums">
            {wishlistIds.length}
          </span>
        )}
      </button>

      <button
        type="button"
        onClick={() => setCartOpen(true)}
        className="relative flex min-w-[52px] flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-medium text-charcoal"
      >
        <ShoppingBag className="h-4 w-4" />
        <span>Bag</span>
        {bagCount > 0 && (
          <span className="absolute right-2.5 top-0.5 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-primary px-1 text-[9px] font-semibold text-white tabular-nums">
            {bagCount}
          </span>
        )}
      </button>
    </nav>
  );
}
