import { statSync } from "node:fs";
import { PageBanner } from "@/components/page-banner";
import path from "node:path";
import Image from "next/image";
import Link from "@/components/app-link";
import { AffiliateNotice } from "@/components/affiliate-notice";
import { AmazonSearchList } from "@/components/amazon-search-list";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EtsyBuyLink } from "@/components/etsy-buy-link";
import { OtherPrintLink, PrintProductDetails } from "@/components/print-product-details";
import { PrintGuideButton } from "@/components/print-guide-button";
import { ProductVideo } from "@/components/product-video";
import { ShopList } from "@/components/shop-list";
import { buttonVariants } from "@/components/ui/button";
import { getPrintProduct } from "@/lib/prints";
import { pageMeta } from "@/lib/seo";
import { publicAsset } from "@/lib/site";
import { cn } from "@/lib/utils";

const product = getPrintProduct("calendar");
const chart = getPrintProduct("chart");

const downloads = [
  {
    file: "robin-radish-sowing-calendar-2027-A3.pdf",
    title: "Full A3 calendar PDF",
    detail: "13 pages (cover and January to December). The same artwork as the printed calendar, as a free digital file for a screen or a home printer.",
  },
  {
    file: "robin-radish-sowing-chart-A3.pdf",
    title: "A3 sowing wall chart PDF",
    detail: "1 page, evergreen, 41 crops. The same artwork as the printed wall chart, as a free digital file.",
  },
  {
    file: "robin-radish-sowing-calendar-2027-march-A4-sample.pdf",
    title: "A4 March sample",
    detail: "The March 2027 page, scaled to A4 for a home printer.",
  },
] as const;

/** Decimal megabytes of a file in public/, read at build time. */
function fileSize(file: string): string {
  const bytes = statSync(path.join(process.cwd(), "public", file)).size;
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}

export const metadata = pageMeta({
  title: "2027 UK vegetable sowing calendar",
  description:
    "2027 UK gardening and vegetable seed sowing calendar: A3 wire-bound allotment calendar, plus a free printable PDF. £24 with free UK postage.",
  path: "/sowing-calendar-2027",
  imageFile: product.ogImage,
  imageAlt: product.cardImage.alt,
});

const faqs = [
  {
    q: "What size is the printed calendar?",
    a: "A3 portrait, 297 × 420 mm. It is wire-bound along the top with a hanging hook, printed on 250gsm silk paper, with a cover and one page for each month (13 pages) plus a blank back page. It is unframed.",
  },
  {
    q: "Do you post outside the United Kingdom?",
    a: "The printed calendar is sold for UK delivery, with free UK postage.",
  },
  {
    q: "Are the listing pictures photographs of a printed copy?",
    a: "No. They are mockups, and each one is labelled as such. The plates on the calendar are drawings, not photographs of one garden.",
  },
  {
    q: "Are the free PDFs on this page the same as the printed calendar?",
    a: "They use the same artwork and the same sowing information. The free files are a digital A3 download for a screen or a home printer. The Etsy edition is a physical A3 wire-bound calendar on 250gsm silk, made to order, with free UK postage.",
  },
  {
    q: "Is this a 2027 growing calendar?",
    a: "Yes. It is a UK vegetable sowing calendar for 2027, which is also a growing calendar for those crops. It is not a farming calendar.",
  },
  {
    q: "Can I use it as a 2027 allotment calendar?",
    a: "Yes. The sowing months, garden jobs and south and north lists are written for allotments as well as kitchen gardens, so it works as a 2027 allotment calendar or gardener's calendar. Dates are typical for a UK year, not a forecast for one plot.",
  },
  {
    q: "Is there a printable seed sowing calendar for the UK?",
    a: "Yes. The full A3 calendar PDF and the A4 March sample further down this page are free to download and print at home. They use the same artwork and sowing information as the printed A3 wire-bound calendar.",
  },
  {
    q: "Can I start using the 2027 calendar in January?",
    a: "Yes. January is the first month page. Most outdoor sowing still waits, but the January jobs, the south and north lists, and the planning notes are there for the start of the 2027 growing year.",
  },
];

