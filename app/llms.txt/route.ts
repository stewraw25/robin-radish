import { comparePairs } from "@/lib/bird-compare";
import { birds } from "@/lib/birds";
import { crops, MONTHS } from "@/lib/crops";
import { getGuides } from "@/lib/guides";
import { absoluteUrl, SITE_NAME } from "@/lib/site";
import { getWeeks } from "@/lib/weeks";

/**
 * /llms.txt — a plain Markdown map of the site for AI assistants (llmstxt.org format).
 * Built from the same content files as the sitemap, so it stays in step with the site.
 */
export const dynamic = "force-static";

function oneLine(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

export function GET() {
  const guides = getGuides();
  const lines: string[] = [];

  lines.push(`# ${SITE_NAME}`);
  lines.push("");
  lines.push(
    "> A UK garden guide to growing vegetables and herbs at home and feeding garden birds. " +
      "Sowing dates are general ranges for the north and south of the UK, with a separate Ireland page. " +
      "Bird feeding notes describe ordinary foods and how to offer them. Some links go to seed and bird-food shops and are labelled as affiliate links. " +
      "Printed sowing calendars and wall charts are sold on Etsy. The site does not publish scores or star ratings.",
  );
  lines.push("");

  lines.push("## Start here");
  lines.push(`- [Home](${absoluteUrl("/")}): the starting page for UK vegetable growing and garden bird feeding`);
  lines.push(`- [All guides](${absoluteUrl("/guides")}): the index of every UK growing and garden bird guide`);
  lines.push(`- [Grow vegetables and herbs](${absoluteUrl("/grow")}): browse UK vegetables and herbs by harvest season, sun, growing space and difficulty, then open each crop page for sowing, planting, spacing and basic care`);
  lines.push(`- [Garden birds](${absoluteUrl("/birds")}): UK garden bird pages, what each bird eats, and the similar-species comparisons`);
  lines.push(`- [Start here](${absoluteUrl("/start-here")}): a short path through the sowing planner, bird food quiz, this month, and the first guides`);
  lines.push(`- [This week](${absoluteUrl("/this-week")}): the weekly note on what to sow, harvest, and put in the feeder`);
  for (const week of getWeeks()) {
    lines.push(`- [${week.title}](${absoluteUrl(`/this-week/${week.weekOf}`)}): ${oneLine(week.intro)}`);
  }
  lines.push(`- [What to sow by month](${absoluteUrl("/what-to-sow")}): month-by-month sowing and planting lists for the UK`);
  lines.push(`- [Shop](${absoluteUrl("/shop")}): three printed A3 wall calendars at £24 each (2027 UK vegetable sowing calendar, 2027 UK cut flower and flower garden sowing calendar, and the dateless UK seasonal fruit and veg kitchen calendar), the evergreen A3 wall chart (£18.99) and printable planners, free UK postage`);
  lines.push(`- [2027 sowing calendar](${absoluteUrl("/sowing-calendar-2027")}): the printed 2027 wire-bound calendar, plus a free digital A3 PDF of the same artwork`);
  lines.push(`- [Sowing wall chart](${absoluteUrl("/sowing-chart")}): evergreen A3 UK vegetable sowing and growing chart, plus a free digital A3 PDF of the same artwork`);
  lines.push(`- [Free UK monthly sowing checklist](${absoluteUrl("/free-sowing-checklist")}): a free 1-page A4 PDF of what to sow indoors and outdoors from January to December`);
  lines.push(`- [2027 cut flower calendar](${absoluteUrl("/shop")}#cut-flower-calendar-2027): printed A3 wall calendar of UK flower sowing, hardening off, pinching and cutting notes, £24`);
  lines.push(`- [Seasonal fruit and veg kitchen calendar](${absoluteUrl("/shop")}#seasonal-fruit-veg-kitchen-calendar): dateless, reusable printed A3 perpetual wall calendar of UK seasonal fruit and vegetables, £24`);
  lines.push(`- [Sowing planner](${absoluteUrl("/planner")}): pick crops and region to get sowing windows`);
  lines.push(`- [Crop rotation planner](${absoluteUrl("/rotation-planner")}): pick last year's crop family for each bed and see a suggested family for this year`);
  lines.push(`- [Seasonal garden checklist](${absoluteUrl("/seasonal-checklist")}): tick UK vegetable jobs from January to December, by south or north, with links to the month guides and crop pages`);
  lines.push(`- [UK Growing Planner Pack](${absoluteUrl("/shop")}): printable undated bed-layout, seed inventory and sowing-log sheets, £6`);
  lines.push(`- [Bird food quiz](${absoluteUrl("/quiz")}): which food suits which garden birds`);
  lines.push(`- [What bird is in my garden](${absoluteUrl("/birds/identify")}): a size, colour and behaviour chooser that links to species pages`);
  lines.push(`- [Ireland sowing dates](${absoluteUrl("/ie/sowing")}): sowing ranges for Ireland`);
  lines.push("");

  lines.push("## What to sow each month");
  for (const month of MONTHS) {
    lines.push(`- [What to sow in ${month.label}](${absoluteUrl(`/what-to-sow/${month.slug}`)})`);
  }
  lines.push("");

  lines.push("## Guides");
  for (const guide of guides) {
    lines.push(`- [${oneLine(guide.title)}](${absoluteUrl(`/guides/${guide.slug}`)}): ${oneLine(guide.description)}`);
  }
  lines.push("");

  lines.push("## Crops");
  for (const crop of crops) {
    lines.push(`- [How to grow ${crop.name.toLowerCase()}](${absoluteUrl(`/grow/${crop.slug}`)})`);
  }
  lines.push("");

  lines.push("## Garden birds");
  lines.push(`- [What bird is in my garden](${absoluteUrl("/birds/identify")}): pick a size, colour and behaviour to reach the species pages`);
  for (const bird of birds) {
    lines.push(`- [${bird.name}: what it eats and how to feed it](${absoluteUrl(`/birds/${bird.slug}`)})`);
  }
  lines.push("");
  lines.push("## Similar species");
  for (const pair of comparePairs) {
    lines.push(`- [${pair.title}](${absoluteUrl(`/birds/compare/${pair.slug}`)}): ${pair.description}`);
  }
  lines.push("");

  lines.push("## Optional");
  lines.push(`- [About](${absoluteUrl("/about")})`);
  lines.push(`- [Editorial policy](${absoluteUrl("/editorial-policy")}): how guides are researched and which official sources are used`);
  lines.push(`- [Affiliate disclosure](${absoluteUrl("/disclosure")})`);
  lines.push(`- [Privacy](${absoluteUrl("/privacy")}): what the site collects`);
  lines.push(`- [Contact](${absoluteUrl("/contact")}): enquiries go through Stewart's existing Jobber request form`);
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
