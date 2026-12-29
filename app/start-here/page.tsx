import Link from "@/components/app-link";
import { PageBanner } from "@/components/page-banner";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Start here",
  description: "A short path through Robin & Radish: the sowing planner, a 2027 plot plan, winter garden jobs, the bird food quiz, and the first guides.",
  path: "/start-here",
});

const groups = [
  {
    title: "Grow something",
    links: [
      { href: "/guides/first-year-uk-vegetables", label: "A first year of UK vegetables" },
      { href: "/guides/starting-a-veg-patch", label: "Starting a vegetable patch" },
      { href: "/guides/growing-lettuce-uk", label: "Growing lettuce in a UK garden" },
      { href: "/guides/growing-radishes-uk", label: "Growing radishes in a UK garden" },
      { href: "/guides/growing-potatoes-uk", label: "Growing potatoes in a UK garden" },
      { href: "/guides/growing-courgettes-uk", label: "Growing courgettes in a UK garden" },
      { href: "/guides/growing-runner-beans-uk", label: "Growing runner beans in a UK garden" },
      { href: "/guides/growing-carrots-uk", label: "Growing carrots in a UK garden" },
      { href: "/guides/growing-tomatoes-uk", label: "Growing tomatoes in a UK garden" },
      { href: "/guides/growing-peas-uk", label: "Growing peas in a UK garden" },
      { href: "/guides/growing-beetroot-uk", label: "Growing beetroot in a UK garden" },
      { href: "/guides/growing-kale-uk", label: "Growing kale in a UK garden" },
      { href: "/guides/growing-onion-sets-uk", label: "Growing onion sets in a UK garden" },
      { href: "/guides/growing-garlic-uk", label: "Growing garlic in a UK garden" },
      { href: "/guides/growing-french-beans-uk", label: "Growing French beans in a UK garden" },
      { href: "/guides/growing-basil-uk", label: "Growing basil in a UK garden" },
      { href: "/guides/growing-spinach-uk", label: "Growing spinach in a UK garden" },
      { href: "/guides/growing-broad-beans-uk", label: "Growing broad beans in a UK garden" },
      { href: "/planner", label: "Sowing planner" },
      { href: "/rotation-planner", label: "Crop rotation planner" },
      { href: "/seasonal-checklist", label: "Seasonal garden checklist" },
      { href: "/guides/ordering-vegetable-seeds-uk", label: "Ordering vegetable seeds for a UK garden" },
      { href: "/what-to-sow", label: "What to sow, month by month" },
      { href: "/shop", label: "Shop: print calendar and wall chart" },
      { href: "/sowing-calendar-2027", label: "Sowing calendar 2027" },
      { href: "/sowing-chart", label: "Sowing wall chart" },
      { href: "/grow/lettuce", label: "Lettuce" },
      { href: "/grow/radishes", label: "Radishes" },
      { href: "/grow/courgettes", label: "Courgettes" },
      { href: "/guides/sowing-under-cover", label: "Sowing under cover" },
      { href: "/guides/hardening-off", label: "Hardening off seedlings" },
      { href: "/guides/carrot-fly", label: "Carrot fly" },
      { href: "/guides/hungry-gap", label: "The hungry gap" },
      { href: "/guides/slugs-without-pellets", label: "Slugs without pellets" },
      { href: "/guides/herbs-small-space", label: "Herbs for a small space" },
      { href: "/guides/crop-rotation", label: "Crop rotation for a small plot" },
      { href: "/guides/beginners-vegetable-garden-planning", label: "Beginner's vegetable garden planning" },
      { href: "/guides/uk-vegetable-spacing-guide", label: "UK vegetable spacing guide" },
      { href: "/guides/uk-vegetable-harvest-calendar", label: "UK vegetable harvest calendar" },
      { href: "/guides/watering-uk-vegetable-garden", label: "Watering a UK vegetable garden" },
      { href: "/guides/how-many-vegetable-plants-uk", label: "How many vegetable plants to grow" },
      { href: "/guides/companion-planting-uk-vegetables", label: "Companion planting for UK vegetables" },
      { href: "/guides/last-frost-planting-out", label: "Last frost and planting out" },
      { href: "/guides/winter-vegetable-jobs-december-february", label: "Winter vegetable jobs, December to February" },
      { href: "/guides/growing-vegetables-small-uk-garden", label: "Growing vegetables in a small UK garden" },
      { href: "/guides/february-gardening-jobs", label: "February jobs in a UK garden" },
      { href: "/guides/march-gardening-jobs", label: "March jobs in a UK garden" },
      { href: "/guides/april-gardening-jobs", label: "April jobs in a UK garden" },
      { href: "/guides/may-gardening-jobs", label: "May jobs in a UK garden" },
      { href: "/guides/june-gardening-jobs", label: "June jobs in a UK garden" },
      { href: "/guides/july-gardening-jobs", label: "July jobs in a UK garden" },
      { href: "/guides/august-gardening-jobs", label: "August jobs in a UK garden" },
      { href: "/guides/september-gardening-jobs", label: "September jobs in a UK garden" },
      { href: "/guides/october-gardening-jobs", label: "October jobs in a UK garden" },
      { href: "/guides/november-gardening-jobs", label: "November jobs in a UK garden" },
      { href: "/guides/preparing-uk-vegetable-soil", label: "Preparing soil for a UK vegetable bed" },
      { href: "/guides/mulching-uk-vegetable-garden", label: "Mulching a UK vegetable garden" },
      { href: "/guides/compost-small-plot", label: "Compost for a small plot" },
      { href: "/guides/raised-beds", label: "Raised beds for vegetables" },
      { href: "/guides/planning-a-veg-plot-2027", label: "Planning a vegetable plot for 2027" },
      { href: "/guides/seed-starting-calendar", label: "A UK seed-starting calendar" },
      { href: "/guides/december-gardening-jobs", label: "December jobs in a UK garden" },
      { href: "/guides/january-gardening-jobs", label: "January jobs in a UK garden" },
      { href: "/guides/winter-sowing", label: "Winter sowing in a UK garden" },
      { href: "/guides/composting-in-winter", label: "Composting in a UK winter" },
      { href: "/guides/garlic-and-broad-beans-over-winter", label: "Garlic and broad beans over winter" },
      { href: "/guides/sowing-sweet-peas", label: "Sowing sweet peas" },
      { href: "/guides/bare-root-fruit-bushes", label: "Planting bare-root fruit bushes" },
      { href: "/grow/rhubarb", label: "Rhubarb" },
      { href: "/grow/shallots", label: "Shallots" },
      { href: "/grow/leeks", label: "Leeks" },
      { href: "/guides/first-frost-dates", label: "First frost dates in a UK garden" },
      { href: "/guides/chitting-potatoes", label: "How to chit seed potatoes" },
      { href: "/guides/winter-pruning-fruit-bushes", label: "Winter pruning of fruit bushes" },
      { href: "/guides/best-gifts-uk-allotment-gardeners", label: "Gifts for UK allotment gardeners" },
      { href: "/guides/christmas-gifts-for-gardeners", label: "Christmas gifts for UK gardeners" },
    ],
  },
  {
    title: "Feed the birds",
    links: [
      { href: "/quiz", label: "Bird food quiz" },
      { href: "/birds/identify", label: "What bird is in my garden?" },
      { href: "/guides/feeding-garden-birds", label: "Feeding garden birds" },
      { href: "/guides/big-garden-birdwatch", label: "Big Garden Birdwatch 2027" },
      { href: "/guides/national-nest-box-week", label: "National Nest Box Week" },
      { href: "/birds/robin", label: "Robin" },
      { href: "/birds/blue-tit", label: "Blue tit" },
      { href: "/birds/blackbird", label: "Blackbird" },
      { href: "/birds/song-thrush", label: "Song thrush" },
      { href: "/guides/netting-soft-fruit", label: "Netting fruit without trapping birds" },
      { href: "/guides/garden-birds-in-winter", label: "Garden birds in a UK winter" },
      { href: "/guides/attracting-robins", label: "How to attract robins" },
      { href: "/guides/bird-food-for-winter", label: "Bird food for winter" },
      { href: "/guides/feeding-birds-spring-summer", label: "Feeding birds in spring and summer" },
      { href: "/guides/feeder-hygiene", label: "Cleaning bird feeders" },
      { href: "/guides/water-for-garden-birds", label: "Water for garden birds" },
      { href: "/guides/bird-feeder-buying-guide", label: "Choosing a bird feeder" },
      { href: "/birds/redwing", label: "Redwing" },
      { href: "/birds/fieldfare", label: "Fieldfare" },
      { href: "/birds", label: "All garden birds" },
      { href: "/birds/magpie", label: "Magpie" },
      { href: "/birds/house-martin", label: "House martin" },
      { href: "/birds/sparrowhawk", label: "Sparrowhawk" },
    ],
  },
];

export default function StartHerePage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Start here", path: "/start-here" }]} />
      <header className="max-w-3xl">
        <p className="text-sm font-semibold text-robin">New to the site</p>
        <h1 className="mt-2 font-heading text-4xl sm:text-5xl">Start here</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Robin & Radish is a UK notebook for two jobs: growing food, and feeding garden birds. You do not need to read it from the top. Use the planner or the quiz, then open the page for the crop or the bird you actually have.
        </p>
      </header>
      <PageBanner kind="robin-reeds" />
      <div className="mt-10 space-y-10">
        {groups.map((group) => (
          <section key={group.title}>
            <h2 className="font-heading text-2xl">{group.title}</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded-xl border border-border bg-card px-4 py-3 font-medium underline-offset-2 hover:border-primary hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-10 text-sm text-muted-foreground">
        The rest of the guides, including compost, no-dig beds and nest boxes, are on the{" "}
        <Link href="/guides" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
          guides page
        </Link>
        . Crop and bird pages link back to the months they belong to.
      </p>
    </div>
  );
}
