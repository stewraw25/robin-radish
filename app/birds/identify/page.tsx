import Link from "@/components/app-link";
import { PageBanner } from "@/components/page-banner";
import { BirdIdentifier } from "@/components/bird-identifier";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "What bird is in my garden",
  description:
    "A simple chooser for UK garden birds: pick a size, a colour and a behaviour to get species pages. No app, and no scores.",
  path: "/birds/identify",
});

export default function IdentifyBirdPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Garden birds", path: "/birds" },
          { name: "What bird is in my garden", path: "/birds/identify" },
        ]}
      />
      <header className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold text-robin">Garden birds</p>
        <h1 className="mt-2 font-heading text-4xl">What bird is in my garden?</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Choose a size, a colour that stood out, and what the bird was doing. You get links to the species pages on this site, not a definite identification and not a score. The chooser runs in your browser and does not send what you pick anywhere.
        </p>
        <p className="mt-3 text-sm">
          If you already know the bird, start from the{" "}
          <Link href="/birds" className="font-medium underline decoration-soil/60 underline-offset-2">
            birds hub
          </Link>
          . For food rather than identification, use the{" "}
          <Link href="/quiz" className="font-medium underline decoration-soil/60 underline-offset-2">
            bird food quiz
          </Link>
          .
        </p>
      </header>
      <PageBanner kind="robin-blossom" />
      <BirdIdentifier />
      <noscript>
        <p className="mt-6 text-sm">
          This chooser runs in the browser. You can still browse every species on the{" "}
          <Link href="/birds">garden birds</Link> pages, or open a similar-species comparison.
        </p>
      </noscript>
    </div>
  );
}
