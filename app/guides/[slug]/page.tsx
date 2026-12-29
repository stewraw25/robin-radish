import type { Metadata } from "next";
import { PageBanner } from "@/components/page-banner";
import Link from "@/components/app-link";
import { notFound } from "next/navigation";
import { AffiliateNotice } from "@/components/affiliate-notice";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PrintGuideButton } from "@/components/print-guide-button";
import { GuideBody } from "@/components/guide-body";
import { JsonLd } from "@/components/json-ld";
import { formatLongDate } from "@/lib/dates";
import { cropsForGrowGuide, UK_REGION_NOTE, whenToSowMonths } from "@/lib/crop-care";
import { getGuide, getGuides } from "@/lib/guides";
import { ETSY_CALENDAR_URL, withEtsyUtm } from "@/lib/prints";
import { articleJsonLd, faqJsonLd } from "@/lib/schema";
import { QuickAnswer } from "@/components/quick-answer";
import { pageMeta } from "@/lib/seo";
import { BYLINE } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams() {
  return getGuides().map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return pageMeta({
    title: guide.seoTitle || guide.title,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    type: "article",
  });
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const path = `/guides/${guide.slug}`;
  const sameCategory = getGuides().filter((item) => item.category === guide.category && item.slug !== guide.slug);
  const start = Math.max(
    0,
    sameCategory.findIndex((item) => item.slug > guide.slug),
  );
  const others = [...sameCategory.slice(start), ...sameCategory.slice(0, start)].slice(0, 4);
  const monthCrops = cropsForGrowGuide(guide.slug);

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.title, path },
        ]}
      />
      <header className="mb-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="font-heading text-4xl">{guide.title}</h1>
          <PrintGuideButton className="mt-1 shrink-0" />
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          By {BYLINE} · {formatLongDate(guide.date)}
          {guide.updated ? <> · Updated {formatLongDate(guide.updated)}</> : null}
        </p>
        <p className="mt-4 text-lg text-muted-foreground">{guide.description}</p>
      </header>
      {monthCrops.length > 0 ? (
        <QuickAnswer title="UK sowing, planting and harvest">
          {monthCrops.map((crop) => (
            <p key={crop.slug}>
              {whenToSowMonths(crop)} {crop.note}
            </p>
          ))}
          <p>{UK_REGION_NOTE}</p>
        </QuickAnswer>
      ) : guide.slug === "growing-in-containers" || guide.slug === "growing-vegetables-small-uk-garden" ? (
        <QuickAnswer title="UK sowing, planting and harvest">
          <p>
            Sowing months stay the same in a pot or a small bed. Use the sowing planner and each crop page for the south and north ranges. {UK_REGION_NOTE}
          </p>
        </QuickAnswer>
      ) : null}
      <PageBanner kind="kale" />
      {guide.hasShopLinks ? (
        <div className="mb-6">
          <AffiliateNotice />
        </div>
      ) : null}
      <GuideBody blocks={guide.blocks} />
      <aside className="mt-10 rounded-xl border border-border bg-muted/40 p-6" aria-label="Robin & Radish sowing prints">
        <p className="text-xs font-semibold uppercase tracking-wide text-robin">Robin &amp; Radish prints</p>
        <h2 className="mt-1 font-heading text-2xl">Keep UK sowing months on your wall</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          See our{" "}
          <Link href="/sowing-calendar-2027" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            2027 UK Vegetable Sowing Calendar
          </Link>{" "}
          (with a free printable A3 PDF) or browse the{" "}
          <Link href="/sowing-chart" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            evergreen A3 sowing wall chart
          </Link>{" "}
          and printable planners in our{" "}
          <Link href="/shop" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            print shop
          </Link>
          . The undated{" "}
          <Link href="/shop#uk-growing-planner-pack" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            UK Growing Planner Pack
          </Link>{" "}
          is £6. Our other two £24 A3 wall calendars are the{" "}
          <Link
            href="/shop#cut-flower-calendar-2027"
            className="font-medium text-foreground underline decoration-soil/60 underline-offset-2"
          >
            2027 UK Cut Flower &amp; Flower Garden Sowing Calendar
          </Link>{" "}
          and the{" "}
          <Link
            href="/shop#seasonal-fruit-veg-kitchen-calendar"
            className="font-medium text-foreground underline decoration-soil/60 underline-offset-2"
          >
            dateless UK Seasonal Fruit &amp; Veg Kitchen Calendar
          </Link>
          , both with free UK postage.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <a
            href={withEtsyUtm(ETSY_CALENDAR_URL, "guide-" + guide.slug)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground hover:opacity-90"
          >
            Buy the 2027 calendar on Etsy · £24
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link
            href="/shop"
            className="inline-flex min-h-11 items-center rounded-md border border-border bg-background px-4 py-2 font-medium text-foreground hover:bg-muted"
          >
            View all prints
          </Link>
        </div>
      </aside>
      {others.length > 0 ? (
        <aside className="mt-12 border-t border-border pt-6">
          <h2 className="font-heading text-xl">More guides</h2>
          <ul className="mt-3 space-y-2">
            {others.map((item) => (
              <li key={item.slug}>
                <Link href={`/guides/${item.slug}`} className="inline-flex min-h-11 items-center underline decoration-soil/60 underline-offset-2">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      ) : null}
      <JsonLd
        data={articleJsonLd({
          title: guide.title,
          description: guide.description,
          path,
          datePublished: guide.date,
          dateModified: guide.updated,
        })}
      />
      <JsonLd data={faqJsonLd(guide.faqs)} />
    </article>
  );
}
