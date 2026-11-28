import { X } from 'lucide-react';
import { useStore } from '@/src/store/useStore';

export function AnnouncementBar() {
  const dismissed = useStore((state) => state.announcementDismissed);
  const dismiss = useStore((state) => state.dismissAnnouncement);

  if (dismissed) return null;

  return (
    <div className="relative bg-charcoal text-cream">
      <div className="mx-auto flex max-w-[1280px] items-center justify-center px-10 py-2 text-center text-xs font-normal tracking-wide">
        <p className="truncate">
          Free delivery across Bangladesh on orders over{' '}
          <span className="font-semibold tabular-nums">৳1,000</span>
          <span className="mx-2 text-dusty-rose" aria-hidden="true">
            ·
          </span>
          Same-day delivery in Dhaka before 4 PM
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss announcement"
          className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-cream/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
