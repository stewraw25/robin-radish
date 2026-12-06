import Link from "@/components/app-link";

export function AffiliateNotice() {
  return (
    <p className="rounded-lg border border-border bg-secondary/70 px-3 py-2 text-sm leading-relaxed text-foreground print:hidden">
      <strong className="font-semibold">Affiliate notice. </strong>
      Amazon search links may still appear on this site. The Amazon Associates account used here was closed on 30 November 2026, so this site does not claim commission from Amazon purchases. Some other links go to seed or bird-food shops and may be affiliate links if that shop&apos;s programme is in use, at no extra cost to you. Shop links open in a new tab.{" "}
      <Link href="/disclosure" className="font-medium underline decoration-soil/60 underline-offset-2">
        Full disclosure
      </Link>
      .
    </p>
  );
}
