import Image from "next/image";
import Link from "@/components/app-link";
import { buttonVariants } from "@/components/ui/button";
import {
  digitalProducts,
  ETSY_SHOP_URL,
  getPrintProduct,
  moreWallCalendars,
  withEtsyUtm,
  type ShopListing,
} from "@/lib/prints";
import { publicAsset } from "@/lib/site";
import { cn } from "@/lib/utils";

type CalendarCard = {
  id: string;
  kind: string;
  name: string;
  summary: string;
  priceLabel: string;
  postage: string;
  image: { file: string; alt: string; width: number; height: number };
  detailsHref?: string;
  etsyUrl: string;
};

const HOME_CARD_IMAGES: Record<string, string> = {
  "shop/cut-flower-calendar-cover.webp": "shop/cut-flower-calendar-cover-480.webp",
  "shop/perpetual-calendar-cover.webp": "shop/perpetual-calendar-cover-480.webp",
};

function fromListing(item: ShopListing, kind: string): CalendarCard {
  return {
    id: item.id,
    kind,
    name: item.name,
    summary: item.summary,
    priceLabel: item.priceLabel,
    postage: item.postage,
    image: {
      ...item.image,
      file: HOME_CARD_IMAGES[item.image.file] ?? item.image.file,
      width: 480,
      height: 360,
    },
    etsyUrl: item.etsyUrl,
  };
}

/** The three printed £24 wall calendars, side by side. */
export function WallCalendarsSection() {
  const veg = getPrintProduct("calendar");
  const cards: CalendarCard[] = [
    {
      id: veg.id,
      kind: "2027 wall calendar",
      name: veg.name,
      summary: veg.summary,
      priceLabel: veg.priceLabel,
      postage: veg.postage,
      image: {
        file: "shop/preview-v2/veg2027-01-hero-kitchen-480.webp",
        alt: "Mockup of the Robin & Radish 2027 UK Vegetable Sowing Calendar hanging on a kitchen wall. A mockup, not a photograph.",
        width: 480,
        height: 360,
      },
      detailsHref: veg.path,
      etsyUrl: veg.etsyUrl,
    },
    fromListing(moreWallCalendars[0], "2027 wall calendar"),
    fromListing(moreWallCalendars[1], "Perpetual wall calendar"),
  ];

  return (
    <section id="wall-calendars" className="scroll-mt-20 bg-muted/30 py-12" aria-labelledby="wall-calendars-heading">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-robin">Printed wall calendars</p>
            <h2 id="wall-calendars-heading" className="mt-1 font-heading text-3xl sm:text-4xl">
              Our wall calendars
            </h2>
          </div>
          <Link href="/shop" className="hidden text-sm font-medium underline decoration-soil/60 underline-offset-2 hover:decoration-soil sm:block">
            View the shop
          </Link>
        </div>
        <p className="mt-3 max-w-3xl text-muted-foreground">
          Three A3 botanical wall calendars for UK gardens and kitchens. Each is £24, made to order, with free UK postage. The pictures are mockups, not photographs.
        </p>

        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <li key={card.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={publicAsset(card.image.file)}
                    alt={card.image.alt}
                    width={card.image.width}
                    height={card.image.height}
                    unoptimized
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-robin">{card.kind}</p>
                    <h3 className="mt-2 font-heading text-xl leading-snug">
                      {card.detailsHref ? (
                        <Link href={card.detailsHref} className="hover:underline">
                          {card.name}
                        </Link>
                      ) : (
                        card.name
                      )}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.summary}</p>
                  </div>
                  <div className="mt-4">
                    <p className="text-xl font-semibold text-foreground">
                      {card.priceLabel}
                      <span className="ml-2 text-sm font-normal text-muted-foreground">{card.postage}</span>
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={withEtsyUtm(card.etsyUrl, "home-calendars")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(buttonVariants({ size: "lg" }), "h-11 px-5 text-base")}
                      >
                        Buy on Etsy · {card.priceLabel}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                      {card.detailsHref ? (
                        <Link href={card.detailsHref} className={cn(buttonVariants({ variant: "outline" }), "h-10 px-4")}>
                          View details
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Smaller add-on section: printable planners and guides, plus the A3 wall chart and free checklist. */
export function PrintablePlannersSection() {
  const chart = getPrintProduct("chart");
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6" aria-labelledby="printables-heading">
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-7">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-robin">Add-ons</p>
            <h2 id="printables-heading" className="mt-1 font-heading text-2xl sm:text-3xl">
              Printable planners and guides
            </h2>
          </div>
          <a
            href={withEtsyUtm(ETSY_SHOP_URL, "home-printables")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-sm font-medium underline decoration-soil/60 underline-offset-2 hover:decoration-soil sm:block"
          >
            All printables on Etsy
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Instant PDF downloads to print at home and use alongside your calendar. Sold on our Etsy shop.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {digitalProducts.map((item) => (
            <li key={item.id}>
              <a
                href={withEtsyUtm(item.etsyUrl, "home-printables")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col justify-between rounded-xl border border-border bg-background p-4 transition-shadow hover:shadow-md"
              >
                <span className="text-sm font-medium leading-snug text-foreground">{item.name}</span>
                {item.note ? <span className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.note}</span> : null}
                <span className="mt-2 text-base font-semibold text-foreground">
                  {item.priceLabel}
                  <span className="sr-only"> on Etsy (opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm sm:hidden">
          <a
            href={withEtsyUtm(ETSY_SHOP_URL, "home-printables")}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline decoration-soil/60 underline-offset-2"
          >
            All printables on Etsy
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>

        <div className="mt-6 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
          <article className="flex gap-4 rounded-xl border border-border bg-background p-4">
            <Link href={chart.path} className="block w-24 shrink-0 overflow-hidden rounded-lg sm:w-28">
              <Image
                src={publicAsset(chart.cardImage.file)}
                alt={chart.cardImage.alt}
                width={chart.cardImage.width}
                height={chart.cardImage.height}
                unoptimized
                loading="lazy"
                className="h-auto w-full"
              />
            </Link>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-robin">Evergreen printed chart</p>
              <h3 className="mt-1 font-heading text-lg leading-snug">
                <Link href={chart.path} className="hover:underline">
                  {chart.name}
                </Link>
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {chart.priceLabel}, {chart.postage.toLowerCase()}
              </p>
              <Link href={chart.path} className="mt-2 inline-block text-sm font-medium underline decoration-soil/60 underline-offset-2">
                View the wall chart
              </Link>
            </div>
          </article>
          <article className="flex flex-col justify-between rounded-xl border-2 border-dashed border-leaf/40 bg-leaf/5 p-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-leaf">Free download</p>
              <h3 className="mt-1 font-heading text-lg">UK Sowing Checklist</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                A free 1-page A4 PDF showing what to sow indoors and outdoors each month. No sign-up needed.
              </p>
            </div>
            <div className="mt-3">
              <Link href="/free-sowing-checklist" className={cn(buttonVariants({ variant: "secondary" }), "h-10 px-4")}>
                Download free PDF
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
