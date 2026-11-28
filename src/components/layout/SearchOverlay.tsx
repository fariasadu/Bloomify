import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, ShoppingBag, X } from 'lucide-react';
import { PRODUCTS } from '@/src/data/mockCatalog';
import { formatBdt } from '@/src/lib/formatters';
import { useStore } from '@/src/store/useStore';
import { Input } from '@/src/components/ui/Input';
import { ResilientImage } from '@/src/components/ui/ResilientImage';
import { Button } from '@/src/components/ui/Button';

export function SearchOverlay() {
  const isSearchOpen = useStore((state) => state.isSearchOpen);
  const setSearchOpen = useStore((state) => state.setSearchOpen);
  const addToCart = useStore((state) => state.addToCart);
  const setQuickViewProduct = useStore((state) => state.setQuickViewProduct);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isSearchOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isSearchOpen, setSearchOpen]);

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.categoryLabel.toLowerCase().includes(trimmed) ||
          p.subtitle.toLowerCase().includes(trimmed) ||
          p.occasions.some((occ) => occ.includes(trimmed))
      )
    : PRODUCTS.slice(0, 4);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Search Bloomify gifts"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-charcoal/35 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-xl border border-outline-variant bg-cream p-5 sm:p-6 shadow-[var(--shadow-card-hover)]"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-serif text-lg font-semibold text-charcoal">
                Find Flowers &amp; Gifts
              </h2>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="flex h-10 w-10 items-center justify-center rounded-full text-charcoal hover:bg-blush-pink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <Input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search peonies, Belgian chocolates, perfume, anniversary..."
              leftIcon={<Search className="h-4 w-4" />}
              aria-label="Search products"
            />

            <div className="mt-5">
              <p className="mb-3 text-xs font-medium text-on-surface-variant">
                {trimmed ? `${results.length} matching gifts` : 'Popular in Dhaka'}
              </p>

              {results.length === 0 ? (
                <div className="rounded-lg bg-white p-6 text-center text-sm text-on-surface-variant">
                  No gifts matched “{query}”. Try searching for roses, truffles, perfume, or hampers.
                </div>
              ) : (
                <ul className="divide-y divide-outline-variant/60 rounded-lg border border-outline-variant bg-white px-4">
                  {results.map((product) => (
                    <li
                      key={product.id}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          setQuickViewProduct(product);
                        }}
                        className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      >
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-md bg-surface-container">
                          <ResilientImage
                            src={product.image}
                            alt={product.imageAlt}
                            className="h-full w-full"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-serif text-sm font-semibold text-charcoal">
                            {product.name}
                          </p>
                          <p className="text-xs text-on-surface-variant">
                            {product.categoryLabel} ·{' '}
                            <span className="font-semibold text-charcoal tabular-nums">
                              {formatBdt(product.priceBdt)}
                            </span>
                          </p>
                        </div>
                      </button>

                      <Button
                        variant="soft"
                        size="sm"
                        onClick={() => addToCart(product, 1)}
                        leftIcon={<ShoppingBag className="h-3.5 w-3.5" />}
                      >
                        Add
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
