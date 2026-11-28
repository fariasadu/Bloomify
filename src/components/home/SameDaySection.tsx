import { Clock, MapPin } from 'lucide-react';
import { PRODUCTS } from '@/src/data/mockCatalog';
import { getSameDayDeliveryStatus } from '@/src/lib/formatters';
import { useStore } from '@/src/store/useStore';
import { ProductCard } from '@/src/components/ui/ProductCard';

const DHAKA_SLOTS = ['10 AM – 1 PM', '1 PM – 4 PM', '4 PM – 7 PM', '7 PM – 10 PM'];

export function SameDaySection() {
  const setQuickViewProduct = useStore((state) => state.setQuickViewProduct);
  const { cutoffLabel } = getSameDayDeliveryStatus();

  const sameDayProducts = PRODUCTS.filter((p) => p.sameDayEligible).slice(0, 4);

  return (
    <section
      id="same-day"
      className="bg-surface-container/75 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 rounded-xl border border-outline-variant/80 bg-white p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
              <Clock className="h-4 w-4" />
              <span>{cutoffLabel}</span>
            </div>
            <h2 className="font-serif text-[26px] font-semibold text-charcoal sm:text-[34px]">
              Same-Day Delivery in Dhaka
            </h2>
            <p className="max-w-xl text-sm text-on-surface-variant">
              Dedicated Bloomify riders deliver across Gulshan, Banani, Dhanmondi,
              Uttara, Mirpur, Mohammadpur, and Bashundhara for ৳70 (free over ৳1,000).
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:items-end">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              Available Dhaka Time Slots
            </span>
            <div className="flex flex-wrap gap-2">
              {DHAKA_SLOTS.map((slot) => (
                <span
                  key={slot}
                  className="rounded-md border border-outline-variant bg-cream px-3 py-1.5 text-xs font-medium text-charcoal tabular-nums"
                >
                  {slot}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sameDayProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
