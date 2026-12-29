import Image from "next/image";
import Link from "@/components/app-link";
import { PageBanner } from "@/components/page-banner";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PrintProductGrid } from "@/components/print-product-card";
import { ProductVideo } from "@/components/product-video";
import { buttonVariants } from "@/components/ui/button";
import {
  digitalProducts,
  ETSY_SHOP_URL,
  growingPlannerListing,
  isLiveEtsyUrl,
  moreWallCalendars,
  printProducts,
  withEtsyUtm,
} from "@/lib/prints";
import { productJsonLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { publicAsset } from "@/lib/site";

const description =
  "Printed A3 wall calendars at £24, a sowing wall chart at £18.99, and the £6 Growing Planner. Printed calendars and the chart include free UK postage.";

export const metadata = pageMeta({
  title: "Print calendars and wall chart",
  description,
  path: "/shop",
  imageFile: "shop/og-shop.jpg",
  imageAlt: "Mockups of the Robin & Radish 2027 sowing calendar and the evergreen A3 wall chart.",
});

const faqs = [
  {
    q: "Do you post outside the United Kingdom?",
    a: "The printed calendars and wall chart are sold for UK delivery, with free UK postage. Other countries may be added later, once postage is set for each one.",
  },
  {
    q: "Are the pictures photographs of the printed products?",
    a: "No. The pictures are mockups, and each one is labelled as such. The botanical plates on the calendar and chart are drawings, not photographs of one garden.",
  },
  {
    q: "Does the wall chart come with a frame?",
    a: "No. It is an unframed A3 print. Where a frame is shown, it is for illustration only.",
  },
  {
    q: "Is the wall chart for 2027 only?",
    a: "No. The wall chart has no year on it, so it can be used in any season. The wire-bound calendar is the 2027 edition.",
  },
];

export default function ShopPage() {
  const calendars = moreWallCalendars;
  const planner = growingPlannerListing;
  const calendar = printProducts.find((product) => product.id === "calendar");
  const chart = printProducts.find((product) => product.id === "chart");

  return (
    <article className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      {calendar ? (
        <JsonLd
          data={productJsonLd({
            name: calendar.name,
            description: calendar.description,
            path: calendar.path,
            imageFiles: calendar.images.map((image) => image.file),
            priceGbp: calendar.priceGbp,
            sku: calendar.sku,
            offerUrl: isLiveEtsyUrl(calendar.etsyUrl) ? calendar.etsyUrl : undefined,
          })}
        />
      ) : null}
      {chart ? (
        <JsonLd
          data={productJsonLd({
            name: chart.name,
            description: chart.description,
            path: chart.path,
            imageFiles: chart.images.map((image) => image.file),
            priceGbp: chart.priceGbp,
            sku: chart.sku,
            offerUrl: isLiveEtsyUrl(chart.etsyUrl) ? chart.etsyUrl : undefined,
          })}
        />
      ) : null}
      {calendars.map((item) => (
        <JsonLd
          key={item.id}
          data={productJsonLd({
            name: item.name,
            description: item.summary,
            path: "/shop",
            imageFiles: [item.image.file],
            priceGbp: item.priceGbp,
            sku: item.id,
            offerUrl: isLiveEtsyUrl(item.etsyUrl) ? item.etsyUrl : undefined,
          })}
        />
      ))}
      <JsonLd
        data={productJsonLd({
          name: planner.name,
          description: planner.summary,
          path: "/shop",
          imageFiles: [planner.image.file],
          priceGbp: planner.priceGbp,
          sku: planner.id,
          offerUrl: isLiveEtsyUrl(planner.etsyUrl) ? planner.etsyUrl : undefined,
          digital: true,
        })}
      />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }]} />
      <header className="max-w-3xl">
        <p className="text-sm font-semibold text-robin">Prints</p>
        <h1 className="mt-2 font-heading text-4xl sm:text-5xl">Print calendars and wall chart</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Printed A3 wall calendars for UK vegetable gardens, flower gardens and kitchens: the 2027 vegetable sowing calendar, the 2027 cut flower calendar and the dateless seasonal fruit and veg calendar, each £24. There is also an evergreen A3 sowing and growing wall chart at £18.99. All are designed by Robin &amp; Radish, made to order, and sold for UK delivery with free postage. Dates are typical for a UK year, not a forecast for one garden.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          The same months are on the{" "}
          <Link href="/planner" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            sowing planner
          </Link>{" "}
          and on{" "}
          <Link href="/what-to-sow" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            what to sow by month
          </Link>
          . Buying is through Etsy. Those links are to our own listings, not affiliate links. Free digital A3 PDFs of the same artwork are on the{" "}
          <Link href="/sowing-calendar-2027" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            calendar
          </Link>{" "}
          and{" "}
          <Link href="/sowing-chart" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            wall chart
          </Link>{" "}
          pages, for a screen or a home printer.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Planning notes that sit with these prints:{" "}
          <Link href="/guides/uk-vegetable-harvest-calendar" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            harvest calendar
          </Link>
          ,{" "}
          <Link href="/guides/uk-vegetable-spacing-guide" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            spacing guide
          </Link>
          ,{" "}
          <Link href="/rotation-planner" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            crop rotation planner
          </Link>
          {" "}and{" "}
          <Link href="/guides/best-gifts-uk-allotment-gardeners" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            gifts for allotment gardeners
          </Link>
          ,{" "}
          <Link href="/guides/growing-vegetables-small-uk-garden" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            small UK garden
          </Link>
          {" "}and{" "}
          <Link href="/guides/last-frost-planting-out" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            last frost and planting out
          </Link>
          .
        </p>
      </header>
      <PageBanner kind="lettuce-leaves" />

      <section className="mt-10" aria-labelledby="shop-calendars-heading">
        <h2 id="shop-calendars-heading" className="font-heading text-3xl">
          Wall calendars and wall chart
        </h2>
        <div className="mt-6">
          <PrintProductGrid products={printProducts} />
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {calendars.map((item) => (
            <article key={item.id} id={item.id} className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card">
              <Image
                src={publicAsset(item.image.file)}
                alt={item.image.alt}
                width={item.image.width}
                height={item.image.height}
                unoptimized
                className="h-auto w-full"
              />
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-robin">{item.kind}</p>
                <h3 className="mt-2 font-heading text-2xl">{item.name}</h3>
                <p className="mt-2 text-lg font-semibold text-foreground">
                  {item.priceLabel}
                  <span className="ml-2 text-sm font-normal text-muted-foreground">{item.postage}</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span aria-hidden="true" className="text-robin">·</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                {item.videoId ? (
                  <ProductVideo id={item.videoId} headingLevel="h3" showHeading={false} className="mt-5" />
                ) : null}
                <div className="mt-5">
                  <a
                    href={withEtsyUtm(item.etsyUrl, "shop-" + item.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ size: "lg" }) + " h-11 px-5 text-base"}
                  >
                    Buy on Etsy · {item.priceLabel}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14 border-t border-border pt-10" aria-labelledby="printables-heading">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-robin">Printable add-ons</p>
          <h2 id="printables-heading" className="mt-1 font-heading text-3xl">
            Printable planners and guides
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Instant PDF downloads to print at home and use alongside your calendar, sold on our Etsy shop.
          </p>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <article id={planner.id} className="flex scroll-mt-24 flex-col overflow-hidden rounded-xl border border-border bg-card">
            <Image
              src={publicAsset(planner.image.file)}
              alt={planner.image.alt}
              width={planner.image.width}
              height={planner.image.height}
              unoptimized
              className="h-auto w-full"
            />
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-robin">{planner.kind}</p>
              <h3 className="mt-2 font-heading text-2xl">{planner.name}</h3>
              <p className="mt-2 text-lg font-semibold text-foreground">{planner.priceLabel}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{planner.summary}</p>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                {planner.highlights.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span aria-hidden="true" className="text-robin">·</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              {planner.videoId ? (
                <ProductVideo id={planner.videoId} headingLevel="h3" showHeading={false} className="mt-5" />
              ) : null}
              <div className="mt-5">
                <a
                  href={withEtsyUtm(planner.etsyUrl, "shop-growing-planner")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ size: "lg" }) + " h-11 px-5 text-base"}
                >
                  Buy on Etsy · {planner.priceLabel}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </article>
          <div>
            <ul className="grid gap-3">
              {digitalProducts
                .filter((item) => item.id !== "growing-planner")
                .map((item) => (
                  <li key={item.id}>
                    <a
                      href={withEtsyUtm(item.etsyUrl, "shop-printables")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start justify-between gap-4 rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-md"
                    >
                      <span>
                        <span className="block font-medium leading-snug text-foreground">{item.name}</span>
                        {item.note ? <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{item.note}</span> : null}
                        <span className="sr-only"> (opens the Etsy listing in a new tab)</span>
                      </span>
                      <span className="shrink-0 font-semibold text-foreground">{item.priceLabel}</span>
                    </a>
                  </li>
                ))}
            </ul>
            <p className="mt-4 text-sm">
              <a
                href={withEtsyUtm(ETSY_SHOP_URL, "shop-printables-all")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium underline decoration-soil/60 underline-offset-2"
              >
                See all printable planners and guides on Etsy
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </div>
      </section>
      <FaqList faqs={faqs} />
    </article>
  );
}
