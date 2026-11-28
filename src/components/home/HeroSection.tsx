import { ArrowRight, Gift } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_IMAGE } from '@/src/data/mockCatalog';
import { Button } from '@/src/components/ui/Button';
import { ResilientImage } from '@/src/components/ui/ResilientImage';

export function HeroSection() {
  return (
    <section
      id="top"
      className="mx-auto max-w-[1280px] px-4 pt-6 pb-12 sm:px-6 sm:pt-8 sm:pb-16 lg:px-8 lg:pt-10 lg:pb-20"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-center rounded-xl bg-blush-pink/75 p-7 sm:p-10 lg:col-span-6 lg:p-12"
        >
          <p className="text-xs font-medium tracking-wider text-primary">
            Dhaka &amp; Nationwide Gifting Studio
          </p>

          <h1 className="mt-3 font-serif text-[34px] font-semibold leading-[1.12] tracking-tight text-charcoal sm:text-[44px] lg:text-[54px]">
            Make Every Moment Bloom.
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-on-surface-variant">
            Thoughtful flowers, delightful chocolates, and personalized gifts for every
            special person. Hand-crafted each morning in Dhaka and delivered across
            Bangladesh.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => {
                document
                  .getElementById('bestsellers')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Gifts
            </Button>

            <Button
              variant="outline"
              size="lg"
              leftIcon={<Gift className="h-4 w-4 text-primary" />}
              onClick={() => {
                document
                  .getElementById('build-your-gift')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Create Your Own Gift
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-outline-variant/80 pt-5 text-xs text-on-surface-variant">
            <span className="font-medium text-secondary">Same-Day Dhaka Delivery</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Free Shipping Over ৳1,000</span>
            <span aria-hidden="true">·</span>
            <span>bKash, Nagad &amp; COD</span>
          </div>
        </motion.div>

        {/* Right Editorial Floral Hamper Photograph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-xl border border-outline-variant/70 bg-white p-2.5 shadow-[var(--shadow-card)] lg:col-span-6"
        >
          <div className="h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] overflow-hidden rounded-lg">
            <ResilientImage
              src={HERO_IMAGE}
              alt="Sunlit Bloomify floral gift hamper with blush garden roses, white peonies, and ribbon-tied chocolates"
              priority
              className="h-full w-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
