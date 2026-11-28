import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  CartItem,
  CategorySlug,
  DeliveryZone,
  OccasionSlug,
  Product,
} from '@/src/types/storefront';

interface StorefrontState {
  cart: CartItem[];
  wishlistIds: string[];
  deliveryZone: DeliveryZone;
  announcementDismissed: boolean;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  quickViewProduct: Product | null;
  builderModalOpen: boolean;
  activeCategoryFilter: CategorySlug | 'all';
  activeOccasionFilter: OccasionSlug;
  toastMessage: string | null;

  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  toggleWishlist: (productId: string, productName?: string) => void;
  setDeliveryZone: (zone: DeliveryZone) => void;
  dismissAnnouncement: () => void;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  setBuilderModalOpen: (open: boolean) => void;
  setActiveCategoryFilter: (category: CategorySlug | 'all') => void;
  setActiveOccasionFilter: (occasion: OccasionSlug) => void;
  showToast: (message: string) => void;
  clearToast: () => void;
}

export const useStore = create<StorefrontState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlistIds: ['prod-peony-garden'],
      deliveryZone: 'inside-dhaka',
      announcementDismissed: false,
      isCartOpen: false,
      isSearchOpen: false,
      isMobileMenuOpen: false,
      quickViewProduct: null,
      builderModalOpen: false,
      activeCategoryFilter: 'all',
      activeOccasionFilter: 'birthday',
      toastMessage: null,

      addToCart: (product, quantity = 1) => {
        set((state) => {
          const existing = state.cart.find((item) => item.product.id === product.id);
          const nextCart = existing
            ? state.cart.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              )
            : [...state.cart, { product, quantity }];

          return {
            cart: nextCart,
            isCartOpen: true,
            toastMessage: `Added "${product.name}" to your bag`,
          };
        });
      },

      updateQuantity: (productId, quantity) => {
        set((state) => {
          if (quantity <= 0) {
            return {
              cart: state.cart.filter((item) => item.product.id !== productId),
            };
          }
          return {
            cart: state.cart.map((item) =>
              item.product.id === productId ? { ...item, quantity } : item
            ),
          };
        });
      },

      removeFromCart: (productId) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.product.id !== productId),
        }));
      },

      toggleWishlist: (productId, productName) => {
        const exists = get().wishlistIds.includes(productId);
        set((state) => ({
          wishlistIds: exists
            ? state.wishlistIds.filter((id) => id !== productId)
            : [...state.wishlistIds, productId],
          toastMessage: exists
            ? `Removed ${productName ?? 'item'} from wishlist`
            : `Saved ${productName ?? 'item'} to wishlist`,
        }));
      },

      setDeliveryZone: (zone) => set({ deliveryZone: zone }),
      dismissAnnouncement: () => set({ announcementDismissed: true }),
      setCartOpen: (open) => set({ isCartOpen: open }),
      setSearchOpen: (open) => set({ isSearchOpen: open }),
      setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
      setQuickViewProduct: (product) => set({ quickViewProduct: product }),
      setBuilderModalOpen: (open) => set({ builderModalOpen: open }),
      setActiveCategoryFilter: (category) => set({ activeCategoryFilter: category }),
      setActiveOccasionFilter: (occasion) => set({ activeOccasionFilter: occasion }),
      showToast: (message) => set({ toastMessage: message }),
      clearToast: () => set({ toastMessage: null }),
    }),
    {
      name: 'bloomify-storefront-v1',
      partialize: (state) => ({
        cart: state.cart,
        wishlistIds: state.wishlistIds,
        deliveryZone: state.deliveryZone,
      }),
    }
  )
);
