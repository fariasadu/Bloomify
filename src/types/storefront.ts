export type CategorySlug =
  | 'flowers'
  | 'chocolates'
  | 'teddy-bears'
  | 'perfumes'
  | 'jewelry'
  | 'watches'
  | 'handmade-gifts'
  | 'gift-hampers';

export type OccasionSlug =
  | 'birthday'
  | 'anniversary'
  | 'valentines-day'
  | 'wedding'
  | 'congratulations'
  | 'friendship'
  | 'just-because';

export type DeliveryZone = 'inside-dhaka' | 'outside-dhaka';

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: CategorySlug;
  categoryLabel: string;
  priceBdt: number;
  compareAtBdt?: number;
  rating: number;
  reviewCount: number;
  image: string;
  imageAlt: string;
  occasions: OccasionSlug[];
  sameDayEligible: boolean;
  freshNote?: string;
  inStock: boolean;
  isBestSeller?: boolean;
  isHamper?: boolean;
  includedItems?: string[];
  description: string;
}

export interface CategoryItem {
  slug: CategorySlug;
  name: string;
  itemCount: number;
  tagline: string;
  accentTone: 'blush' | 'sage' | 'cream';
  image?: string;
}

export interface OccasionItem {
  slug: OccasionSlug;
  name: string;
  caption: string;
  startingBdt: number;
}

export interface Testimonial {
  id: string;
  author: string;
  location: string;
  occasion: string;
  rating: number;
  quote: string;
  verifiedItem: string;
}

export interface GalleryPost {
  id: string;
  handle: string;
  caption: string;
  image: string;
  imageAlt: string;
  location: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
