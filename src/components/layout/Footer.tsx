import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

const PAYMENT_METHODS = ['bKash', 'Nagad', 'Rocket', 'Visa / MasterCard', 'Cash on Delivery'];

export function Footer() {
  return (
    <footer
      id="about-bloomify"
      className="border-t border-outline-variant bg-surface-container pb-20 md:pb-12 pt-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Story */}
          <div className="space-y-4">
            <a
              href="#top"
              className="inline-block font-serif text-2xl font-semibold text-charcoal"
            >
              Bloomify 🌷
            </a>
            <p className="text-sm leading-relaxed text-on-surface-variant">
              Bangladesh’s personalized gifting studio—bringing together morning-cut
              flowers, artisanal chocolates, fragrances, and keepsakes crafted with care.
            </p>
            <a
              href="https://wa.me/8801700000000"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-charcoal border border-outline-variant hover:border-primary hover:text-primary transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5 text-secondary" />
              <span>Order via WhatsApp Concierge</span>
            </a>
          </div>

          {/* Customer Care */}
          <div className="space-y-3">
            <h3 className="font-serif text-base font-semibold text-charcoal">
              Customer Care
            </h3>
            <ul className="space-y-2.5 text-sm text-on-surface-variant">
              <li>
                <a href="#bestsellers" className="hover:text-primary transition-colors">
                  Shop All Gifts
                </a>
              </li>
              <li>
                <a href="#build-your-gift" className="hover:text-primary transition-colors">
                  Build Your Own Gift
                </a>
              </li>
              <li>
                <a href="#same-day" className="hover:text-primary transition-colors">
                  Same-Day Dhaka Delivery
                </a>
              </li>
              <li>
                <a href="#occasions" className="hover:text-primary transition-colors">
                  Occasion Guide
                </a>
              </li>
            </ul>
          </div>

          {/* Delivery & Policies */}
          <div className="space-y-3">
            <h3 className="font-serif text-base font-semibold text-charcoal">
              Bangladesh Delivery
            </h3>
            <ul className="space-y-2.5 text-sm text-on-surface-variant">
              <li className="tabular-nums">Inside Dhaka: ৳70 (Same-Day)</li>
              <li className="tabular-nums">Outside Dhaka: ৳130 (2–3 Days)</li>
              <li className="tabular-nums font-medium text-secondary">
                Free Delivery on Orders Over ৳1,000
              </li>
              <li>Flower Care &amp; Freshness Guarantee</li>
              <li>Refund &amp; Replacement Policy</li>
            </ul>
          </div>

          {/* Dhaka Studio Contact */}
          <div className="space-y-3">
            <h3 className="font-serif text-base font-semibold text-charcoal">
              Dhaka Atelier
            </h3>
            <ul className="space-y-2.5 text-sm text-on-surface-variant">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>Road 11, Block F, Banani, Dhaka 1213</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <span className="tabular-nums">+880 1700-000000 (9 AM – 10 PM)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <span>hello@bloomify.com.bd</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Payment & Copyright */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-outline-variant pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-on-surface-variant">
            © 2026 Bloomify Bangladesh. Make Every Moment Bloom.
          </p>

          <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant">
            <span className="mr-1 font-medium text-charcoal">Accepted:</span>
            {PAYMENT_METHODS.map((method, idx) => (
              <span key={method} className="inline-flex items-center gap-2">
                <span>{method}</span>
                {idx < PAYMENT_METHODS.length - 1 && (
                  <span aria-hidden="true" className="text-outline">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
