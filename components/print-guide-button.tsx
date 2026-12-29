"use client";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PrintGuideButton({
  className,
  label = "Print this guide",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={cn(buttonVariants({ variant: "outline", size: "sm" }), "min-h-11 px-3 print:hidden", className)}
    >
      {label}
    </button>
  );
}
