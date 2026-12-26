import { GardenBadge } from "@/components/garden-badge";
import { cn } from "@/lib/utils";

export function LogoLockup({ large = false }: { large?: boolean }) {
  return (
    <span className={cn("inline-flex items-center", large ? "gap-4" : "gap-2.5")}>
      <GardenBadge className={large ? "h-32 w-32" : "h-10 w-10"} />
      <span className={cn("font-heading leading-none text-foreground", large ? "text-5xl sm:text-6xl" : "text-lg sm:text-xl")}>
        Robin & Radish
      </span>
    </span>
  );
}
