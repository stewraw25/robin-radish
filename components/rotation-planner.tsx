"use client";

import Link from "@/components/app-link";
import { useMemo, useState } from "react";
import { Label } from "@/components/ui/label";
import {
  ROTATION_GROUPS,
  suggestedBeds,
  type RotationGroupId,
} from "@/lib/rotation";

const BED_COUNTS = [2, 3, 4] as const;

export function RotationPlanner() {
  const [bedCount, setBedCount] = useState<(typeof BED_COUNTS)[number]>(4);
  const [lastYear, setLastYear] = useState<RotationGroupId[]>([
    "potatoes",
    "legumes",
    "brassicas",
    "roots-alliums",
  ]);

  const beds = useMemo(() => suggestedBeds(bedCount, lastYear), [bedCount, lastYear]);

  function updateBed(index: number, value: RotationGroupId) {
    setLastYear((current) => {
      const next = [...current];
      next[index] = value;
      return next;
    });
  }

  return (
    <form className="space-y-8" onSubmit={(event) => event.preventDefault()}>
      <fieldset className="space-y-3 rounded-xl border border-border bg-card p-4 sm:p-6">
        <legend className="px-1 text-sm font-medium">How many beds or halves?</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {BED_COUNTS.map((count) => (
            <label
              key={count}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-border px-3 py-3 has-[:checked]:border-primary has-[:checked]:bg-secondary"
            >
              <input
                type="radio"
                name="bed-count"
                value={count}
                checked={bedCount === count}
                onChange={() => setBedCount(count)}
                className="size-4 accent-primary"
              />
              <span className="font-medium">{count} beds</span>
            </label>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          A two-bed plot can be two halves of one bed. This preview does not store your answers.
        </p>
      </fieldset>

      <div className="grid gap-4">
        {Array.from({ length: bedCount }, (_, index) => {
          const selected = lastYear[index] ?? ROTATION_GROUPS[index % ROTATION_GROUPS.length]!.id;
          const suggestion = beds[index]!;
          return (
            <section
              key={index}
              className="rounded-xl border border-border bg-card p-4 sm:p-5"
              aria-labelledby={`bed-${index}-heading`}
            >
              <h2 id={`bed-${index}-heading`} className="font-heading text-xl">
                Bed {index + 1}
              </h2>
              <div className="mt-3 space-y-2">
                <Label htmlFor={`bed-${index}-last`}>What grew here last year?</Label>
                <select
                  id={`bed-${index}-last`}
                  value={selected}
                  onChange={(event) => updateBed(index, event.target.value as RotationGroupId)}
                  className="h-11 w-full rounded-lg border border-input bg-background px-3 text-base"
                >
                  {ROTATION_GROUPS.map((group) => (
                    <option key={group.id} value={group.id}>
                      {group.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mt-4 rounded-lg bg-muted/50 p-3" aria-live="polite">
                <p className="text-sm font-medium text-foreground">Suggested this year: {suggestion.label}</p>
                <p className="mt-1 text-sm text-muted-foreground">{suggestion.examples}</p>
                <p className="mt-2 text-sm text-muted-foreground">{suggestion.note}</p>
              </div>
            </section>
          );
        })}
      </div>

      <p className="text-sm text-muted-foreground">
        These are general family moves for a UK plot, not a soil test and not a promise that a disease will leave. Write down what you actually grew. The longer note is{" "}
        <Link href="/guides/crop-rotation" className="font-medium text-foreground underline decoration-soil/60 underline-offset-2">
          crop rotation for a small plot
        </Link>
        .
      </p>
    </form>
  );
}
