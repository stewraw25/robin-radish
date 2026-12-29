import Image from "next/image";
import Link from "@/components/app-link";
import { AffiliateNotice } from "@/components/affiliate-notice";
import { BirdPhoto, BirdPhotoCredit } from "@/components/bird-photo";
import { PrintablePlannersSection, WallCalendarsSection } from "@/components/calendar-first-sections";
import { HeroSection } from "@/components/hero-section";
import { JsonLd } from "@/components/json-ld";
import { AmazonSearchList } from "@/components/amazon-search-list";
import { ShopList } from "@/components/shop-list";
import { SowingCalendarFaq } from "@/components/sowing-calendar-faq";
import { WeekPanelVisual } from "@/components/week-panel-visual";
import { buttonVariants } from "@/components/ui/button";
import { birds } from "@/lib/birds";
import { MONTHS } from "@/lib/crops";
import { londonToday, weekRangeLabel } from "@/lib/dates";
import { CATEGORY_LABELS, getGuides } from "@/lib/guides";
import { monthNotes } from "@/lib/month-notes";
import { faqJsonLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { publicAsset } from "@/lib/site";
import { cn } from "@/lib/utils";
import { getWeeks, pickCurrentWeek, weekIsLive } from "@/lib/weeks";

export const metadata = pageMeta({
  title: "Robin & Radish | Grow food and feed garden birds",
  description:
    "A UK garden guide for growing vegetables and herbs at home and feeding garden birds. Weekly jobs, a sowing planner and 2027 printed calendars.",
  path: "/",
  absoluteTitle: true,
});

const homeFaqs = [
  {
    q: "Is Robin & Radish a shop?",
    a: "It is a UK garden guide. Printed sowing calendars and wall charts are sold on Etsy from the shop page. Amazon search links may still appear, but this site does not claim commission from Amazon purchases. Some other links go to seed and bird-food shops, and may be affiliate links if that shop's programme is in use. You do not pay extra. The Etsy listings are our own products, not affiliate links.",
  },
  {
    q: "Will the sowing months suit my garden?",
    a: "They are general ranges for the north and south of the UK. Frost, soil and a cold spring all move the dates. Use them as a shortlist, then look at the weather you actually have.",
  },
  {
    q: "Do I have to feed birds all year?",
    a: "No. Winter is when natural food is harder to find and nights are long. If you do feed, keep the food fresh and the feeder clean.",
  },
];

export default function HomePage() {
  const weeks = getWeeks();
  const week = pickCurrentWeek(weeks);
  const upcoming = weeks.filter((item) => week && item.weekOf > week.weekOf).sort((a, b) => a.weekOf.localeCompare(b.weekOf)).slice(0, 2);
  const homepageGuideSlugsToSkip = new Set([
    "companion-planting-uk-vegetables",
    "last-frost-planting-out",
    "winter-vegetable-jobs-december-february",
    "growing-vegetables-small-uk-garden",
    "april-gardening-jobs",
    "may-gardening-jobs",
    "june-gardening-jobs",
    "july-gardening-jobs",
    "august-gardening-jobs",
    "september-gardening-jobs",
    "october-gardening-jobs",
    "november-gardening-jobs",
    "preparing-uk-vegetable-soil",
    "mulching-uk-vegetable-garden",
    "growing-tomatoes-uk",
    "growing-courgettes-uk",
    "growing-runner-beans-uk",
    "growing-carrots-uk",
    "growing-lettuce-uk",
    "growing-radishes-uk",
    "growing-potatoes-uk",
    "growing-peas-uk",
    "growing-beetroot-uk",
    "growing-kale-uk",
    "growing-onion-sets-uk",
    "growing-garlic-uk",
    "growing-french-beans-uk",
    "growing-basil-uk",
    "growing-spinach-uk",
    "growing-broad-beans-uk",
    "ordering-vegetable-seeds-uk",
    "first-year-uk-vegetables",
  ]);
  const guides = getGuides().filter((guide) => !homepageGuideSlugsToSkip.has(guide.slug));
  const monthNumber = Number(londonToday().slice(5, 7));
  const featuredBirds = ["robin", "blue-tit", "goldfinch", "blackbird"]
    .map((slug) => birds.find((bird) => bird.slug === slug))
    .filter((bird) => bird !== undefined);

  return (
    <>
      {/* Hero with video background and product showcase */}
      <HeroSection />

      {/* Our wall calendars: the three printed £24 calendars */}
      <WallCalendarsSection />

      {/* This week in the garden - visual panel */}
      {week ? <WeekPanelVisual week={week} live={weekIsLive(week)} /> : (
        <section className="bg-primary px-4 py-12 text-primary-foreground">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-heading text-3xl">This week in the garden</h2>
            <p className="mt-3 max-w-2xl">There is no weekly note on the site yet.</p>
          </div>
        </section>
      )}

      {/* Upcoming weeks */}
      {upcoming.length > 0 ? (
        <section className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
          <h2 className="font-heading text-2xl">Coming weeks</h2>
          <p className="mt-2 max-w-3xl text-muted-foreground">
            The note above is this week. These are the next ones, each on its own dates.
          </p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {upcoming.map((item) => (
              <li key={item.weekOf}>
                <Link href={`/this-week/${item.weekOf}`} className="group block h-full rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-md">
                  <span className="font-heading text-lg group-hover:text-primary">{weekRangeLabel(item.weekOf)}</span>
                  <span className="mt-2 block text-sm text-muted-foreground">{item.title}. {item.intro}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Printable planners and guides, as add-ons to the calendars */}
      <PrintablePlannersSection />

      {/* What to sow by month - visual grid */}
      <section className="bg-muted/30 py-12">
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-robin">Plan your plot</p>
              <h2 className="mt-1 font-heading text-3xl">What to sow by month</h2>
            </div>
            <Link href="/what-to-sow" className="hidden text-sm font-medium underline decoration-soil/60 underline-offset-2 hover:decoration-soil sm:block">
              All months
            </Link>
          </div>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Sow indoors, sow outdoors, plant and harvest windows for common UK vegetables and herbs.
          </p>
          <ul className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {MONTHS.map((month) => {
              const current = month.value === monthNumber;
              return (
                <li key={month.slug}>
                  <Link
                    href={`/what-to-sow/${month.slug}`}
                    className={cn(
                      "group block h-full rounded-xl border bg-card p-3 text-center transition-all hover:shadow-md",
                      current ? "border-primary ring-2 ring-primary/20" : "border-border hover:border-primary/50",
                    )}
                    aria-current={current ? "date" : undefined}
                  >
                    <span className="block font-heading text-lg group-hover:text-primary">{month.label.slice(0, 3)}</span>
                    {current && <span className="mt-1 block text-xs font-semibold text-robin">Now</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-center sm:hidden">
            <Link href="/what-to-sow" className="text-sm font-medium underline decoration-soil/60 underline-offset-2">
              See all months
            </Link>
          </p>
        </div>
      </section>

      {/* Two tools section - redesigned */}
      <section className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6">
        <h2 className="font-heading text-3xl">Two free tools</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Interactive planners to help you pick what to grow and what to feed.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <article className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-leaf/5 to-transparent p-6">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-leaf/10 blur-2xl" aria-hidden="true" />
            <h3 className="relative font-heading text-2xl">Sowing planner</h3>
            <p className="relative mt-2 text-muted-foreground">
              Pick a month, and the north or the south of the UK if you want. See what to sow indoors, sow outdoors, plant and harvest from a list of common vegetables and herbs.
            </p>
            <Link href="/planner" className={cn(buttonVariants({ variant: "secondary" }), "relative mt-5 h-10 px-5")}>
              Plan a month
            </Link>
          </article>
          <article className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-robin/5 to-transparent p-6">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-robin/10 blur-2xl" aria-hidden="true" />
            <h3 className="relative font-heading text-2xl">Bird food quiz</h3>
            <p className="relative mt-2 text-muted-foreground">
              A few questions about the birds you see, your feeder, how many foods you want to keep, and whether squirrels visit. You get a short list with plain reasons.
            </p>
            <Link href="/quiz" className={cn(buttonVariants({ variant: "secondary" }), "relative mt-5 h-10 px-5")}>
              Take the quiz
            </Link>
          </article>
        </div>
      </section>

      {/* Garden birds with images */}
      <section className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-robin">Wildlife</p>
            <h2 className="mt-1 font-heading text-3xl">Garden birds</h2>
          </div>
          <Link href="/birds" className="text-sm font-medium underline decoration-soil/60 underline-offset-2 hover:decoration-soil">
            All {birds.length} birds
          </Link>
        </div>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Common UK garden birds, what they eat, and how to identify them.
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredBirds.map((bird) => (
            <li key={bird.slug}>
              <article className="group h-full overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md">
                <Link href={`/birds/${bird.slug}`} className="block">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <BirdPhoto slug={bird.slug} imageOnly className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading text-lg group-hover:text-primary">{bird.name}</h3>
                  </div>
                </Link>
                <div className="border-t border-border px-4 py-2">
                  <BirdPhotoCredit slug={bird.slug} className="text-xs" />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      {/* Starter guides - visual cards */}
      <section className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-robin">Learn</p>
            <h2 className="mt-1 font-heading text-3xl">Starter guides</h2>
          </div>
          <Link href="/guides" className="text-sm font-medium underline decoration-soil/60 underline-offset-2 hover:decoration-soil">
            All guides
          </Link>
        </div>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Plain guides for new gardeners and bird feeders. Each one answers one question without padding.
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link href={`/guides/${guide.slug}`} className="group block h-full rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-md">
                <p className="text-xs font-semibold uppercase tracking-wide text-robin">{CATEGORY_LABELS[guide.category]}</p>
                <h3 className="mt-2 font-heading text-xl group-hover:text-primary">{guide.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{guide.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Ireland note */}
      <section className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
        <aside className="rounded-2xl border border-border bg-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-medium text-foreground">Gardening outside the UK?</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                <Link href="/ie" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2 hover:decoration-soil">
                  Ireland
                </Link>{" "}
                is the first note: how the UK south and north ranges read from there. More countries are coming.
              </p>
            </div>
            <Link href="/ie" className={cn(buttonVariants({ variant: "outline" }), "flex-shrink-0")}>
              Read the Ireland note
            </Link>
          </div>
        </aside>
      </section>

      {/* Sowing calendar FAQ for AI search */}
      <SowingCalendarFaq />

      {/* Shops section */}
      <section className="bg-muted/30 py-12">
        <div className="mx-auto w-full max-w-5xl space-y-4 px-4 sm:px-6">
          <h2 className="font-heading text-3xl">Shops</h2>
          <p className="max-w-3xl text-muted-foreground">
            Seed, plants and bird food, when you need to buy them. These are the shops this site links to. They are not a ranking.
          </p>
          <AffiliateNotice />
          <AmazonSearchList ids={["vegetable-seeds", "sunflower-hearts", "hanging-feeder"]} />
          <ShopList />
        </div>
      </section>

      {/* Original FAQ - kept for existing SEO */}
      <section className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6">
        <h2 className="font-heading text-3xl">About Robin & Radish</h2>
        <div className="mt-4 space-y-3">
          {homeFaqs.map((faq) => (
            <details key={faq.q} className="rounded-xl border border-border bg-card px-5 py-4">
              <summary className="cursor-pointer font-medium">{faq.q}</summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
            </details>
          ))}
        </div>
        <JsonLd data={faqJsonLd(homeFaqs)} />
      </section>

      {/* Start here CTA */}
      <section className="mx-auto w-full max-w-5xl px-4 pb-12 sm:px-6">
        <div className="rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
          <h2 className="font-heading text-2xl sm:text-3xl">New here?</h2>
          <p className="mt-2 max-w-2xl text-primary-foreground/90">
            Start with a quick path through the planner, the quiz and the first guides. The calendar and wall chart use the same months, and printed copies are in the shop.
          </p>
          <Link href="/start-here" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "mt-5 h-11 px-6 font-semibold")}>
            Start here
          </Link>
        </div>
      </section>
    </>
  );
}
