import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/app-link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Calendar Mockups Preview",
    description:
      "Internal side-by-side comparison of current plain-background mockups versus proposed Wave 4 lifestyle mockups for the 2027 UK Vegetable Sowing Calendar.",
    path: "/shop-preview",
  }),
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

type ComparisonPair = {
  id: string;
  slot: string;
  note: string;
  current: {
    src: string;
    label: string;
    alt: string;
  };
  proposed: {
    src: string;
    label: string;
    alt: string;
  };
};

const COMPARISONS: ComparisonPair[] = [
  {
    id: "hero",
    slot: "Slot 1 · Primary Hero",
    note: "Replaces the plain hanging render with a warm British kitchen-wall lifestyle composite (mockup, not a photograph).",
    current: {
      src: "/shop/calendar-hanging.webp",
      label: "Current live (plain background)",
      alt: "Current live plain-background mockup of the 2027 UK vegetable sowing calendar hanging",
    },
    proposed: {
      src: "/shop/preview-v2/veg2027-01-hero-kitchen.webp",
      label: "Proposed v2 (kitchen-wall lifestyle mockup)",
      alt: "Proposed lifestyle mockup of the 2027 UK vegetable sowing calendar hanging on a sage kitchen wall",
    },
  },
  {
    id: "spread",
    slot: "Slot 2 · Open Monthly Spread",
    note: "Shows the wire-o binding and open monthly layout in natural daylight.",
    current: {
      src: "/shop/calendar-pages.webp",
      label: "Current live (plain background)",
      alt: "Current live plain-background mockup of the 2027 calendar pages",
    },
    proposed: {
      src: "/shop/preview-v2/veg2027-02-open-spread.webp",
      label: "Proposed v2 (open spread lifestyle mockup)",
      alt: "Proposed lifestyle mockup showing an open monthly spread of the 2027 UK vegetable sowing calendar",
    },
  },
  {
    id: "overview",
    slot: "Slot 3 · Cover & Seasonal Months",
    note: "Highlights three seasonal botanical plates fanned on warm natural linen.",
    current: {
      src: "/shop/calendar-cover-flat.webp",
      label: "Current live (flat cover)",
      alt: "Current live flat cover mockup of the 2027 UK vegetable sowing calendar",
    },
    proposed: {
      src: "/shop/preview-v2/veg2027-03-three-months-linen.webp",
      label: "Proposed v2 (three-month linen flat-lay mockup)",
      alt: "Proposed lifestyle mockup showing three monthly plates of the 2027 calendar arranged on natural linen",
    },
  },
  {
    id: "detail",
    slot: "Slot 4 · Sowing Notes Close-Up",
    note: "Close-up of the sowing, planting and harvest notes on an oak desk.",
    current: {
      src: "/shop/calendar-detail.webp",
      label: "Current live (plain detail)",
      alt: "Current live close-up detail mockup of the 2027 calendar notes",
    },
    proposed: {
      src: "/shop/preview-v2/veg2027-04-detail-oak-desk.webp",
      label: "Proposed v2 (oak desk detail mockup)",
      alt: "Proposed lifestyle mockup showing a close-up of the 2027 vegetable sowing calendar on an oak desk",
    },
  },
];

export default function ShopPreviewPage() {
  return (
    <article className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
          { name: "Lifestyle Mockups Preview", path: "/shop-preview" },
        ]}
      />

      <header className="max-w-3xl">
        <p className="inline-flex items-center rounded-full border border-amber-800/30 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-900">
          Internal Review Only · noindex, nofollow
        </p>
        <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          2027 Veg Calendar: Plain vs Lifestyle Mockups
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          Side-by-side preview of the current live plain-background calendar renders against the
          proposed Wave 4 lifestyle mockups in{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-sm">/shop/preview-v2/</code>. Live
          shop pages are untouched until you approve swapping the files. Every image below is a{" "}
          <strong>digital mockup</strong> (not a photograph of a printed copy).
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/shop" className={buttonVariants({ variant: "outline" })}>
            View live Shop page
          </Link>
          <Link href="/sowing-calendar-2027" className={buttonVariants({ variant: "outline" })}>
            View live 2027 Calendar page
          </Link>
        </div>
      </header>

      <section aria-label="Mockup comparisons" className="mt-10 space-y-10">
        {COMPARISONS.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
          >
            <div className="mb-4">
              <h2 className="font-heading text-xl font-semibold text-foreground">{item.slot}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{item.note}</p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <figure className="space-y-2">
                <div className="overflow-hidden rounded-xl border border-border bg-muted/40">
                  <Image
                    unoptimized
                    src={item.current.src}
                    alt={item.current.alt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-contain bg-stone-100"
                  />
                </div>
                <figcaption className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">{item.current.label}</span>
                  <span>Mockup · live</span>
                </figcaption>
              </figure>

              <figure className="space-y-2">
                <div className="overflow-hidden rounded-xl border-2 border-emerald-800/35 bg-muted/40">
                  <Image
                    unoptimized
                    src={item.proposed.src}
                    alt={item.proposed.alt}
                    width={1400}
                    height={1050}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-semibold text-emerald-900">{item.proposed.label}</span>
                  <span>Mockup · preview-v2</span>
                </figcaption>
              </figure>
            </div>
          </div>
        ))}
      </section>
    </article>
  );
}
