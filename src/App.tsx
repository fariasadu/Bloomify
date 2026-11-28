import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, X } from 'lucide-react';
import { useStore } from '@/src/store/useStore';
import { AnnouncementBar } from '@/src/components/layout/AnnouncementBar';
import { Navbar } from '@/src/components/layout/Navbar';
import { MiniCartDrawer } from '@/src/components/layout/MiniCartDrawer';
import { SearchOverlay } from '@/src/components/layout/SearchOverlay';
import { QuickViewDrawer } from '@/src/components/layout/QuickViewDrawer';
import { MobileBottomBar } from '@/src/components/layout/MobileBottomBar';
import { Footer } from '@/src/components/layout/Footer';
import { HeroSection } from '@/src/components/home/HeroSection';
import { CategoryGrid } from '@/src/components/home/CategoryGrid';
import { BuildGiftPromo } from '@/src/components/home/BuildGiftPromo';
import { OccasionSection } from '@/src/components/home/OccasionSection';
import { BestsellersSection } from '@/src/components/home/BestsellersSection';
import { GiftHampersSection } from '@/src/components/home/GiftHampersSection';
import { SameDaySection } from '@/src/components/home/SameDaySection';
import { TestimonialsSection } from '@/src/components/home/TestimonialsSection';
import { NewsletterSection } from '@/src/components/home/NewsletterSection';
import { BotanicalGallery } from '@/src/components/home/BotanicalGallery';

export default function App() {
  const toastMessage = useStore((state) => state.toastMessage);
  const clearToast = useStore((state) => state.clearToast);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(clearToast, 3600);
    return () => window.clearTimeout(timer);
  }, [toastMessage, clearToast]);

  return (
    <div className="min-h-screen flex flex-col bg-cream text-charcoal">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <CategoryGrid />
        <BuildGiftPromo />
        <OccasionSection />
        <BestsellersSection />
        <GiftHampersSection />
        <SameDaySection />
        <TestimonialsSection />
        <NewsletterSection />
        <BotanicalGallery />
      </main>

      <Footer />
      <MobileBottomBar />

      <MiniCartDrawer />
      <SearchOverlay />
      <QuickViewDrawer />

      {/* Calm Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-18 left-4 right-4 z-50 mx-auto flex max-w-md items-center justify-between gap-3 rounded-full border border-outline-variant bg-charcoal px-4 py-3 text-xs font-medium text-cream shadow-lg md:bottom-6"
          >
            <div className="flex items-center gap-2 min-w-0">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary-container" />
              <span className="truncate">{toastMessage}</span>
            </div>
            <button
              type="button"
              onClick={clearToast}
              aria-label="Dismiss notification"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-cream/75 hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
