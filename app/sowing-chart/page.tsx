import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { OtherPrintLink, PrintProductDetails } from "@/components/print-product-details";
import { getPrintProduct } from "@/lib/prints";
import { pageMeta } from "@/lib/seo";

const product = getPrintProduct("chart");
const calendar = getPrintProduct("calendar");

export const metadata = pageMeta({
  title: "UK vegetable sowing wall chart",
  description:
    "A3 landscape UK vegetable sowing wall chart for allotments, with 41 crops, half-month bars and a frost strip. £18.99, free UK postage, unframed.",
  path: "/sowing-chart",
  imageFile: product.ogImage,
  imageAlt: product.cardImage.alt,
});

const faqs = [
  {
    q: "Is this wall chart dated to a year?",
    a: "No. There is no year on the sheet, so it can hang in any season. The matching wire-bound calendar is the 2027 edition.",
  },
  {
    q: "Does it come with a frame?",
    a: "No. It is an unframed A3 landscape print. Where a listing picture shows a frame, that frame is for illustration only and is not included.",
  },
  {
    q: "How many crops are on the chart?",
    a: "41 vegetables and herbs, in eight groups: roots and potatoes, brassicas, legumes, salads and leaves, alliums, cucurbits and tender crops, herbs, and perennials (rhubarb and asparagus).",
  },
  {
    q: "Do you post outside the United Kingdom?",
    a: "At launch this print is sold for UK delivery, with free UK postage.",
  },
];

export default function SowingChartPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
          { name: "Sowing wall chart", path: "/sowing-chart" },
        ]}
      />
      <header>
        <p className="text-sm font-semibold text-robin">A3 wall chart</p>
        <h1 className="mt-2 font-heading text-4xl sm:text-5xl">{product.name}</h1>
      </header>
      <PrintProductDetails product={product} faqs={faqs} />
      <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
        The south and north lists match the{" "}
        <Link href="/planner" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
          sowing planner
        </Link>{" "}
        and{" "}
        <Link href="/what-to-sow" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
          what to sow by month
        </Link>
        . Pumpkins and squash, rhubarb and asparagus appear on this chart.
      </p>
      <OtherPrintLink product={calendar} />
    </article>
  );
}
