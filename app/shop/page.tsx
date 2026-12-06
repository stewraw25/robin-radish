import Link from "@/components/app-link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { PrintProductGrid } from "@/components/print-product-card";
import { printProducts } from "@/lib/prints";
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
      <div className="mt-10">
        <PrintProductGrid products={printProducts} />
      </div>
      <FaqList faqs={faqs} />
    </article>
  );
}
