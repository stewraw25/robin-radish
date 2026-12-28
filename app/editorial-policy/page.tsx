import Link from "@/components/app-link";
import { PageBanner } from "@/components/page-banner";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JOBBER_REQUEST_FORM_URL } from "@/lib/jobber";
import { pageMeta } from "@/lib/seo";
import { BYLINE, getContactEmail, SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: "Editorial policy",
  description: "How Robin & Radish researches guides, which official sources it uses, and what the site does not invent or claim.",
  path: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  const email = getContactEmail();
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Editorial policy", path: "/editorial-policy" }]} />
      <h1 className="font-heading text-4xl">Editorial policy</h1>
      <PageBanner kind="robin-blossom" />
      <p className="mt-3 text-sm text-muted-foreground">30 November 2026</p>
      <div className="mt-6 space-y-4 leading-relaxed">
        <p>
          {SITE_NAME} is a UK garden guide to growing food at home and feeding garden birds. This page describes how the guides are put together. It sits with the{" "}
          <Link href="/about" className="underline decoration-soil/60 underline-offset-2">
            about
          </Link>{" "}
          page.
        </p>

        <h2 className="pt-2 font-heading text-2xl">Who writes it</h2>
        <p>
          Pages are published under the byline {BYLINE}. There is no separate named author on this site, and no list of qualifications, memberships, awards or professional credentials. The byline is the name of the site, not a claim that a particular person is a horticulturist, ornithologist or journalist.
        </p>

        <h2 className="pt-2 font-heading text-2xl">How guides are researched</h2>
        <p>
          Growing guides are checked against official horticultural advice, mainly from the Royal Horticultural Society. Bird guides are checked against official conservation and bird-study sources, mainly the RSPB and the British Trust for Ornithology. Where a page is about hedgehogs or garden disease, it may also cite the British Hedgehog Preservation Society, People&apos;s Trust for Endangered Species, Hedgehog Street or Garden Wildlife Health. A page that uses those sources links to them.
        </p>
        <p>
          Ireland sowing notes may cite Met Éireann or Teagasc where those pages are listed. Weather context may cite the Met Office. Those are the sources named on the relevant pages, not a complete library.
        </p>
        <p>
          Sowing and planting months are general ranges for the south and the north of the UK, not a forecast for one garden. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than the listed range.
        </p>
        <p>
          Bird feeding notes describe ordinary foods and how to offer them, following current official guidance where a page cites it. They are not a promise that a particular bird will visit. Conservation status is mentioned only as a Green, Amber or Red listing cited from the RSPB or the BTO. The site does not invent population percentages or lifespan figures.
        </p>

        <h2 className="pt-2 font-heading text-2xl">What this site does not invent</h2>
        <p>
          The site does not invent jobs, customers, photographs, prices, reviews, ratings or statistics. It does not publish product reviews, star ratings, awards or testimonials. Shop links to other retailers are searches or merchant pages, not a ranking of one bag or one seed packet over another.
        </p>
        <p>
          Bird photographs come from Wikimedia Commons. Each one is shown with the photographer&apos;s name, the licence, and a link to the file page. Calendar plates and print mockups are Robin & Radish artwork; captions say so, and say when an image is a mockup rather than a photograph of a printed copy.
        </p>

        <h2 className="pt-2 font-heading text-2xl">Corrections</h2>
        <p>
          If a fact, a source link or a photo credit is wrong, please use the{" "}
          <Link href="/contact" className="underline decoration-soil/60 underline-offset-2">
            contact
          </Link>{" "}
          page, which links to Stewart&apos;s{" "}
          <a className="underline underline-offset-2" href={JOBBER_REQUEST_FORM_URL} target="_blank" rel="noopener noreferrer">
            Jobber request form
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          {email ? (
            <>
              {" "}
              or email <a className="underline underline-offset-2" href={`mailto:${email}`}>{email}</a>
            </>
          ) : null}
          . Corrections are made on the page once they have been checked against the official source.
        </p>

        <h2 className="pt-2 font-heading text-2xl">Shop links</h2>
        <p>
          Printed sowing calendars and wall charts are sold on Etsy from this site&apos;s own listings. Some other links go to Amazon, seed merchants and bird-food shops. The Amazon Associates account used here was closed on 30 November 2026, so this site does not claim commission from Amazon purchases. Other shop links are explained on the{" "}
          <Link href="/disclosure" className="underline decoration-soil/60 underline-offset-2">
            affiliate disclosure
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
