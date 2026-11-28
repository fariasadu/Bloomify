import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/src/data/mockCatalog';
import { Card } from '@/src/components/ui/Card';
import { Rating } from '@/src/components/ui/Rating';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-primary">Sent Across Bangladesh</p>
          <h2 className="mt-1 font-serif text-[26px] font-semibold text-charcoal sm:text-[36px]">
            Words from Our Customers
          </h2>
        </div>
        <p className="text-sm text-on-surface-variant">
          4.9 average rating across Dhaka, Chattogram &amp; Sylhet deliveries.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((item) => (
          <Card
            key={item.id}
            tone="elevated"
            className="flex flex-col justify-between gap-5 p-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Rating value={item.rating} />
                <Quote className="h-4 w-4 text-dusty-rose" strokeWidth={1.5} />
              </div>

              <blockquote className="text-sm leading-relaxed text-charcoal">
                “{item.quote}”
              </blockquote>
            </div>

            <footer className="border-t border-outline-variant/60 pt-4">
              <p className="font-serif text-base font-semibold text-charcoal">
                {item.author}
              </p>
              <p className="mt-0.5 text-xs text-on-surface-variant">
                {item.location} · {item.occasion}
              </p>
              <p className="mt-1 text-xs font-medium text-primary">
                {item.verifiedItem}
              </p>
            </footer>
          </Card>
        ))}
      </div>
    </section>
  );
}
