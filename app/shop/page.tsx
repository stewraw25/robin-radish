import Link from "@/components/app-link";
import { PageBanner } from "@/components/page-banner";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { PrintProductGrid } from "@/components/print-product-card";
import { ProductVideo, type ProductVideoId } from "@/components/product-video";
import { buttonVariants } from "@/components/ui/button";
import { comingSoonPrints, ETSY_SHOP_URL, printProducts, withEtsyUtm } from "@/lib/prints";
import { pageMeta } from "@/lib/seo";

const description =
  "Buy the 2027 UK vegetable sowing calendar and the A3 sowing wall chart. Calendar £24.99, chart £18.99, both with free UK postage.";

export const metadata = pageMeta({
  title: "Print calendar and wall chart",
  description,
  path: "/shop",
  imageFile: "shop/og-shop.jpg",
  imageAlt: "Mockups of the Robin & Radish 2027 sowing calendar and the evergreen A3 wall chart.",
});

const faqs = [
  {
    q: "Do you post outside the United Kingdom?",
    a: "At launch the printed calendar and wall chart are sold for UK delivery, with free UK postage. Other countries may be added later, once postage is set for each one.",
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

/** Product videos for the prints that do not have their own page yet. */
const comingSoonVideos: Record<string, ProductVideoId> = {
  "cut-flower-calendar-2027": "cut-flower-calendar",
  "seasonal-fruit-veg-kitchen-calendar": "perpetual-calendar",
  "uk-growing-planner-pack": "growing-planner",
};

export default function ShopPage() {
  return (
    <article className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }]} />
      <header className="max-w-3xl">
        <p className="text-sm font-semibold text-robin">Prints</p>
        <h1 className="mt-2 font-heading text-4xl sm:text-5xl">Print calendar and wall chart</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Two prints for a UK vegetable garden or allotment: a 2027 A3 wire-bound sowing calendar, and an evergreen A3 sowing and growing wall chart. Both are designed by Robin & Radish, made to order, and sold for UK delivery with free postage. Dates are typical for a UK year, not a forecast for one garden.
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
      </header>
      <PageBanner kind="lettuce-leaves" />
      <div className="mt-10">
        <PrintProductGrid products={printProducts} />
      </div>
            <section className="mt-14 border-t border-border pt-10" aria-labelledby="coming-soon-heading">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-robin">Next in the studio</p>
          <h2 id="coming-soon-heading" className="mt-1 font-heading text-3xl">
            Coming soon from Robin &amp; Radish
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            We are preparing three more UK gardening and kitchen prints for our Etsy shop. Prices and buy buttons will only go live once each print proof has been checked.
          </p>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {comingSoonPrints.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-5"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-robin">
                  {item.format}
                </p>
                <h3 className="mt-2 font-heading text-xl leading-snug">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>
                <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span aria-hidden="true" className="text-robin">·</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {comingSoonVideos[item.id] ? (
                <ProductVideo
                  id={comingSoonVideos[item.id]}
                  headingLevel="h3"
                  showHeading={false}
                  className="mt-5"
                />
              ) : null}
              <p className="mt-5 inline-flex w-fit items-center rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
                Coming soon — not yet listed
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-xl border border-border bg-muted/40 p-6">
          <h3 className="font-heading text-xl">Get launch updates &amp; free printable sowing sheets</h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            We do not run a separate mailing list yet. The quickest way to hear when the cut-flower calendar, dateless seasonal kitchen calendar and growing planner pack go live is to follow our Etsy shop directly — Etsy notifies followers when new prints are listed. In the meantime, you can download the free printable A3 PDFs from our{" "}
            <Link href="/sowing-calendar-2027" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
              2027 sowing calendar
            </Link>{" "}
            and{" "}
            <Link href="/sowing-chart" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
              evergreen wall chart
            </Link>{" "}
            pages.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={withEtsyUtm(ETSY_SHOP_URL, "shop-coming-soon-follow")}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "lg" })}
            >
              Follow RobinRadishPrints on Etsy
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link
              href="/sowing-calendar-2027"
              className={buttonVariants({ size: "lg", variant: "outline" })}
            >
              See the 2027 calendar &amp; free PDF
            </Link>
          </div>
        </div>
      </section>
      <FaqList faqs={faqs} />
    </article>
  );
}
