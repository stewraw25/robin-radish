import Link from "@/components/app-link";
import { PageBanner } from "@/components/page-banner";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CATEGORY_LABELS, getGuides, type GuideCategory } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Starter guides",
  description: "UK guides on sowing, harvest, spacing, frost, compost, small gardens and feeding garden birds.",
  path: "/guides",
});

const order: GuideCategory[] = ["grow", "birds"];

export default function GuidesPage() {
  const guides = getGuides();
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }]} />
      <header className="mb-8 max-w-3xl">
        <h1 className="font-heading text-4xl">Starter guides</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Short, evergreen notes for a UK garden. They stay put while the weekly jobs change. Written by Robin & Radish. No product scores.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          Planning tools:{" "}
          <Link href="/planner" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            sowing planner
          </Link>
          {" · "}
          <Link href="/rotation-planner" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            crop rotation planner
          </Link>
          {" · "}
          <Link href="/seasonal-checklist" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            seasonal garden checklist
          </Link>
          {" · "}
          <Link href="/sowing-calendar-2027" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            2027 sowing calendar
          </Link>
          {" · "}
          <Link href="/shop" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            shop
          </Link>
          {" · "}
          <Link href="/guides/april-gardening-jobs" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            April jobs
          </Link>
          {" · "}
          <Link href="/guides/may-gardening-jobs" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            May jobs
          </Link>
          {" · "}
          <Link href="/guides/june-gardening-jobs" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            June jobs
          </Link>
          {" · "}
          <Link href="/guides/first-year-uk-vegetables" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            first-year vegetables
          </Link>
          {" · "}
          <Link href="/shop#uk-growing-planner-pack" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
            Growing Planner
          </Link>
          .
        </p>
      </header>
      <PageBanner kind="kale" />
      {order.map((category) => (
        <section key={category} className="mb-10">
          <h2 className="font-heading text-2xl">{CATEGORY_LABELS[category]}</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {guides
              .filter((guide) => guide.category === category)
              .map((guide) => (
                <li key={guide.slug}>
                  <Link href={`/guides/${guide.slug}`} className="block h-full rounded-xl border border-border bg-card p-5 hover:border-primary">
                    <h3 className="font-heading text-xl">{guide.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{guide.description}</p>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
