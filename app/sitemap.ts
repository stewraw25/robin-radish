import type { MetadataRoute } from "next";
import { comparePairs } from "@/lib/bird-compare";
import { birds } from "@/lib/birds";
import { getCropCare } from "@/lib/crop-care";
import { crops, MONTHS } from "@/lib/crops";
import { getGuides } from "@/lib/guides";
import { absoluteLanguages } from "@/lib/hreflang";
import { absoluteUrl, EVERGREEN_DATE } from "@/lib/site";
import { getWeeks } from "@/lib/weeks";

function latestDate(dates: string[]): string {
  return dates.reduce((latest, date) => (date > latest ? date : latest), EVERGREEN_DATE);
}

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/start-here", priority: 0.9, changeFrequency: "monthly" },
    { path: "/shop", priority: 0.9, changeFrequency: "monthly" },
    { path: "/sowing-calendar-2027", priority: 0.9, changeFrequency: "monthly" },
    { path: "/sowing-chart", priority: 0.8, changeFrequency: "monthly" },
    { path: "/free-sowing-checklist", priority: 0.8, changeFrequency: "monthly" },
    { path: "/this-week", priority: 0.9, changeFrequency: "weekly" },
    { path: "/what-to-sow", priority: 0.8, changeFrequency: "monthly" },
    { path: "/grow", priority: 0.7, changeFrequency: "monthly" },
    { path: "/birds", priority: 0.7, changeFrequency: "monthly" },
    { path: "/birds/identify", priority: 0.8, changeFrequency: "monthly" },
    { path: "/planner", priority: 0.8, changeFrequency: "monthly" },
    { path: "/rotation-planner", priority: 0.7, changeFrequency: "monthly" },
    { path: "/seasonal-checklist", priority: 0.8, changeFrequency: "monthly" },
    { path: "/quiz", priority: 0.8, changeFrequency: "monthly" },
    { path: "/guides", priority: 0.7, changeFrequency: "monthly" },
    { path: "/about", priority: 0.4, changeFrequency: "yearly" },
    { path: "/editorial-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/disclosure", priority: 0.3, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.3, changeFrequency: "yearly" },
    { path: "/ie", priority: 0.6, changeFrequency: "monthly" },
    { path: "/ie/sowing", priority: 0.7, changeFrequency: "monthly" },
  ] as const;

  const guides = getGuides();
  const weeks = getWeeks();
  const latestGuide = latestDate(guides.map((guide) => guide.updated ?? guide.date));
  const latestWeek = latestDate(weeks.map((week) => week.weekOf));
  const latestCrop = latestDate(crops.map((crop) => getCropCare(crop.slug).lastReviewed ?? EVERGREEN_DATE));
  const latestBird = latestDate(birds.map((bird) => bird.lastReviewed ?? EVERGREEN_DATE));

  const staticLastModified: Record<string, string> = {
    "": latestDate([latestGuide, latestWeek, latestCrop, latestBird]),
    "/guides": latestGuide,
    "/grow": latestCrop,
    "/birds": latestBird,
    "/this-week": latestWeek,
  };

  const staticPages: MetadataRoute.Sitemap = pages.map(({ path, priority, changeFrequency }) => ({
    url: absoluteUrl(path || "/"),
    lastModified: staticLastModified[path] ?? EVERGREEN_DATE,
    changeFrequency,
    priority,
    alternates: { languages: absoluteLanguages(path || "/") },
  }));

  const weekPages: MetadataRoute.Sitemap = weeks.map((week) => ({
    url: absoluteUrl(`/this-week/${week.weekOf}`),
    lastModified: week.weekOf,
    changeFrequency: "weekly" as const,
    priority: 0.6,
    alternates: { languages: absoluteLanguages(`/this-week/${week.weekOf}`) },
  }));

  const guidePages: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: absoluteUrl(`/guides/${guide.slug}`),
    lastModified: guide.updated ?? guide.date,
    changeFrequency: "monthly" as const,
    priority: 0.7,
    alternates: { languages: absoluteLanguages(`/guides/${guide.slug}`) },
  }));

  const months: MetadataRoute.Sitemap = MONTHS.map((month) => ({
    url: absoluteUrl(`/what-to-sow/${month.slug}`),
    lastModified: EVERGREEN_DATE,
    changeFrequency: "monthly" as const,
    priority: 0.7,
    alternates: { languages: absoluteLanguages(`/what-to-sow/${month.slug}`) },
  }));

  const cropPages: MetadataRoute.Sitemap = crops.map((crop) => ({
    url: absoluteUrl(`/grow/${crop.slug}`),
    lastModified: getCropCare(crop.slug).lastReviewed ?? EVERGREEN_DATE,
    changeFrequency: "monthly" as const,
    priority: 0.6,
    alternates: { languages: absoluteLanguages(`/grow/${crop.slug}`) },
  }));

  const birdPages: MetadataRoute.Sitemap = birds.map((bird) => ({
    url: absoluteUrl(`/birds/${bird.slug}`),
    lastModified: bird.lastReviewed ?? EVERGREEN_DATE,
    changeFrequency: "monthly" as const,
    priority: 0.6,
    alternates: { languages: absoluteLanguages(`/birds/${bird.slug}`) },
  }));

  const comparePages: MetadataRoute.Sitemap = comparePairs.map((pair) => ({
    url: absoluteUrl(`/birds/compare/${pair.slug}`),
    lastModified: EVERGREEN_DATE,
    changeFrequency: "monthly" as const,
    priority: 0.6,
    alternates: { languages: absoluteLanguages(`/birds/compare/${pair.slug}`) },
  }));

  return [...staticPages, ...months, ...cropPages, ...birdPages, ...comparePages, ...weekPages, ...guidePages];
}
