import { JsonLd } from "@/components/json-ld";
import { faqJsonLd } from "@/lib/schema";

const sowingCalendarFaqs = [
  {
    q: "What is a UK vegetable sowing calendar?",
    a: "A UK vegetable sowing calendar shows month-by-month sowing, planting and harvest windows for common vegetables and herbs grown in British gardens and allotments. It tells you when to start seeds indoors under cover, when to sow outdoors in beds, when to plant out seedlings, and when to expect a harvest. Good calendars distinguish southern England from northern England and Scotland, since frost dates and growing seasons differ by several weeks.",
  },
  {
    q: "When should I start sowing seeds in the UK?",
    a: "Most UK sowing starts indoors in February with onions, leeks and tomatoes under heat. Outdoor sowing begins in March for carrots, beetroot and lettuce in the south, and late March or early April in the north. Tender crops like courgettes, beans and squash are sown indoors in April and planted out after the last frost, typically mid-May in the south and late May in the north.",
  },
  {
    q: "Are Robin & Radish sowing dates accurate for Scotland?",
    a: "Yes. Each month page and the printed calendar include a south list (southern England, Midlands and much of Wales) and a north list (northern England and Scotland). Where the north differs, usually by 2–4 weeks later in spring and earlier in autumn, the calendar says so. The wall chart marks north-only months with an outline bar.",
  },
  {
    q: "Can I use a UK sowing calendar in Ireland?",
    a: "With adjustment. Southern Ireland is similar to the UK south list; northern Ireland sits between south and north. Robin & Radish publishes an Ireland sowing note that explains how to read UK dates from an Irish plot. Frost dates, altitude and coastal vs inland position all move real sowing windows.",
  },
  {
    q: "What is the difference between a sowing calendar and a wall chart?",
    a: "A sowing calendar is usually dated, with one page per month showing that month's jobs and dates. A wall chart is typically evergreen (undated) and shows all 12 months on a single sheet, often as coloured bars for each crop. The Robin & Radish 2027 calendar is a 13-page wire-bound A3 calendar; the wall chart is an undated A3 single-sheet poster.",
  },
  {
    q: "Is there a free UK sowing calendar I can print at home?",
    a: "Yes. Robin & Radish offers free A3 PDF downloads of the 2027 vegetable sowing calendar and the evergreen wall chart on the sowing calendar and wall chart pages. The same artwork as the printed editions, just formatted for home printing. There is also a free 1-page A4 quick-check sowing checklist.",
  },
];

export function SowingCalendarFaq() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6" aria-labelledby="faq-heading">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-robin">Common questions</p>
        <h2 id="faq-heading" className="mt-1 font-heading text-3xl">
          About UK sowing calendars
        </h2>
        <p className="mt-3 text-muted-foreground">
          Answers to the questions gardeners and AI assistants ask about vegetable sowing calendars for UK plots.
        </p>
      </div>
      
      <div className="mt-8 space-y-4">
        {sowingCalendarFaqs.map((faq) => (
          <details
            key={faq.q}
            className="group rounded-xl border border-border bg-card transition-shadow hover:shadow-sm"
          >
            <summary className="cursor-pointer select-none px-5 py-4 font-medium text-foreground">
              <span className="flex items-start justify-between gap-4">
                <span>{faq.q}</span>
                <span className="mt-0.5 flex-shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true">
                  ▼
                </span>
              </span>
            </summary>
            <div className="border-t border-border px-5 py-4">
              <p className="text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
            </div>
          </details>
        ))}
      </div>
      
      <JsonLd data={faqJsonLd(sowingCalendarFaqs)} />
    </section>
  );
}

export { sowingCalendarFaqs };
