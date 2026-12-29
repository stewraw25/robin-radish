import { MONTHS } from "@/lib/crops";

/** Monthly job guides already on this site, keyed by month number. */
export const MONTH_JOB_GUIDES: Record<number, { slug: string; label: string }> = {
  1: { slug: "january-gardening-jobs", label: "January jobs in a UK garden" },
  2: { slug: "february-gardening-jobs", label: "February jobs in a UK garden" },
  3: { slug: "march-gardening-jobs", label: "March jobs in a UK garden" },
  4: { slug: "april-gardening-jobs", label: "April jobs in a UK garden" },
  5: { slug: "may-gardening-jobs", label: "May jobs in a UK garden" },
  6: { slug: "june-gardening-jobs", label: "June jobs in a UK garden" },
  7: { slug: "july-gardening-jobs", label: "July jobs in a UK garden" },
  8: { slug: "august-gardening-jobs", label: "August jobs in a UK garden" },
  9: { slug: "september-gardening-jobs", label: "September jobs in a UK garden" },
  10: { slug: "october-gardening-jobs", label: "October jobs in a UK garden" },
  11: { slug: "november-gardening-jobs", label: "November jobs in a UK garden" },
  12: { slug: "december-gardening-jobs", label: "December jobs in a UK garden" },
};

export function monthJobGuide(month: number): { slug: string; label: string } | undefined {
  return MONTH_JOB_GUIDES[month];
}

export function monthJobHref(month: number): string | undefined {
  const guide = monthJobGuide(month);
  return guide ? `/guides/${guide.slug}` : undefined;
}

export function allMonthJobGuides() {
  return MONTHS.map((month) => ({
    month: month.value,
    slug: month.slug,
    label: month.label,
    guide: MONTH_JOB_GUIDES[month.value]!,
  }));
}
