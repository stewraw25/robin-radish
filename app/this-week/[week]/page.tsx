import type { Metadata } from "next";
import { PageBanner } from "@/components/page-banner";
import Link from "@/components/app-link";
import { notFound } from "next/navigation";
import { AffiliateNotice } from "@/components/affiliate-notice";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PrintGuideButton } from "@/components/print-guide-button";
import { JsonLd } from "@/components/json-ld";
import { AmazonSearchList } from "@/components/amazon-search-list";
import { ShopList } from "@/components/shop-list";
import { WeekPanel } from "@/components/week-panel";
import { isWithinWeek, londonToday, weekRangeLabel, weekRangeShortLabel } from "@/lib/dates";
import { articleJsonLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { getWeek, getWeeks } from "@/lib/weeks";

type Params = { week: string };

export function generateStaticParams() {
  return getWeeks().map((week) => ({ week: week.weekOf }));
}

/** Keep a complete week description within the meta length, without cutting mid-sentence. */
function weekMetaDescription(weekOf: string, intro: string): string {
  if (intro.length <= 155) return intro;
  const sentences = intro.match(/[^.!?]+[.!?]+/g) ?? [];
  let packed = "";
  for (const sentence of sentences) {
    const next = `${packed} ${sentence.trim()}`.trim();
    if (next.length > 155) break;
    packed = next;
  }
  if (packed.length >= 40) return packed;
  if (weekOf === "2026-12-28") {
    return "Sort old seed packets, order what you want to grow in 2027, and keep winter birds fed through frosty mornings.";
  }
  return packed || intro;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { week: weekOf } = await params;
  const week = getWeek(weekOf);
  if (!week) return {};
  const description = weekMetaDescription(week.weekOf, week.intro);
  return pageMeta({
    title: `Garden jobs, ${weekRangeShortLabel(week.weekOf)}`,
    description,
    path: `/this-week/${week.weekOf}`,
    type: "article",
  });
}

export default async function WeekPage({ params }: { params: Promise<Params> }) {
  const { week: weekOf } = await params;
  const week = getWeek(weekOf);
  if (!week) notFound();
  const path = `/this-week/${week.weekOf}`;
  const range = weekRangeLabel(week.weekOf);

  return (
    <>
      <div className="mx-auto w-full max-w-5xl px-4 pt-8 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "This week", path: "/this-week" },
              { name: range, path },
            ]}
          />
          <PrintGuideButton className="shrink-0" />
        </div>
      </div>
      <WeekPanel week={week} live={isWithinWeek(week.weekOf, londonToday())} heading="h1" />
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <PageBanner kind="robin-reeds" />
      </div>
      <div className="mx-auto w-full max-w-5xl space-y-4 px-4 py-10 sm:px-6 print:hidden">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Planning the months ahead? The{" "}
          <Link href="/sowing-calendar-2027" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            2027 sowing calendar
          </Link>{" "}
          sets out the sowing months for UK vegetable gardens and allotments, and the{" "}
          <Link href="/planner" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            sowing planner
          </Link>{" "}
          lets you check a crop by month.
        </p>
        <h2 className="font-heading text-2xl">If you need to buy seed or food</h2>
        <AffiliateNotice />
        <AmazonSearchList ids={["vegetable-seeds", "sunflower-hearts"]} />
        <ShopList />
      </div>
      <JsonLd
        data={articleJsonLd({
          title: `This week in the garden: ${range}`,
          description: week.intro,
          path,
          datePublished: week.weekOf,
        })}
      />
    </>
  );
}
