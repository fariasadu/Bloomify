import { Heart, Menu, Search, ShoppingBag, User } from 'lucide-react';
import { useStore } from '@/src/store/useStore';
import { Drawer } from '@/src/components/ui/Drawer';
import { Button } from '@/src/components/ui/Button';
import type { CategorySlug } from '@/src/types/storefront';

interface NavLinkItem {
  label: string;
  href: string;
  category?: CategorySlug | 'all';
  highlighted?: boolean;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#top' },
  { label: 'Shop', href: '#bestsellers', category: 'all' },
  { label: 'Flowers', href: '#bestsellers', category: 'flowers' },
  { label: 'Gifts', href: '#hampers' },
  { label: 'Occasions', href: '#occasions' },
  { label: 'Build Your Gift', href: '#build-your-gift', highlighted: true },
  { label: 'About Us', href: '#about-bloomify' },
];

export function Navbar() {
  const cart = useStore((state) => state.cart);
  const wishlistIds = useStore((state) => state.wishlistIds);
  const isMobileMenuOpen = useStore((state) => state.isMobileMenuOpen);
  const setCartOpen = useStore((state) => state.setCartOpen);
  const setSearchOpen = useStore((state) => state.setSearchOpen);
  const setMobileMenuOpen = useStore((state) => state.setMobileMenuOpen);
  const setActiveCategoryFilter = useStore((state) => state.setActiveCategoryFilter);
  const showToast = useStore((state) => state.showToast);

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleNavClick = (item: NavLinkItem) => {
    if (item.category) {
      setActiveCategoryFilter(item.category);
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-outline-variant/80 bg-cream/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Mobile menu trigger + Brand wordmark */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-blush-pink lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <a
              href="#top"
              className="font-serif text-2xl font-semibold tracking-tight text-charcoal whitespace-nowrap shrink-0"
            >
              Bloomify <span aria-hidden="true">🌷</span>
            </a>
          </div>

          {/* Center Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-charcoal"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => handleNavClick(item)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-primary ${
                  item.highlighted
                    ? 'text-primary font-semibold after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-primary/70'
                    : 'text-charcoal/90'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search gifts and flowers"
              className="flex h-11 w-11 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-blush-pink"
            >
              <Search className="h-[19px] w-[19px]" />
            </button>

            <button
              type="button"
              onClick={() => {
                showToast(
                  wishlistIds.length > 0
                    ? `You have ${wishlistIds.length} saved gift${wishlistIds.length > 1 ? 's' : ''} in your wishlist`
                    : 'Tap the heart on any gift to save it to your wishlist'
                );
              }}
              aria-label={`Wishlist (${wishlistIds.length} items)`}
              className="relative hidden sm:flex h-11 w-11 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-blush-pink"
            >
              <Heart className="h-[19px] w-[19px]" />
              {wishlistIds.length > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-sage-green px-1 text-[10px] font-semibold text-white tabular-nums">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                showToast('Phone OTP login & saved recipients arrive in Phase 6')
              }
              aria-label="Customer account"
              className="hidden sm:flex h-11 w-11 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-blush-pink"
            >
              <User className="h-[19px] w-[19px]" />
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Shopping bag (${bagCount} items)`}
              className="relative flex h-11 items-center gap-2 rounded-full bg-blush-pink px-3.5 text-sm font-medium text-charcoal transition-colors hover:bg-surface-container-high whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-[18px] w-[18px] text-primary" />
              <span className="hidden sm:inline">Bag</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-semibold text-white tabular-nums">
                {bagCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <Drawer
        open={isMobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        side="left"
        title="Bloomify 🌷"
        subtitle="Make Every Moment Bloom."
        footer={
          <div className="space-y-3">
            <Button
              fullWidth
              onClick={() => {
                setMobileMenuOpen(false);
                document
                  .getElementById('build-your-gift')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Create Your Own Gift
            </Button>
            <p className="text-center text-xs text-on-surface-variant">
              Dhaka Delivery ৳70 · Outside Dhaka ৳130 · Free over ৳1,000
            </p>
          </div>
        }
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => handleNavClick(item)}
              className={`flex min-h-[46px] items-center justify-between rounded-md px-3 text-base transition-colors hover:bg-blush-pink ${
                item.highlighted
                  ? 'font-semibold text-primary'
                  : 'font-medium text-charcoal'
              }`}
            >
              <span>{item.label}</span>
              {item.highlighted && (
                <span className="text-xs font-medium text-primary">Atelier</span>
              )}
            </a>
          ))}
        </nav>

        <div className="mt-6 border-t border-outline-variant pt-5 space-y-3">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setSearchOpen(true);
            }}
            className="flex min-h-[44px] w-full items-center gap-3 rounded-md px-3 text-sm font-medium text-charcoal hover:bg-blush-pink"
          >
            <Search className="h-4 w-4 text-primary" />
            Search Flowers & Gifts
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              showToast(
                `You have ${wishlistIds.length} saved item${wishlistIds.length === 1 ? '' : 's'} in your wishlist`
              );
            }}
            className="flex min-h-[44px] w-full items-center justify-between rounded-md px-3 text-sm font-medium text-charcoal hover:bg-blush-pink"
          >
            <span className="flex items-center gap-3">
              <Heart className="h-4 w-4 text-primary" />
              Wishlist
            </span>
            <span className="text-xs text-on-surface-variant tabular-nums">
              {wishlistIds.length}
            </span>
          </button>
        </div>
      </Drawer>
    </>
  );
}
