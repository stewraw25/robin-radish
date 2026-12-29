import { formatLongDate } from "@/lib/dates";

/** A short, plain answer at the top of a guide, so the main query is answered before the detail. */
export function QuickAnswer({
  title = "Quick answer",
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <aside className="mt-6 rounded-xl border border-border bg-secondary/70 px-4 py-4 sm:px-5">
      <h2 className="text-sm font-semibold text-robin">{title}</h2>
      <div className="mt-2 space-y-2 leading-relaxed">{children}</div>
    </aside>
  );
}

/** Visible review date, kept in step with dateModified in the article markup where the page sets one. */
export function LastReviewed({ date }: { date: string }) {
  return <p className="mt-3 text-sm text-muted-foreground">Last reviewed {formatLongDate(date)}</p>;
}
