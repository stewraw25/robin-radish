import Image from "next/image";
import Link from "@/components/app-link";
import { CATEGORY_LABELS, type Guide } from "@/lib/guides";
import { publicAsset } from "@/lib/site";

const guideImages: Record<string, { src: string; alt: string }> = {
  default: {
    src: "/plates/march-768.webp",
    alt: "Botanical illustration of March vegetables from the Robin & Radish calendar",
  },
};

export function VisualGuideCard({ guide }: { guide: Guide }) {
  const image = guideImages[guide.slug] || guideImages.default;
  
  return (
    <article className="group relative overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md">
      <Link href={`/guides/${guide.slug}`} className="block">
        <div className="relative aspect-[16/9] overflow-hidden bg-muted">
          <Image
            src={publicAsset(image.src)}
            alt={image.alt}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/80">
              {CATEGORY_LABELS[guide.category]}
            </p>
            <h3 className="mt-1 font-heading text-lg leading-tight text-white">
              {guide.title}
            </h3>
          </div>
        </div>
      </Link>
    </article>
  );
}

export function VisualGuidesSection({ guides }: { guides: Guide[] }) {
  const displayGuides = guides.slice(0, 4);
  
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-robin">Learn</p>
          <h2 className="mt-1 font-heading text-3xl">Starter guides</h2>
        </div>
        <Link href="/guides" className="text-sm font-medium underline decoration-soil/60 underline-offset-2 hover:decoration-soil">
          All guides
        </Link>
      </div>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Plain guides for new gardeners and bird feeders. Each one answers one question without padding.
      </p>
      
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {displayGuides.map((guide) => (
          <VisualGuideCard key={guide.slug} guide={guide} />
        ))}
      </div>
    </section>
  );
}
