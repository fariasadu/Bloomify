import type { DeliveryZone } from '@/src/types/storefront';

export const FREE_DELIVERY_THRESHOLD_BDT = 1000;
export const INSIDE_DHAKA_DELIVERY_BDT = 70;
export const OUTSIDE_DHAKA_DELIVERY_BDT = 130;
export const SAME_DAY_CUTOFF_HOUR = 16; // 4:00 PM BST

/**
 * Formats an integer BDT amount with comma grouping (e.g., ৳1,250).
 */
export function formatBdt(amount: number): string {
  const safeAmount = Math.max(0, Math.round(amount));
  return `৳${safeAmount.toLocaleString('en-IN')}`;
}

export function calculateDeliveryFee(subtotalBdt: number, zone: DeliveryZone): number {
  if (subtotalBdt <= 0) return 0;
  if (subtotalBdt >= FREE_DELIVERY_THRESHOLD_BDT) return 0;
  return zone === 'inside-dhaka' ? INSIDE_DHAKA_DELIVERY_BDT : OUTSIDE_DHAKA_DELIVERY_BDT;
}

export function amountRemainingForFreeDelivery(subtotalBdt: number): number {
  return Math.max(0, FREE_DELIVERY_THRESHOLD_BDT - subtotalBdt);
}

export function freeDeliveryProgressPercent(subtotalBdt: number): number {
  if (subtotalBdt <= 0) return 0;
  return Math.min(100, Math.round((subtotalBdt / FREE_DELIVERY_THRESHOLD_BDT) * 100));
}

export function getSameDayDeliveryStatus(): {
  eligibleToday: boolean;
  cutoffLabel: string;
  estimateLabel: string;
} {
  return {
    eligibleToday: true,
    cutoffLabel: 'Order before 4:00 PM for Dhaka same-day arrival',
    estimateLabel: 'Slots: 10 AM–1 PM · 1 PM–4 PM · 4 PM–7 PM · 7 PM–10 PM',
  };
}
