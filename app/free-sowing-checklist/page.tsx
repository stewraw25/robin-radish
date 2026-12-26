import { statSync } from "node:fs";
import { PageBanner } from "@/components/page-banner";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/app-link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { buttonVariants } from "@/components/ui/button";
import { ETSY_SHOP_URL, withEtsyUtm } from "@/lib/prints";
import { pageMeta } from "@/lib/seo";
import { absoluteUrl, publicAsset } from "@/lib/site";
import { cn } from "@/lib/utils";

const CHECKLIST_FILE = "robin-radish-uk-monthly-sowing-checklist.pdf";

function checklistSizeLabel(): string {
  const bytes = statSync(path.join(process.cwd(), "public", CHECKLIST_FILE)).size;
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1000))} KB`;
}

export const metadata: Metadata = pageMeta({
  title: "Free UK monthly sowing checklist (A4 PDF)",
  description:
    "Download our free 1-page A4 UK Year-Round Sowing Quick-Check PDF. Covers what to sow indoors and outdoors from January to December, aligned to British frost dates.",
  path: "/free-sowing-checklist",
  imageFile: "/shop/free-sowing-checklist-preview.webp",
  imageAlt: "Preview of the Robin & Radish 1-page A4 UK Year-Round Sowing Quick-Check printable PDF",
});

export default function FreeSowingChecklistPage() {
  const sizeLabel = checklistSizeLabel();
  const pdfHref = publicAsset(`/${CHECKLIST_FILE}`);
  const etsyHref = withEtsyUtm(ETSY_SHOP_URL, "free-sowing-checklist");

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Free UK Year-Round Sowing Quick-Check (A4 PDF)",
    url: absoluteUrl("/free-sowing-checklist"),
    description:
      "Free 1-page A4 printable UK monthly sowing checklist covering indoor and outdoor sowings from January to December.",
    mainEntity: {
      "@type": "DigitalDocument",
      name: "Robin & Radish UK Year-Round Sowing Quick-Check",
      encodingFormat: "application/pdf",
      url: absoluteUrl(`/${CHECKLIST_FILE}`),
      isAccessibleForFree: true,
      inLanguage: "en-GB",
    },
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={structuredData} />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "What to sow", path: "/what-to-sow" },
          { name: "Free sowing checklist", path: "/free-sowing-checklist" },
        ]}
      />

      <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div>
          <p className="text-sm font-semibold text-robin">Free UK printable · 1-page A4 PDF</p>
          <h1 className="mt-2 font-heading text-4xl tracking-tight sm:text-5xl">
            UK Year-Round Sowing Quick-Check
          </h1>
          <PageBanner kind="lettuce-leaves" />
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            One clean A4 sheet for the potting shed door, kitchen noticeboard or allotment binder. It shows what to sow indoors under cover and outdoors in beds every month from January to December, tailored to British frost dates.
          </p>

          <ul className="mt-5 space-y-2 text-sm text-foreground/90">
            <li>• All 12 months at a glance with indoor / under-cover and outdoor sowing cues</li>
            <li>• North of England &amp; Scotland reminder (shift spring outdoor sowings 1–2 weeks later)</li>
            <li>• Monthly tick boxes so you can mark off each batch as it goes into trays or soil</li>
            <li>• Ready to print at home at 100% scale on standard A4 paper ({sizeLabel} PDF)</li>
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={pdfHref}
              download={CHECKLIST_FILE}
              className={cn(buttonVariants({ size: "lg" }))}
            >
              Download free A4 PDF ({sizeLabel})
            </a>
            <a
              href={etsyHref}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              Visit RobinRadishPrints on Etsy
            </a>
          </div>

          <div className="mt-8 rounded-xl border border-border bg-card p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-robin">
              Monthly email reminders
            </p>
            <h2 className="mt-1 font-heading text-xl">Direct download — no email gate today</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              This sheet is a straight free download with nothing to sign up for. We will connect an optional UK monthly sowing newsletter here once we choose our email provider. Until then, you can check{" "}
              <Link href="/this-week" className="font-medium text-foreground underline underline-offset-2">
                This week in the garden
              </Link>{" "}
              or follow{" "}
              <a
                href={etsyHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground underline underline-offset-2"
              >
                RobinRadishPrints on Etsy
              </a>{" "}
              for new printable planners and A3 wall calendars.
            </p>
          </div>
        </div>

        <figure className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <div className="overflow-hidden rounded-lg border border-border/70 bg-secondary/40">
            <Image
              src={publicAsset("/shop/free-sowing-checklist-preview.webp")}
              alt="Preview of the Robin & Radish 1-page A4 UK Year-Round Sowing Quick-Check printable PDF"
              width={1200}
              height={1696}
              className="h-auto w-full"
              priority
            />
          </div>
          <figcaption className="mt-3 text-center text-xs text-muted-foreground">
            1-page A4 PDF · Print in colour or black-and-white at 100% scale.
          </figcaption>
        </figure>
      </section>

      <section className="mt-12 border-t border-border pt-8">
        <h2 className="font-heading text-2xl">More UK sowing guides &amp; prints</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Pair the quick-check sheet with our month-by-month guides or printed A3 calendars for the wall.
        </p>
        <p className="mt-4 text-sm">
          <Link href="/what-to-sow" className="font-medium underline decoration-soil/60 underline-offset-2">
            What to sow by month
          </Link>
          <span className="text-muted-foreground"> · </span>
          <Link href="/planner" className="font-medium underline decoration-soil/60 underline-offset-2">
            Interactive sowing planner
          </Link>
          <span className="text-muted-foreground"> · </span>
          <Link href="/sowing-calendar-2027" className="font-medium underline decoration-soil/60 underline-offset-2">
            2027 A3 sowing calendar
          </Link>
          <span className="text-muted-foreground"> · </span>
          <Link href="/sowing-chart" className="font-medium underline decoration-soil/60 underline-offset-2">
            A3 sowing wall chart
          </Link>
          <span className="text-muted-foreground"> · </span>
          <Link href="/shop" className="font-medium underline decoration-soil/60 underline-offset-2">
            Robin &amp; Radish shop
          </Link>
        </p>
      </section>
    </div>
  );
}
