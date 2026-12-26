import { statSync } from "node:fs";
import { PageBanner } from "@/components/page-banner";
import path from "node:path";
import Image from "next/image";
import Link from "@/components/app-link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { OtherPrintLink, PrintProductDetails } from "@/components/print-product-details";
import { ProductVideo } from "@/components/product-video";
import { buttonVariants } from "@/components/ui/button";
import { getPrintProduct } from "@/lib/prints";
import { pageMeta } from "@/lib/seo";
import { publicAsset } from "@/lib/site";
import { cn } from "@/lib/utils";

const product = getPrintProduct("chart");
const calendar = getPrintProduct("calendar");

const chartPdf = {
  file: "robin-radish-sowing-chart-A3.pdf",
  title: "A3 sowing wall chart PDF",
  detail: "1 page, evergreen, 41 crops. The same artwork as the printed wall chart, as a free digital file for a screen or a home printer.",
} as const;

/** Decimal megabytes of a file in public/, read at build time. */
function fileSize(file: string): string {
  const bytes = statSync(path.join(process.cwd(), "public", file)).size;
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}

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
  {
    q: "Is the free PDF the same as the printed chart?",
    a: "It uses the same artwork and the same sowing information. The free file is a digital A3 download for a screen or a home printer. The Etsy edition is a physical unframed A3 print on 170gsm matte paper, made to order, with free UK postage.",
  },
];

export default function SowingChartPage() {
  const size = fileSize(chartPdf.file);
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
      <PageBanner kind="lettuce-leaves" />
      <PrintProductDetails product={product} faqs={faqs} />

      <ProductVideo id="sowing-chart" className="mt-10" />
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
      <section className="mt-12 space-y-4">
        <h2 className="font-heading text-2xl">Free digital download</h2>
        <p className="leading-relaxed text-muted-foreground">
          This PDF uses the same artwork as the printed wall chart: an evergreen A3 landscape sheet of 41 vegetables and herbs. It is a free digital file, trimmed to A3, for a screen or a home printer. The physical print above is made to order and sold on Etsy.
        </p>
        <a
          href={publicAsset(chartPdf.file)}
          className={cn(buttonVariants({ size: "lg", variant: "outline" }), "h-auto min-h-11 w-full justify-start px-5 py-3 text-left text-base whitespace-normal")}
          download
        >
          <span>
            {chartPdf.title}
            <span className="mt-0.5 block text-sm font-normal text-muted-foreground">
              {chartPdf.detail} Free. {size}.
            </span>
          </span>
        </a>
        <figure className="overflow-hidden rounded-xl border border-border bg-card">
          <Image
            src={publicAsset("calendar/sowing-chart.webp")}
            alt="The Robin and Radish UK vegetable sowing and growing wall chart, A3 landscape, with 41 crop rows and month columns."
            width={1600}
            height={1132}
            unoptimized
            className="h-auto w-full"
          />
          <figcaption className="px-4 py-3 text-sm text-muted-foreground">Artwork: Robin & Radish. The free digital wall chart, trimmed to A3. A drawing, not a photograph.</figcaption>
        </figure>
      </section>
      <OtherPrintLink product={calendar} />
    </article>
  );
}
