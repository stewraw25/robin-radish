import Link from "@/components/app-link";
import { Separator } from "@/components/ui/separator";

const columns = [
  {
    title: "Garden",
    links: [
      { href: "/start-here", label: "Start here" },
      { href: "/guides/first-year-uk-vegetables", label: "A first year of vegetables" },
      { href: "/shop", label: "Shop: print calendar and wall chart" },
      { href: "/sowing-calendar-2027", label: "Sowing calendar 2027" },
      { href: "/sowing-chart", label: "Sowing wall chart" },
      { href: "/free-sowing-checklist", label: "Free monthly sowing checklist (PDF)" },
      { href: "/this-week", label: "This week in the garden" },
      { href: "/what-to-sow", label: "What to sow by month" },
      { href: "/grow", label: "Vegetables and herbs" },
      { href: "/planner", label: "Sowing planner" },
      { href: "/rotation-planner", label: "Crop rotation planner" },
      { href: "/seasonal-checklist", label: "Seasonal garden checklist" },
      { href: "/guides/planning-a-veg-plot-2027", label: "Plan a plot for 2027" },
      { href: "/guides/uk-vegetable-harvest-calendar", label: "UK vegetable harvest calendar" },
      { href: "/guides/companion-planting-uk-vegetables", label: "Companion planting" },
      { href: "/guides/last-frost-planting-out", label: "Last frost and planting out" },
      { href: "/guides/winter-vegetable-jobs-december-february", label: "Winter vegetable jobs" },
      { href: "/guides/growing-vegetables-small-uk-garden", label: "Vegetables in a small garden" },
      { href: "/guides/january-gardening-jobs", label: "January jobs" },
      { href: "/guides/february-gardening-jobs", label: "February jobs" },
      { href: "/guides/march-gardening-jobs", label: "March jobs" },
      { href: "/guides/april-gardening-jobs", label: "April jobs" },
      { href: "/guides/may-gardening-jobs", label: "May jobs" },
      { href: "/guides/june-gardening-jobs", label: "June jobs" },
      { href: "/guides/july-gardening-jobs", label: "July jobs" },
      { href: "/guides/august-gardening-jobs", label: "August jobs" },
      { href: "/guides/september-gardening-jobs", label: "September jobs" },
      { href: "/guides/october-gardening-jobs", label: "October jobs" },
      { href: "/guides/november-gardening-jobs", label: "November jobs" },
      { href: "/guides/december-gardening-jobs", label: "December jobs" },
      { href: "/guides/preparing-uk-vegetable-soil", label: "Preparing vegetable soil" },
      { href: "/guides/mulching-uk-vegetable-garden", label: "Mulching a vegetable garden" },
      { href: "/guides/slugs-without-pellets", label: "Slugs without pellets" },
      { href: "/guides/raised-beds", label: "Raised beds" },
      { href: "/guides/best-gifts-uk-allotment-gardeners", label: "Gifts for allotment gardeners" },
      { href: "/guides/christmas-gifts-for-gardeners", label: "Christmas gifts for gardeners" },
      { href: "/guides/first-frost-dates", label: "First frost dates" },
      { href: "/ie", label: "Gardening in Ireland" },
    ],
  },
  {
    title: "Birds",
    links: [
      { href: "/birds", label: "Garden birds" },
      { href: "/quiz", label: "Bird food quiz" },
      { href: "/guides/feeding-birds-spring-summer", label: "Feeding birds in spring and summer" },
      { href: "/guides/bird-feeder-buying-guide", label: "Choosing a bird feeder" },
      { href: "/guides/attracting-robins", label: "Attracting robins" },
    ],
  },
  {
    title: "About the site",
    links: [
      { href: "/about", label: "About" },
      { href: "/editorial-policy", label: "Editorial policy" },
      { href: "/disclosure", label: "Affiliate disclosure" },
      { href: "/privacy", label: "Privacy" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-16 border-t-4 border-[#7cc36a] bg-[#eef6df] print:hidden">
      <div className="mx-auto grid w-full max-w-5xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        {columns.map((column) => (
          <div key={column.title}>
            <p className="font-heading text-base text-foreground">{column.title}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex min-h-11 items-center text-foreground/80 underline-offset-2 hover:text-foreground hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <Separator />
        <p className="py-4 text-sm text-muted-foreground">
          Robin & Radish. Grow food and feed garden birds in the UK. Amazon search links may still appear; this site does not claim commission from Amazon purchases. Some other links to seed and bird-food shops may be affiliate links.{" "}
          <Link href="/disclosure" className="underline underline-offset-2 hover:text-foreground">
            Affiliate disclosure
          </Link>
          .
        </p>
      </div>
    </footer>
  );
}
