import Link from "@/components/app-link";
import { PageBanner } from "@/components/page-banner";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { PrintGuideButton } from "@/components/print-guide-button";
import { SeasonalChecklist } from "@/components/seasonal-checklist";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "UK seasonal garden checklist",
  description:
    "Tick UK vegetable jobs from January to December. Pick south or north, then open the month guide and the crop pages for that month.",
  path: "/seasonal-checklist",
});

const faqs = [
  {
    q: "Does this checklist replace the monthly job guides?",
    a: "No. It lists the crop jobs already on this site for the month and region you pick. The fuller jobs, including birds and soil, stay on the monthly guides.",
  },
  {
    q: "Are my ticks saved?",
    a: "They stay on this page while it is open. Nothing is sent to a server. Clearing the month removes those ticks only.",
  },
  {
    q: "Where do the printed calendars fit?",
    a: "The checklist is a working list on the screen. The printed £24 wall calendars and the £6 Growing Planner Pack are for months, bed sketches and sowing notes. They are listed in the shop.",
  },
];

export default function SeasonalChecklistPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Seasonal garden checklist", path: "/seasonal-checklist" },
        ]}
      />
      <header className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold text-robin">Growing food</p>
        <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
          <h1 className="font-heading text-4xl">UK seasonal garden checklist</h1>
          <PrintGuideButton className="mt-1 shrink-0" label="Print this checklist" />
        </div>
        <p className="mt-3 text-lg text-muted-foreground print:hidden">
          Start the year in January. Pick south or north, then tick the crop jobs for that month. Each row links the crop page, and the grow guide where this site has one. The months are the same ones on the{" "}
          <Link href="/planner" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            sowing planner
          </Link>
          .
        </p>
      </header>
      <div className="print:hidden">
        <PageBanner kind="lettuce-leaves" />
      </div>
      <SeasonalChecklist />
      <section className="mt-10 rounded-xl border border-border bg-muted/40 p-5 sm:p-6 print:hidden">
        <h2 className="font-heading text-2xl">Keep the months on the wall</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          The printed{" "}
          <Link href="/sowing-calendar-2027" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            2027 UK Vegetable Sowing Calendar
          </Link>{" "}
          is £24 with free UK postage. The other two wall calendars are also £24. The{" "}
          <Link href="/shop#uk-growing-planner-pack" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            UK Growing Planner Pack
          </Link>{" "}
          is £6 and has undated bed-layout and sowing sheets you can print at home. All are in the{" "}
          <Link href="/shop" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            shop
          </Link>
          .
        </p>
      </section>
      <div className="print:hidden">
        <FaqList faqs={faqs} />
      </div>
    </div>
  );
}
