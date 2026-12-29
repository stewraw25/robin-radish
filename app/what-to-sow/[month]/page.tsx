import type { Metadata } from "next";
import { PageBanner } from "@/components/page-banner";
import Link from "@/components/app-link";
import { notFound } from "next/navigation";
import { AffiliateNotice } from "@/components/affiliate-notice";
import { BirdPhoto, BirdPhotoCredit } from "@/components/bird-photo";
import { AmazonSearchList } from "@/components/amazon-search-list";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PrintGuideButton } from "@/components/print-guide-button";
import { ShopList } from "@/components/shop-list";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { getBird } from "@/lib/birds";
import {
  crops,
  cropsInJob,
  JOB_LABELS,
  MONTHS,
  monthBySlug,
  monthLabel,
  monthSlug,
  REGION_NOTE,
  type Job,
  type Region,
} from "@/lib/crops";
import { monthNotes } from "@/lib/month-notes";
import { cropGrowGuideSlug } from "@/lib/crop-care";
import { getGuide } from "@/lib/guides";
import { monthJobGuide } from "@/lib/month-jobs";
import { articleJsonLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { EVERGREEN_DATE, publicAsset } from "@/lib/site";

const JOBS: Job[] = ["sow-indoors", "sow-outdoors", "plant", "harvest"];

type Params = { month: string };

export function generateStaticParams() {
  return MONTHS.map((month) => ({ month: month.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { month: slug } = await params;
  const month = monthBySlug(slug);
  if (!month) return {};
  const note = monthNotes[month.value];
  if (!note) return {};
  const isJanuary = month.value === 1;
  return pageMeta({
    title: isJanuary ? "Seeds to sow in January UK" : `What to sow in ${month.label}`,
    description: isJanuary
      ? "Seeds to sow in January in the UK: leeks and onions under cover, garlic and shallots if the soil is workable, and north and south ranges."
      : `What to sow, plant and harvest in ${month.label} in the UK. North and south ranges. ${note.hook}`,
    path: `/what-to-sow/${month.slug}`,
    type: "article",
  });
}

export default async function MonthPage({ params }: { params: Promise<Params> }) {
  const { month: slug } = await params;
  const month = monthBySlug(slug);
  if (!month) notFound();
  const note = monthNotes[month.value];
  if (!note) notFound();

  const path = `/what-to-sow/${month.slug}`;
  const previous = month.value === 1 ? 12 : month.value - 1;
  const next = month.value === 12 ? 1 : month.value + 1;
  const southCount = new Set(JOBS.flatMap((job) => cropsInJob(month.value, "south", job).map((crop) => crop.slug))).size;
  const northCount = new Set(JOBS.flatMap((job) => cropsInJob(month.value, "north", job).map((crop) => crop.slug))).size;
  const birdLinks = note.birdSlugs
    .map((item) => getBird(item))
    .filter((bird): bird is NonNullable<ReturnType<typeof getBird>> => Boolean(bird));

  return (
    <article className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "What to sow", path: "/what-to-sow" },
          { name: month.label, path },
        ]}
      />
      <header className="max-w-3xl">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-robin">UK sowing calendar</p>
            <h1 className="mt-2 font-heading text-4xl sm:text-5xl">What to sow in {month.label}</h1>
          </div>
          <PrintGuideButton className="mt-0.5 shrink-0" />
        </div>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{note.intro}</p>
      </header>
      <PageBanner kind="lettuce-leaves" />

      <figure className="mt-6 max-w-3xl overflow-hidden rounded-xl border border-border bg-card">
        {/* A plain img so phones get the 768px plate; next/image cannot build a srcset for a static export. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={publicAsset(`plates/${month.slug}-768.webp`)}
          srcSet={`${publicAsset(`plates/${month.slug}-768.webp`)} 768w, ${publicAsset(`plates/${month.slug}.webp`)} 1152w`}
          sizes="(max-width: 48rem) 100vw, 48rem"
          alt={`Drawing for ${month.label} from the 2027 sowing calendar. It is a plate, not a photograph.`}
          width={1152}
          height={864}
          decoding="async"
          className="h-auto w-full"
        />
        <figcaption className="px-4 py-3 text-sm text-muted-foreground">
          Artwork: Robin & Radish. Plate from the{" "}
          <Link href="/sowing-calendar-2027" className="underline decoration-soil/60 underline-offset-2">
            2027 sowing calendar
          </Link>
          . A drawing, not a photograph. A printed calendar and wall chart are in the{" "}
          <Link href="/shop" className="underline decoration-soil/60 underline-offset-2">
            shop
          </Link>
          .
        </figcaption>
      </figure>

      <p className="mt-6 max-w-3xl rounded-xl border border-border bg-card px-4 py-3 text-sm leading-relaxed">{REGION_NOTE}</p>
      <p className="mt-4 max-w-3xl text-sm text-muted-foreground">
        In the south, {southCount} {southCount === 1 ? "crop has" : "crops have"} a sowing, planting or harvest job this month. In the north, {northCount}. The lists are the same crops as the{" "}
        <Link href={`/planner?month=${month.value}`} className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
          sowing planner
        </Link>
        .
      </p>

      <div className="mt-10 space-y-10">
        {JOBS.map((job) => (
          <section key={job} aria-labelledby={`job-${job}`}>
            <h2 id={`job-${job}`} className="font-heading text-2xl">
              {JOB_LABELS[job]}
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <RegionColumn month={month.value} region="south" job={job} />
              <RegionColumn month={month.value} region="north" job={job} />
            </div>
          </section>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="font-heading text-2xl">Garden birds this month</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{note.birds}</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {birdLinks.map((bird) => (
            <li key={bird.slug}>
              <div className="rounded-xl border border-border bg-card p-3 hover:border-primary">
                <Link href={`/birds/${bird.slug}`} className="flex items-start gap-3">
                  <BirdPhoto slug={bird.slug} imageOnly className="aspect-[4/3] w-24 shrink-0" />
                  <span className="min-w-0">
                    <span className="block font-heading text-lg">{bird.name}</span>
                    <span className="block text-sm text-muted-foreground">{bird.summary}</span>
                  </span>
                </Link>
                <BirdPhotoCredit slug={bird.slug} className="mt-2" />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm">
          <Link href="/quiz" className="font-medium underline decoration-soil/60 underline-offset-2">
            Bird food quiz
          </Link>
          <span className="text-muted-foreground"> · </span>
          <Link href="/birds" className="font-medium underline decoration-soil/60 underline-offset-2">
            All garden birds
          </Link>
          <span className="text-muted-foreground"> · </span>
          <Link href="/guides/bird-food-for-winter" className="font-medium underline decoration-soil/60 underline-offset-2">
            Bird food for winter
          </Link>
        </p>
        <MonthReading month={month.value} />
      </section>

      {[1, 2].includes(month.value) ? (
        <aside
          className="mt-12 max-w-3xl rounded-xl border border-border bg-muted/40 p-6 print:hidden"
          aria-label="Robin & Radish printed wall calendars"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-robin">Robin &amp; Radish prints</p>
          <h2 className="mt-1 font-heading text-2xl">Plan the year on the wall</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            January and February are planning months. Our three printed A3 wall calendars are £24 each, with free UK
            postage: the{" "}
            <Link href="/sowing-calendar-2027" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
              2027 UK Vegetable Sowing Calendar
            </Link>
            , the{" "}
            <Link
              href="/shop#cut-flower-calendar-2027"
              className="font-medium text-foreground underline decoration-soil/60 underline-offset-2"
            >
              2027 UK Cut Flower &amp; Flower Garden Sowing Calendar
            </Link>{" "}
            and the{" "}
            <Link
              href="/shop#seasonal-fruit-veg-kitchen-calendar"
              className="font-medium text-foreground underline decoration-soil/60 underline-offset-2"
            >
              dateless UK Seasonal Fruit &amp; Veg Kitchen Calendar
            </Link>
            . See all three in the{" "}
            <Link href="/shop" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
              print shop
            </Link>
            .
          </p>
        </aside>
      ) : null}

      <section className="mt-12 max-w-3xl space-y-4 print:hidden">
        <h2 className="font-heading text-2xl">Seed and plants</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          If you are buying seed for this month, these are searches and shops, not a ranking or a particular packet.
        </p>
        <AffiliateNotice />
        <AmazonSearchList ids={["vegetable-seeds", "seed-trays", "seed-compost"]} />
        <ShopList ids={["thompson-morgan", "crocus"]} />
      </section>

      <nav className="mt-10 flex flex-wrap gap-4 text-sm" aria-label="Other months">
        <Link href={`/what-to-sow/${monthSlug(previous)}`} className="underline decoration-soil/60 underline-offset-2">
          {monthLabel(previous)}
        </Link>
        <Link href="/what-to-sow" className="underline decoration-soil/60 underline-offset-2">
          All months
        </Link>
        <Link href={`/what-to-sow/${monthSlug(next)}`} className="underline decoration-soil/60 underline-offset-2">
          {monthLabel(next)}
        </Link>
      </nav>

      <FaqList faqs={note.faqs} />
      <JsonLd
        data={articleJsonLd({
          title: `What to sow in ${month.label}`,
          description: note.intro,
          path,
          datePublished: EVERGREEN_DATE,
        })}
      />
    </article>
  );
}

function MonthReading({ month }: { month: number }) {
  const links: { href: string; label: string }[] = [];
  links.push({ href: "/seasonal-checklist", label: "Seasonal garden checklist" });
  const jobGuide = monthJobGuide(month);
  if (jobGuide && ![12, 1].includes(month)) {
    links.push({ href: `/guides/${jobGuide.slug}`, label: jobGuide.label });
  }
  if ([11, 12, 1].includes(month)) {
    links.push({ href: "/guides/ordering-vegetable-seeds-uk", label: "Ordering vegetable seeds for a UK garden" });
  }
  const growGuides = new Map<string, string>();
  for (const crop of crops) {
    const guideSlug = cropGrowGuideSlug(crop.slug);
    if (!guideSlug) continue;
    const inMonth = JOBS.some(
      (job) =>
        cropsInJob(month, "south", job).some((item) => item.slug === crop.slug) ||
        cropsInJob(month, "north", job).some((item) => item.slug === crop.slug),
    );
    if (!inMonth) continue;
    const guide = getGuide(guideSlug);
    if (guide) growGuides.set(guide.slug, guide.title);
  }
  for (const [slug, title] of growGuides) {
    links.push({ href: `/guides/${slug}`, label: title });
  }
  if ([10, 11, 12, 1, 2].includes(month)) {
    links.push({ href: "/guides/garlic-and-broad-beans-over-winter", label: "Garlic and broad beans over winter" });
    links.push({ href: "/guides/first-frost-dates", label: "First frost dates and protecting plants" });
  }
  if ([11, 12].includes(month)) {
    links.push({ href: "/guides/christmas-gifts-for-gardeners", label: "Christmas gifts for gardeners" });
  }
  if ([11, 12, 1, 2, 3].includes(month)) {
    links.push({ href: "/guides/winter-pruning-fruit-bushes", label: "Winter pruning of fruit bushes" });
  }
  if ([1, 2, 3].includes(month)) {
    links.push({ href: "/guides/chitting-potatoes", label: "How to chit seed potatoes" });
  }
  if ([1, 2].includes(month)) {
    links.push({ href: "/guides/getting-allotment-ready-for-spring", label: "Prepare a UK allotment for spring" });
  }
  if (month === 12) {
    links.push({ href: "/guides/december-gardening-jobs", label: "December jobs in a UK garden" });
  }
  if (month === 1) {
    links.push({ href: "/guides/january-gardening-jobs", label: "January jobs in a UK garden" });
  }
  if ([11, 12, 1, 2].includes(month)) {
    links.push({ href: "/guides/winter-sowing", label: "Winter sowing in a UK garden" });
    links.push({ href: "/guides/composting-in-winter", label: "Composting in winter" });
    links.push({ href: "/guides/garden-birds-in-winter", label: "Garden birds in winter" });
  }
  if ([11, 12, 1, 2, 3].includes(month)) {
    links.push({ href: "/guides/seed-starting-calendar", label: "Seed-starting calendar" });
  }
  if ([11, 12, 1].includes(month)) {
    links.push({ href: "/guides/planning-a-veg-plot-2027", label: "Planning a vegetable plot for 2027" });
  }
  if ([11, 12, 1, 2].includes(month)) {
    links.push(
      { href: "/guides/bird-feeder-buying-guide", label: "Choosing a bird feeder" },
      { href: "/guides/water-for-garden-birds", label: "Water in a freeze" },
      { href: "/guides/feeder-hygiene", label: "Cleaning feeders" },
    );
  }
  if ([1, 2, 3, 4, 5, 8, 9].includes(month)) {
    links.push({ href: "/guides/unheated-greenhouse-and-polytunnel-sowing", label: "UK unheated greenhouse and polytunnel sowing guide" });
  }
  if ([6, 7, 8, 11, 12, 1, 2, 3].includes(month)) {
    links.push({ href: "/guides/fruit-tree-and-soft-fruit-pruning", label: "UK fruit tree and soft fruit pruning guide" });
  }
  if ([3, 4, 5, 6, 7, 8, 9].includes(month)) {
    links.push({ href: "/guides/organic-allotment-pests-and-wildlife-garden", label: "UK organic allotment pest and wildlife garden guide" });
  }
  if ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].includes(month)) {
    links.push({ href: "/guides/seed-starting-propagation-and-cuttings-uk", label: "UK seed starting, propagation and cuttings guide" });
  }
  if ([3, 4, 5, 6, 7, 8, 9].includes(month)) {
    links.push({ href: "/guides/patio-balcony-and-container-veg-uk", label: "UK patio, balcony and container veg guide" });
  }
  if (links.length === 0) return null;
  return (
    <p className="mt-4 max-w-3xl text-sm leading-relaxed">
      {links.map((link, index) => (
        <span key={link.href}>
          {index > 0 ? <span className="text-muted-foreground"> · </span> : null}
          <Link href={link.href} className="font-medium underline decoration-soil/60 underline-offset-2">
            {link.label}
          </Link>
        </span>
      ))}
    </p>
  );
}

function RegionColumn({ month, region, job }: { month: number; region: Region; job: Job }) {
  const list = cropsInJob(month, region, job);
  const label = region === "south" ? "South" : "North";
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <h3 className="font-heading text-lg">{label}</h3>
      {list.length === 0 ? (
        <p className="mt-2 text-sm text-muted-foreground">Nothing in this list for the {label.toLowerCase()}.</p>
      ) : (
        <ul className="mt-2 space-y-1.5">
          {list.map((crop) => (
            <li key={crop.slug}>
              <Link href={`/grow/${crop.slug}`} className="underline decoration-soil/60 underline-offset-2 hover:decoration-robin">
                {crop.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
