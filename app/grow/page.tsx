import Link from "@/components/app-link";
import { PageBanner } from "@/components/page-banner";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CropLibrary } from "@/components/crop-library";
import { cropBrowseItems } from "@/lib/crop-browse";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Vegetables and herbs",
  description:
    "Browse UK vegetables and herbs by harvest season, sun, growing space and difficulty. Months match the sowing planner.",
  path: "/grow",
});

export default function GrowIndex() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Crops", path: "/grow" }]} />
      <header className="max-w-3xl">
        <p className="text-sm font-semibold text-robin">Growing food</p>
        <h1 className="mt-2 font-heading text-4xl">Vegetables and herbs</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          One page for each crop in the planner. Months come from the shared list. Spacing and problems are general UK garden practice, not a forecast for your soil.
        </p>
      </header>
      <PageBanner kind="kale" />
      <CropLibrary items={cropBrowseItems()} />
      <p className="mt-8 text-sm">
        <Link href="/what-to-sow" className="font-medium underline decoration-soil/60 underline-offset-2">
          What to sow by month
        </Link>
        <span className="text-muted-foreground"> · </span>
        <Link href="/planner" className="font-medium underline decoration-soil/60 underline-offset-2">
          Sowing planner
        </Link>
        <span className="text-muted-foreground"> · </span>
        <Link href="/seasonal-checklist" className="font-medium underline decoration-soil/60 underline-offset-2">
          Seasonal garden checklist
        </Link>
        <span className="text-muted-foreground"> · </span>
        <Link href="/guides/uk-vegetable-spacing-guide" className="font-medium underline decoration-soil/60 underline-offset-2">
          Spacing guide
        </Link>
      </p>
    </div>
  );
}
