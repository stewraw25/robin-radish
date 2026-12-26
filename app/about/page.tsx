import Link from "@/components/app-link";
import { PageBanner } from "@/components/page-banner";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMeta } from "@/lib/seo";
import { BYLINE } from "@/lib/site";

export const metadata = pageMeta({
  title: "About",
  description: "What Robin & Radish is: a UK guide to growing food at home and feeding garden birds, published under one byline, researched from official sources.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
      <h1 className="font-heading text-4xl">About</h1>
      <PageBanner kind="robin-blossom" />
      <div className="mt-6 space-y-4 rounded-2xl border border-[#d5e8c4] bg-card p-5 leading-relaxed shadow-sm sm:p-7">
        <p>
          Robin & Radish is a UK garden guide with two subjects that usually live on different websites: growing food, and feeding garden birds. The weekly note covers both, because that is how a lot of gardens actually get used.
        </p>
        <p>
          The sowing dates are general ranges for the north and south of the country. The bird notes describe ordinary foods and how to offer them. They are not a forecast, a soil test, or a promise that a particular bird will turn up.
        </p>
        <p>
          Pages are published under the byline {BYLINE}. There is no separate named author, and the site does not list qualifications, awards or professional credentials. Guides are researched from official sources, mainly the Royal Horticultural Society for growing food, and the RSPB and the British Trust for Ornithology for garden birds. The{" "}
          <Link href="/editorial-policy" className="underline decoration-soil/60 underline-offset-2">
            editorial policy
          </Link>{" "}
          explains how that work is done, what is not invented, and how to send a correction.
        </p>
        <p>
          Robin & Radish is a garden guide first. Printed sowing calendars and wall charts are sold on Etsy; the prices and product details are on the{" "}
          <Link href="/shop" className="underline decoration-soil/60 underline-offset-2">
            shop
          </Link>{" "}
          page. Some other links go to Amazon, seed merchants and bird-food shops. The Amazon Associates account used on this site was closed on 30 November 2026, so the site does not claim commission from Amazon purchases. Read the{" "}
          <Link href="/disclosure" className="underline decoration-soil/60 underline-offset-2">
            affiliate disclosure
          </Link>{" "}
          before you follow the links. The site does not publish scores, star ratings or reviews.
        </p>
      </div>
    </div>
  );
}