export default function SowingCalendarPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
          { name: "2027 sowing calendar", path: "/sowing-calendar-2027" },
        ]}
      />
      <header>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-robin">A3 wall calendar</p>
            <h1 className="mt-2 font-heading text-4xl sm:text-5xl">{product.name}</h1>
          </div>
          <PrintGuideButton className="mt-0.5 shrink-0" />
        </div>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          A 2027 gardening and sowing calendar for UK vegetable gardens and allotments. Each month has its own botanical drawing, and the date squares carry sowing dates, moon phases and garden jobs. Crop months follow the same south and north lists as the{" "}
          <Link href="/planner" className="underline decoration-soil/60 underline-offset-2">
            sowing planner
          </Link>
          . South is southern England, the Midlands and much of Wales. North is northern England and Scotland, where that list differs. Bank holidays on the sheet are England and Wales. In Ireland, read{" "}
          <Link href="/ie/sowing" className="underline decoration-soil/60 underline-offset-2">
            sowing times in Ireland
          </Link>{" "}
          before treating these months as local.
        </p>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          This is the 2027 edition, for the growing year that starts in January 2027. The wall chart is undated, so it can stay up after that year. Late-winter bed work is in{" "}
          <Link href="/guides/getting-allotment-ready-for-spring" className="underline decoration-soil/60 underline-offset-2">
            preparing a UK allotment for spring
          </Link>
          .
        </p>
      </header>
      <PageBanner kind="lettuce-leaves" />
      <PrintProductDetails product={product} faqs={faqs} />

      <ProductVideo id="veg-sowing-calendar-2027" className="mt-10" />
      <OtherPrintLink product={chart} />

      <section className="mt-12 space-y-4">
        <h2 className="font-heading text-2xl">Free digital downloads</h2>
        <p className="leading-relaxed text-muted-foreground">
          These PDFs use the same artwork as the printed calendar and wall chart: the 2027 13-page calendar, and the evergreen 41-crop chart. They are free digital files, trimmed to A3 (the March sample is A4), for a screen or a home printer. The physical editions above are made to order and sold on Etsy.
        </p>
        <ul className="grid gap-3">
          {downloads.map((item) => {
            const size = fileSize(item.file);
            return (
              <li key={item.file}>
                <a
                  href={publicAsset(item.file)}
                  className={cn(buttonVariants({ size: "lg", variant: "outline" }), "h-auto min-h-11 w-full justify-start px-5 py-3 text-left text-base whitespace-normal")}
                  download
                >
                  <span>
                    {item.title}
                    <span className="mt-0.5 block text-sm font-normal text-muted-foreground">
                      {item.detail} Free. {size}.
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Jobs on the printed calendar and on these sheets are written for the whole month. The list does not pin a sowing to one day, or to early, mid or late, except where the printed calendar writes a window of days in a date square. The plates are drawings made for this calendar. They are not photographs.
        </p>
        <p className="text-sm leading-relaxed">
          <Link href="/what-to-sow" className="underline decoration-soil/60 underline-offset-2">
            What to sow by month
          </Link>
          <span className="text-muted-foreground">, </span>
          <Link href="/guides/january-gardening-jobs" className="underline decoration-soil/60 underline-offset-2">
            January jobs
          </Link>
          <span className="text-muted-foreground">, </span>
          <Link href="/guides/hardening-off" className="underline decoration-soil/60 underline-offset-2">
            hardening off
          </Link>
          <span className="text-muted-foreground"> and </span>
          <Link href="/guides/successional-sowing" className="underline decoration-soil/60 underline-offset-2">
            sowing little and often
          </Link>
          <span className="text-muted-foreground"> use the same months. For the 2027 bed plan, see </span>
          <Link href="/guides/planning-a-veg-plot-2027" className="underline decoration-soil/60 underline-offset-2">
            planning a vegetable plot for 2027
          </Link>
          <span className="text-muted-foreground">. For sowing under glass, see the </span>
          <Link href="/guides/unheated-greenhouse-and-polytunnel-sowing" className="underline decoration-soil/60 underline-offset-2">
            unheated greenhouse and polytunnel sowing guide
          </Link>
          <span className="text-muted-foreground">. For raising seedlings and cuttings, see the </span>
          <Link href="/guides/seed-starting-propagation-and-cuttings-uk" className="underline decoration-soil/60 underline-offset-2">
            UK seed starting, propagation and cuttings guide
          </Link>
          <span className="text-muted-foreground">, and for pots and balconies, the </span>
          <Link href="/guides/patio-balcony-and-container-veg-uk" className="underline decoration-soil/60 underline-offset-2">
            UK patio, balcony and container veg guide
          </Link>
          <span className="text-muted-foreground">.</span>
        </p>
        <figure className="overflow-hidden rounded-xl border border-border bg-card">
          <Image
            src={publicAsset("calendar/cover.webp")}
            alt="Cover of the Robin and Radish UK sowing calendar for 2027, with a radish and robin plate."
            width={1131}
            height={1600}
            unoptimized
            className="h-auto w-full"
          />
          <figcaption className="px-4 py-3 text-sm text-muted-foreground">Artwork: Robin & Radish. Cover from the free digital calendar PDF. A drawing, not a photograph.</figcaption>
        </figure>
      </section>

      <section className="mt-10 rounded-xl border border-border bg-card p-5 print:hidden" aria-labelledby="calendar-buy-heading">
        <h2 id="calendar-buy-heading" className="font-heading text-2xl">
          Get the printed 2027 calendar
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          The printed edition is the A3 wire-bound calendar on 250gsm silk, made to order and sold on Etsy for {product.priceLabel}, with {product.postage.toLowerCase()}.
        </p>
        <div className="mt-4">
          <EtsyBuyLink product={product} />
        </div>
      </section>

      <section className="mt-10 space-y-4 print:hidden">
        <h2 className="font-heading text-2xl">Seed and sowing kit</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          If you are buying seed or trays to use with the calendar, these are searches and shops, not a ranking or a particular product.
        </p>
        <AffiliateNotice />
        <AmazonSearchList ids={["vegetable-seeds", "seed-trays", "seed-compost"]} />
        <ShopList ids={["thompson-morgan", "crocus"]} />
      </section>

      <section className="mt-10 rounded-xl border border-border bg-card p-5" aria-labelledby="calendar-signup-heading">
        <h2 id="calendar-signup-heading" className="font-heading text-2xl">
          Email sign-up coming soon
        </h2>
        <p id="calendar-signup-note" className="mt-3 leading-relaxed text-muted-foreground">
          Coming soon. This box is a placeholder. It is switched off, so it does not collect an address and it sends nothing. There is no mailing list on this site yet. The note on{" "}
          <Link href="/privacy" className="underline decoration-soil/60 underline-offset-2">
            privacy
          </Link>{" "}
          says the same.
        </p>
        <fieldset disabled className="mt-4 min-w-0 border-0 p-0">
          <legend className="sr-only">Email sign-up, coming soon and switched off</legend>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="grid min-w-0 flex-1 gap-1.5">
              <label htmlFor="calendar-signup-email" className="text-sm font-medium text-foreground">
                Email address
              </label>
              <input
                id="calendar-signup-email"
                type="email"
                inputMode="email"
                autoComplete="off"
                aria-describedby="calendar-signup-note"
                className="h-11 w-full rounded-lg border border-border bg-muted px-3 text-base text-foreground"
              />
            </div>
            <button
              type="button"
              className="h-11 shrink-0 rounded-lg border border-border bg-muted px-4 text-base font-medium text-foreground"
            >
              Sign up coming soon
            </button>
          </div>
        </fieldset>
      </section>
    </article>
  );
}
