import Image from "next/image";
import Link from "@/components/app-link";
import { buttonVariants } from "@/components/ui/button";
import { ETSY_CUT_FLOWER_URL, ETSY_PERPETUAL_URL, withEtsyUtm } from "@/lib/prints";
import { publicAsset } from "@/lib/site";
import { cn } from "@/lib/utils";

const HERO_CALENDARS = [
  {
    href: "/sowing-calendar-2027",
    external: false,
    label: "2027 Veg Sowing",
    imageSmall: "shop/preview-v2/veg2027-01-hero-kitchen-480.webp",
    width: 1400,
    height: 1050,
    alt: "Mockup of the Robin & Radish 2027 UK Vegetable Sowing Calendar hanging on a kitchen wall. A mockup, not a photograph.",
  },
  {
    href: withEtsyUtm(ETSY_CUT_FLOWER_URL, "home-hero"),
    external: true,
    label: "2027 Cut Flower",
    imageSmall: "shop/cut-flower-calendar-cover-480.webp",
    width: 1200,
    height: 900,
    alt: "Mockup of the Robin & Radish 2027 UK Cut Flower Calendar hanging on a kitchen wall. A mockup, not a photograph.",
  },
  {
    href: withEtsyUtm(ETSY_PERPETUAL_URL, "home-hero"),
    external: true,
    label: "Seasonal Fruit & Veg",
    imageSmall: "shop/perpetual-calendar-cover-480.webp",
    width: 1200,
    height: 900,
    alt: "Mockup of the Robin & Radish dateless UK Seasonal Fruit & Veg kitchen calendar hanging on a wall. A mockup, not a photograph.",
  },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Bright robin and blossom photo behind the hero, softened by a warm cream wash so the text stays readable */}
      <div className="absolute inset-0" aria-hidden="true">
        <picture>
          <source
            type="image/webp"
            srcSet="/hero/hero-robin-blossom-800.webp 800w, /hero/hero-robin-blossom.webp 1600w"
            sizes="100vw"
          />
          <img
            src="/hero/hero-robin-blossom.webp"
            alt=""
            width={1600}
            height={900}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[70%_50%]"
          />
        </picture>
        {/* Mobile: even cream wash. Desktop: stronger on the left where the text sits, lighter on the right. */}
        <div className="absolute inset-0 bg-[#fff8e8]/[0.55] md:bg-transparent md:bg-gradient-to-r md:from-[#fff8e8]/[0.80] md:via-[#fff8e8]/[0.55] md:to-[#fff4dc]/[0.30]" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-background/70" />
      </div>
      {/* Fresh colour accents */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#7cc36a]/25 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-28 right-[-4rem] h-80 w-80 rounded-full bg-[#f28aa6]/20 blur-3xl" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-14 md:py-16">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-10">
          {/* Text content - always visible for SEO */}
          <div className="rounded-3xl bg-[#fffaf0]/[0.72] px-4 py-5 shadow-sm ring-1 ring-white/60 backdrop-blur-[2px] sm:p-6 md:px-7 md:bg-[#fffaf0]/[0.6]">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#e8553a]/25 bg-white/75 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#9a2a16] shadow-sm backdrop-blur-sm sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#e8553a]" aria-hidden="true" />
              UK sowing calendars &amp; garden guide
            </p>
            <h1 className="mt-3 font-heading text-4xl leading-[1.1] text-[#23301f] sm:text-5xl lg:text-[3.4rem]">
              Grow food.
              <span className="block text-[#2f8a3e]">Feed the birds.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#2c3528]">
              Our printed A3 wall calendars for UK vegetable gardens, flower gardens and kitchens, each £24 with free UK postage. Plus weekly jobs, sowing months and plain guides for UK plots.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/#wall-calendars"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 bg-[#2f7d3a] px-6 text-base font-semibold text-white shadow-md transition-shadow hover:bg-[#276a31] hover:shadow-lg"
                )}
              >
                Shop the calendars
              </Link>
              <Link
                href="/this-week"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "h-12 border-2 border-[#e8553a]/60 bg-white/90 px-6 text-base font-semibold text-[#9e2c18] backdrop-blur-sm hover:bg-[#fff1ec] hover:text-[#8a2614]"
                )}
              >
                This week&apos;s garden note
              </Link>
            </div>
            <p className="mt-5 text-sm text-[#3b4436]">
              Or browse{" "}
              <Link href="/free-sowing-checklist" className="font-medium text-foreground underline decoration-soil/50 underline-offset-2 hover:decoration-soil">
                the free sowing checklist
              </Link>
              ,{" "}
              <Link href="/what-to-sow" className="font-medium text-foreground underline decoration-soil/50 underline-offset-2 hover:decoration-soil">
                what to sow by month
              </Link>
              , or{" "}
              <Link href="/guides" className="font-medium text-foreground underline decoration-soil/50 underline-offset-2 hover:decoration-soil">
                starter guides
              </Link>
              .
            </p>
          </div>

          {/* The three printed wall calendars. The pictures are mockups, not photographs. */}
          <div>
            <ul className="grid grid-cols-3 gap-2 sm:gap-4" aria-label="Our three printed wall calendars">
              {HERO_CALENDARS.map((calendar, index) => (
                <li key={calendar.label} className={index === 1 ? "sm:-translate-y-3" : "sm:translate-y-3"}>
                  {calendar.external ? (
                    <a
                      href={calendar.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block overflow-hidden rounded-xl border border-white/70 bg-card shadow-lg ring-1 ring-black/5 transition-shadow hover:shadow-xl"
                    >
                      <Image
                        src={publicAsset(calendar.imageSmall)}
                        alt={calendar.alt}
                        width={480}
                        height={Math.round((480 * calendar.height) / calendar.width)}
                        unoptimized
                        loading="lazy"
                        className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="block bg-[#fffaf0]/95 px-1.5 py-1.5 text-center text-[0.7rem] font-semibold leading-tight text-[#23301f] sm:px-2 sm:text-sm">
                        {calendar.label}
                        <span className="block text-[0.7rem] font-normal text-[#3b4436] sm:text-xs">£24</span>
                        <span className="sr-only"> (opens the Etsy listing in a new tab)</span>
                      </span>
                    </a>
                  ) : (
                    <Link
                      href={calendar.href}
                      className="group block overflow-hidden rounded-xl border border-white/70 bg-card shadow-lg ring-1 ring-black/5 transition-shadow hover:shadow-xl"
                    >
                      <Image
                        src={publicAsset(calendar.imageSmall)}
                        alt={calendar.alt}
                        width={480}
                        height={Math.round((480 * calendar.height) / calendar.width)}
                        unoptimized
                        priority
                        className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="block bg-[#fffaf0]/95 px-1.5 py-1.5 text-center text-[0.7rem] font-semibold leading-tight text-[#23301f] sm:px-2 sm:text-sm">
                        {calendar.label}
                        <span className="block text-[0.7rem] font-normal text-[#3b4436] sm:text-xs">£24</span>
                      </span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-center text-xs text-[#2c3528] sm:mt-6">Calendar pictures are mockups, not photographs.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
