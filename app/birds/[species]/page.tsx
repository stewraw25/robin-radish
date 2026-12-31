import type { Metadata } from "next";
import Link from "@/components/app-link";
import { notFound } from "next/navigation";
import { AffiliateNotice } from "@/components/affiliate-notice";
import { BirdPhoto, BirdPhotoCredit } from "@/components/bird-photo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PrintGuideButton } from "@/components/print-guide-button";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { AmazonSearchList } from "@/components/amazon-search-list";
import { ShopList } from "@/components/shop-list";
import { amazonSearchesForFoodText } from "@/lib/affiliates";
import { comparesForBird } from "@/lib/bird-compare";
import { birdSearchDescription, birdSearchTitle, birds, getBird, relatedBirds } from "@/lib/birds";
import { monthLabel, monthSlug } from "@/lib/crops";
import { monthsFeaturingBird } from "@/lib/month-notes";
import { QuickAnswer, LastReviewed } from "@/components/quick-answer";
import { articleJsonLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { EVERGREEN_DATE } from "@/lib/site";

type Params = { species: string };

export function generateStaticParams() {
  return birds.map((bird) => ({ species: bird.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { species } = await params;
  const bird = getBird(species);
  if (!bird) return {};
  return pageMeta({
    title: birdSearchTitle(bird),
    description: birdSearchDescription(bird),
    path: `/birds/${bird.slug}`,
    type: "article",
  });
}

export default async function BirdPage({ params }: { params: Promise<Params> }) {
  const { species } = await params;
  const bird = getBird(species);
  if (!bird) notFound();
  const path = `/birds/${bird.slug}`;
  const related = relatedBirds(bird);
  const months = monthsFeaturingBird(bird.slug);
  const compares = comparesForBird(bird.slug);
  const feedQuestion = `What should I feed a ${bird.name.toLowerCase()} in the UK?`;
  const faqs = [{ q: feedQuestion, a: bird.food }, ...bird.faqs];

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Garden birds", path: "/birds" },
          { name: bird.name, path },
        ]}
      />
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <BirdPhoto slug={bird.slug} variant="hero" priority />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-robin">UK garden bird</p>
              <h1 className="mt-1 font-heading text-4xl sm:text-5xl">{bird.slug === "magpie" ? "What to feed magpies in the UK" : bird.name}</h1>
            </div>
            <PrintGuideButton className="mt-0.5 shrink-0" />
          </div>
          <p className="mt-3 text-lg text-muted-foreground">{bird.summary}</p>
          {bird.lastReviewed ? <LastReviewed date={bird.lastReviewed} /> : null}
        </div>
      </header>

      {bird.quickAnswer ? (
        <QuickAnswer>
          <p>{bird.quickAnswer}</p>
        </QuickAnswer>
      ) : null}

      <section className="mt-8 space-y-3">
        <h2 className="font-heading text-2xl">{bird.slug === "magpie" ? "How to recognise a magpie" : "How to recognise one"}</h2>
        <p className="leading-relaxed">{bird.recognise}</p>
      </section>
      {compares.length > 0 ? (
        <p className="mt-4 text-sm">
          <span className="text-muted-foreground">If two similar birds are easy to mix up, see </span>
          {compares.map((pair, index) => (
            <span key={pair.slug}>
              {index > 0 ? <span className="text-muted-foreground"> or </span> : null}
              <Link href={`/birds/compare/${pair.slug}`} className="font-medium underline decoration-soil/60 underline-offset-2">
                {pair.title.toLowerCase()}
              </Link>
            </span>
          ))}
          <span className="text-muted-foreground">.</span>
        </p>
      ) : null}
      <section className="mt-8 space-y-3">
        <h2 className="font-heading text-2xl">{bird.slug === "magpie" ? "The best food to give magpies in your garden" : `What to feed a ${bird.name.toLowerCase()}`}</h2>
        <p className="leading-relaxed">{bird.food}</p>
        <p className="text-sm">
          <Link href="/quiz" className="font-medium underline decoration-soil/60 underline-offset-2">
            Try the bird food quiz
          </Link>
          <span className="text-muted-foreground"> if you want a short list of foods for the birds you actually see. </span>
          <Link href="/guides/feeding-garden-birds" className="font-medium underline decoration-soil/60 underline-offset-2">
            Feeding garden birds
          </Link>
          <span className="text-muted-foreground">, </span>
          <Link href="/guides/bird-food-for-winter" className="font-medium underline decoration-soil/60 underline-offset-2">
            Winter food
          </Link>
          <span className="text-muted-foreground">, </span>
          <Link href="/guides/garden-birds-in-winter" className="font-medium underline decoration-soil/60 underline-offset-2">
            garden birds in winter
          </Link>
          <span className="text-muted-foreground">, </span>
          <Link href="/guides/feeding-birds-spring-summer" className="font-medium underline decoration-soil/60 underline-offset-2">
            spring and summer
          </Link>
          <span className="text-muted-foreground"> and </span>
          <Link href="/guides/water-for-garden-birds" className="font-medium underline decoration-soil/60 underline-offset-2">
            water
          </Link>
          <span className="text-muted-foreground"> sit alongside the species notes.</span>
        </p>
      </section>
      <section className="mt-8 space-y-3">
        <h2 className="font-heading text-2xl">{bird.slug === "magpie" ? "Where and when do magpies nest?" : "Nesting"}</h2>
        <p className="leading-relaxed">{bird.nesting}</p>
      </section>
      {bird.sections?.map((section) => (
        <section key={section.heading} className="mt-8 space-y-3">
          <h2 className="font-heading text-2xl">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
      <section className="mt-8 space-y-3">
        <h2 className="font-heading text-2xl">{bird.slug === "magpie" ? "How to make a garden suitable for magpies" : "How to attract one"}</h2>
        <p className="leading-relaxed">{bird.attract}</p>
        <p className="text-sm">
          <Link href="/guides/feeding-birds-spring-summer" className="font-medium underline decoration-soil/60 underline-offset-2">
            Spring and summer feeding
          </Link>
          <span className="text-muted-foreground">, </span>
          <Link href="/guides/bird-food-for-winter" className="font-medium underline decoration-soil/60 underline-offset-2">
            winter food
          </Link>
          <span className="text-muted-foreground">, </span>
          <Link href="/guides/nest-boxes" className="font-medium underline decoration-soil/60 underline-offset-2">
            nest boxes
          </Link>
          <span className="text-muted-foreground"> and </span>
          <Link href="/guides/feeder-hygiene" className="font-medium underline decoration-soil/60 underline-offset-2">
            cleaning feeders
          </Link>
          <span className="text-muted-foreground"> sit with the species notes. More garden birds are on the </span>
          <Link href="/birds" className="font-medium underline decoration-soil/60 underline-offset-2">
            birds hub
          </Link>
          <span className="text-muted-foreground">.</span>
        </p>
      </section>

      {bird.feeder ? (
        <section className="mt-10 print:hidden">
          <h2 className="font-heading text-2xl">Buying food</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Straight foods such as sunflower hearts, suet and mealworms. This is not a ranking of shops or of any bag.
          </p>
          <div className="mt-3">
            <AffiliateNotice />
          </div>
          <div className="mt-4 space-y-4">
            <AmazonSearchList items={amazonSearchesForFoodText(bird.food)} />
            <ShopList ids={["haiths", "cj-wildlife"]} />
          </div>
        </section>
      ) : null}

      {months.length > 0 ? (
        <section className="mt-10">
          <h2 className="font-heading text-2xl">On the month pages</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {months.map((month) => (
              <li key={month}>
                <Link href={`/what-to-sow/${monthSlug(month)}`} className="inline-block rounded-full border border-border bg-card px-3 py-1 text-sm hover:border-primary">
                  {monthLabel(month)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mt-10">
        <h2 className="font-heading text-2xl">Related birds</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          {related.map((item) => (
            <li key={item.slug}>
              <div className="rounded-xl border border-border bg-card p-3 hover:border-primary">
                <Link href={`/birds/${item.slug}`} className="block">
                  <BirdPhoto slug={item.slug} imageOnly className="aspect-[4/3] w-full" />
                  <span className="mt-2 block font-heading text-lg">{item.name}</span>
                </Link>
                <BirdPhotoCredit slug={item.slug} className="mt-1" />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-8 text-sm">
        <Link href="/birds/identify" className="underline decoration-soil/60 underline-offset-2">
          What bird is in my garden?
        </Link>
        <span className="text-muted-foreground"> · </span>
        <Link href="/guides/feeding-garden-birds" className="underline decoration-soil/60 underline-offset-2">
          Feeding garden birds
        </Link>
        <span className="text-muted-foreground"> · </span>
        <Link href="/guides/feeder-hygiene" className="underline decoration-soil/60 underline-offset-2">
          Cleaning feeders
        </Link>
        <span className="text-muted-foreground"> · </span>
        <Link href="/guides/nest-boxes" className="underline decoration-soil/60 underline-offset-2">
          Nest boxes
        </Link>
        <span className="text-muted-foreground"> · </span>
        <Link href="/sowing-calendar-2027" className="underline decoration-soil/60 underline-offset-2">
          Sowing calendar
        </Link>
        {bird.slug === "magpie" ? (
          <>
            <span className="text-muted-foreground"> · </span>
            <Link href="/birds/blackbird" className="underline decoration-soil/60 underline-offset-2">
              What blackbirds eat
            </Link>
            <span className="text-muted-foreground"> · </span>
            <Link href="/guides/big-garden-birdwatch" className="underline decoration-soil/60 underline-offset-2">
              Big Garden Birdwatch 2027
            </Link>
          </>
        ) : null}
        {bird.slug === "blackbird" ? (
          <>
            <span className="text-muted-foreground"> · </span>
            <Link href="/guides/big-garden-birdwatch" className="underline decoration-soil/60 underline-offset-2">
              Big Garden Birdwatch 2027
            </Link>
            <span className="text-muted-foreground"> · </span>
            <Link href="/birds/song-thrush" className="underline decoration-soil/60 underline-offset-2">
              Song thrush
            </Link>
          </>
        ) : null}
        {bird.slug === "bullfinch" ? (
          <>
            <span className="text-muted-foreground"> · </span>
            <Link href="/guides/netting-soft-fruit" className="underline decoration-soil/60 underline-offset-2">
              Netting fruit
            </Link>
          </>
        ) : null}
        {bird.slug === "robin" ? (
          <>
            <span className="text-muted-foreground"> · </span>
            <Link href="/guides/attracting-robins" className="underline decoration-soil/60 underline-offset-2">
              Attracting robins
            </Link>
          </>
        ) : null}
        {bird.slug === "wood-pigeon" ? (
          <>
            <span className="text-muted-foreground"> · </span>
            <Link href="/grow/kale" className="underline decoration-soil/60 underline-offset-2">
              Kale
            </Link>
          </>
        ) : null}
      </p>

      <section className="mt-10 space-y-3">
        <h2 className="font-heading text-2xl">Sources</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm">
          {bird.sources.map((source) => (
            <li key={source.href}>
              <a href={source.href} className="font-medium underline decoration-soil/60 underline-offset-2" rel="noreferrer">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <FaqList faqs={faqs} />
      <JsonLd
        data={articleJsonLd({
          title: bird.slug === "magpie" ? "What to feed magpies in the UK" : `What to feed a ${bird.name.toLowerCase()}`,
          description: bird.summary,
          path,
          datePublished: EVERGREEN_DATE,
          dateModified: bird.lastReviewed,
        })}
      />
    </article>
  );
}
