import Link from "@/components/app-link";
import { PageBanner } from "@/components/page-banner";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { RotationPlanner } from "@/components/rotation-planner";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Crop rotation planner",
  description:
    "A simple UK crop rotation preview: pick last year's crop family for each bed and see a suggested family for this year.",
  path: "/rotation-planner",
});

const faqs = [
  {
    q: "Does this planner replace a four-year allotment rotation?",
    a: "No. It is a short preview for a small UK plot. It moves plant families on from last year. A textbook four-bed plan is on the beginners' planning guide, and the longer family notes are on the crop rotation guide.",
  },
  {
    q: "Are my answers saved?",
    a: "No. The preview runs in your browser. Nothing is sent to a server, and nothing is stored after you leave the page.",
  },
  {
    q: "Where do the printed calendars fit?",
    a: "The rotation preview is about where a family sits. The printed £24 wall calendars and the £6 Growing Planner Pack are for months, bed sketches and sowing notes. They are listed in the shop.",
  },
];

export default function RotationPlannerPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Crop rotation planner", path: "/rotation-planner" },
        ]}
      />
      <header className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold text-robin">Growing food</p>
        <h1 className="mt-2 font-heading text-4xl">Crop rotation planner</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Pick what grew in each bed last year. The preview suggests a different family for this year. It is a sketch for a UK kitchen garden or allotment, not a soil test. Months for sowing and harvest stay on the{" "}
          <Link href="/planner" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            sowing planner
          </Link>
          .
        </p>
      </header>
      <PageBanner kind="kale" />
      <RotationPlanner />
      <section className="mt-10 rounded-xl border border-border bg-muted/40 p-5 sm:p-6">
        <h2 className="font-heading text-2xl">Keep the plan on the wall</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          The printed{" "}
          <Link href="/sowing-calendar-2027" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            2027 UK Vegetable Sowing Calendar
          </Link>{" "}
          is £24 with free UK postage. The other two wall calendars are also £24. The{" "}
          <Link href="/shop" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            UK Growing Planner Pack
          </Link>{" "}
          is £6 and has undated bed-layout and sowing sheets you can print at home. All are in the{" "}
          <Link href="/shop" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            shop
          </Link>
          .
        </p>
      </section>
      <FaqList faqs={faqs} />
    </div>
  );
}
