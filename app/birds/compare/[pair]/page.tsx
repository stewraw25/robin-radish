import fs from "node:fs";
import { PageBanner } from "@/components/page-banner";
import path from "node:path";
import type { Metadata } from "next";
import Link from "@/components/app-link";
import { notFound } from "next/navigation";
import { BirdPhoto, BirdPhotoCredit } from "@/components/bird-photo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { birdPhoto } from "@/lib/bird-photos";
import { getBird } from "@/lib/birds";
import { comparePairs, getComparePair, type CompareSubject } from "@/lib/bird-compare";
import { articleJsonLd, faqJsonLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { EVERGREEN_DATE } from "@/lib/site";

type Params = { pair: string };

export function generateStaticParams() {
  return comparePairs.map((pair) => ({ pair: pair.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { pair: slug } = await params;
  const pair = getComparePair(slug);
  if (!pair) return {};
  return pageMeta({
    title: pair.title,
    description: pair.description,
    path: `/birds/compare/${pair.slug}`,
    type: "article",
  });
}

function cardDataUri(slug: string): string {
  const file = path.join(process.cwd(), "public", "images", "birds", "card", `${slug}.webp`);
  return `data:image/webp;base64,${fs.readFileSync(file).toString("base64")}`;
}

function subjectName(subject: CompareSubject): string {
  if (subject.kind === "external") return subject.name;
  const bird = getBird(subject.slug);
  return bird?.name ?? subject.slug;
}

function SubjectCard({ subject, priority }: { subject: CompareSubject; priority?: boolean }) {
  if (subject.kind === "external") {
    return (
      <div className="rounded-xl border border-border bg-card p-3">
        <p className="font-heading text-xl">{subject.name}</p>
        <p className="mt-2 text-sm text-muted-foreground">This bird does not have a page on this site yet.</p>
        <a href={subject.href} className="mt-2 inline-block text-sm font-medium underline decoration-soil/60 underline-offset-2" rel="noreferrer">
          RSPB: {subject.name}
        </a>
      </div>
    );
  }
  const bird = getBird(subject.slug);
  if (!bird) return null;
  const meta = birdPhoto(bird.slug);
  const cardWidth = Math.min(480, meta.width);
  const cardHeight = Math.round((meta.height * cardWidth) / meta.width);
  const photo = (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-secondary">
      {priority ? (
        // Inlined so the LCP image does not wait on a second request.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={cardDataUri(bird.slug)}
          alt={meta.alt}
          width={cardWidth}
          height={cardHeight}
          fetchPriority="high"
          decoding="sync"
          className="h-full w-full object-cover"
        />
      ) : (
        <BirdPhoto slug={bird.slug} variant="card" imageOnly className="aspect-[4/3] w-full" />
      )}
    </div>
  );
  return (
    <div className="rounded-xl border border-border bg-card p-3">
      <Link href={`/birds/${bird.slug}`} className="block" prefetch={false}>
        {photo}
        <span className="mt-2 block font-heading text-xl">{bird.name}</span>
        <span className="mt-1 block text-sm text-muted-foreground">{bird.summary}</span>
      </Link>
      <BirdPhotoCredit slug={bird.slug} className="mt-2" />
    </div>
  );
}

export default async function ComparePage({ params }: { params: Promise<Params> }) {
  const { pair: slug } = await params;
  const pair = getComparePair(slug);
  if (!pair) notFound();
  const path = `/birds/compare/${pair.slug}`;
  const columns = pair.subjects.map(subjectName);

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Garden birds", path: "/birds" },
          { name: pair.title, path },
        ]}
      />
      <header className="max-w-3xl">
        <p className="text-sm font-semibold text-robin">Similar species</p>
        <h1 className="mt-1 font-heading text-4xl sm:text-5xl">{pair.title}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{pair.intro}</p>
      </header>
      <PageBanner kind="robin-blossom" />

      <div className={`mt-8 grid gap-3 ${pair.subjects.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {pair.subjects.map((subject, index) => (
          <SubjectCard
            key={subject.kind === "site" ? subject.slug : subject.href}
            subject={subject}
            priority={index === 0}
          />
        ))}
      </div>

      <section className="mt-10">
        <h2 className="font-heading text-2xl">Field marks</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="sr-only">
              Side-by-side field marks for {columns.join(", ")}
            </caption>
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="py-2 pr-3 font-medium">
                  Feature
                </th>
                {columns.map((name) => (
                  <th key={name} scope="col" className="py-2 pr-3 font-medium">
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pair.rows.map((row) => (
                <tr key={row.feature} className="border-b border-border align-top">
                  <th scope="row" className="py-3 pr-3 font-medium">
                    {row.feature}
                  </th>
                  {row.cells.map((cell, index) => (
                    <td key={`${row.feature}-${index}`} className="py-3 pr-3 text-muted-foreground">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {pair.notes.length > 0 ? (
        <section className="mt-8 space-y-3">
          <h2 className="font-heading text-2xl">Also worth checking</h2>
          {pair.notes.map((note) => (
            <p key={note} className="leading-relaxed">
              {note}
            </p>
          ))}
        </section>
      ) : null}

      <section className="mt-8 space-y-3">
        <h2 className="font-heading text-2xl">Sources</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm">
          {pair.sources.map((source) => (
            <li key={source.href}>
              <a href={source.href} className="font-medium underline decoration-soil/60 underline-offset-2" rel="noreferrer">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-8 text-sm">
        <Link href="/birds/identify" className="underline decoration-soil/60 underline-offset-2">
          What bird is in my garden?
        </Link>
        <span className="text-muted-foreground"> · </span>
        <Link href="/birds" className="underline decoration-soil/60 underline-offset-2">
          All garden birds
        </Link>
      </p>

      <FaqList faqs={pair.faqs} />
      <JsonLd
        data={articleJsonLd({
          title: pair.title,
          description: pair.description,
          path,
          datePublished: EVERGREEN_DATE,
        })}
      />
      <JsonLd data={faqJsonLd(pair.faqs)} />
    </article>
  );
}
