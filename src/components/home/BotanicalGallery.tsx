import { Instagram } from 'lucide-react';
import { GALLERY_POSTS } from '@/src/data/mockCatalog';
import { ResilientImage } from '@/src/components/ui/ResilientImage';

export function BotanicalGallery() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-primary">@bloomify.bd</p>
          <h2 className="mt-1 font-serif text-[26px] font-semibold text-charcoal sm:text-[34px]">
            Fresh from Our Banani Studio
          </h2>
        </div>

        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <Instagram className="h-4 w-4" />
          <span>Follow @bloomify.bd</span>
        </a>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
        {GALLERY_POSTS.map((post) => (
          <figure
            key={post.id}
            className="group relative aspect-square overflow-hidden rounded-lg border border-outline-variant/60 bg-white p-1.5"
          >
            <div className="h-full w-full overflow-hidden rounded-md">
              <ResilientImage
                src={post.image}
                alt={post.imageAlt}
                className="h-full w-full"
                imgClassName="group-hover:scale-[1.06]"
              />
            </div>
            <figcaption className="pointer-events-none absolute inset-x-1.5 bottom-1.5 rounded-b-md bg-gradient-to-t from-charcoal/80 via-charcoal/35 to-transparent p-2.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <p className="text-[11px] font-medium text-white line-clamp-2">
                {post.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
