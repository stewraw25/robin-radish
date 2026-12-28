import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageBanner } from "@/components/page-banner";
import { buttonVariants } from "@/components/ui/button";
import { JOBBER_REQUEST_FORM_URL } from "@/lib/jobber";
import { pageMeta } from "@/lib/seo";
import { getContactEmail } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Contact",
  description: "How to contact Robin & Radish. Enquiries go through Stewart's Jobber request form. There is no separate contact form on this site.",
  path: "/contact",
});

export default function ContactPage() {
  const email = getContactEmail();
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
      <h1 className="font-heading text-4xl">Contact</h1>
      <PageBanner kind="robin-blossom" />
      <div className="mt-6 space-y-4 leading-relaxed">
        <p>
          Robin & Radish is a garden guide. It is not a shop, and it does not take orders. Printed calendars and planners are sold on Etsy from the shop page.
        </p>
        <p>
          For an enquiry, use Stewart&apos;s existing Jobber request form. This site does not run a second contact form.
        </p>
        <p>
          <a
            href={JOBBER_REQUEST_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }), "inline-flex h-11 px-5")}
          >
            Open the Jobber request form
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
        {email ? (
          <p>
            You can also email{" "}
            <a className="font-medium underline decoration-soil/60 underline-offset-2" href={`mailto:${email}`}>
              {email}
            </a>
            .
          </p>
        ) : null}
        <p className="text-sm text-muted-foreground">
          The Jobber form asks for contact details and a description of the enquiry. Jobber&apos;s own privacy notice applies once you leave this site.
        </p>
      </div>
    </div>
  );
}
