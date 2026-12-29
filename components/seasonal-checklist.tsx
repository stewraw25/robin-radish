"use client";

import Link from "@/components/app-link";
import { useMemo, useState } from "react";
import {
  cropsInJob,
  JOB_LABELS,
  MONTHS,
  REGION_NOTE,
  type Job,
  type Region,
} from "@/lib/crops";
import { cropGrowGuideSlug } from "@/lib/crop-care";
import { monthJobGuide } from "@/lib/month-jobs";

const JOBS: Job[] = ["sow-indoors", "sow-outdoors", "plant", "harvest"];
type TickMap = Record<string, boolean>;

function tickId(region: Region, month: number, job: Job, cropSlug: string) {
  return `${region}:${month}:${job}:${cropSlug}`;
}

export function SeasonalChecklist() {
  const [region, setRegion] = useState<Region>("south");
  const [month, setMonth] = useState(1);
  const [ticks, setTicks] = useState<TickMap>({});

  const monthMeta = MONTHS.find((item) => item.value === month) ?? MONTHS[0]!;
  const jobGuide = monthJobGuide(month);
  const sections = useMemo(
    () =>
      JOBS.map((job) => ({
        job,
        crops: cropsInJob(month, region, job),
      })),
    [month, region],
  );
  const total = sections.reduce((sum, section) => sum + section.crops.length, 0);
  const done = sections.reduce(
    (sum, section) =>
      sum + section.crops.filter((crop) => ticks[tickId(region, month, section.job, crop.slug)]).length,
    0,
  );

  function toggle(id: string) {
    setTicks((current) => ({ ...current, [id]: !current[id] }));
  }

  function clearMonth() {
    setTicks((current) => {
      const next = { ...current };
      for (const section of sections) {
        for (const crop of section.crops) {
          delete next[tickId(region, month, section.job, crop.slug)];
        }
      }
      return next;
    });
  }

  return (
    <div className="space-y-8">
      <p className="hidden print:block text-sm">
        {monthMeta.label}, {region === "south" ? "south" : "north"}. South means southern England, the Midlands and much of Wales. North means northern England and Scotland.
      </p>

      <fieldset className="space-y-3 rounded-xl border border-border bg-card p-4 sm:p-6 print:hidden">
        <legend className="px-1 text-sm font-medium">Region</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {(
            [
              ["south", "South"],
              ["north", "North"],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-border px-3 py-3 has-[:checked]:border-primary has-[:checked]:bg-secondary"
            >
              <input
                type="radio"
                name="checklist-region"
                value={value}
                checked={region === value}
                onChange={() => setRegion(value)}
                className="size-4 accent-primary"
              />
              <span className="font-medium">{label}</span>
            </label>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">{REGION_NOTE}</p>
      </fieldset>

      <fieldset className="space-y-3 rounded-xl border border-border bg-card p-4 sm:p-6 print:hidden">
        <legend className="px-1 text-sm font-medium">Month</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
          {MONTHS.map((item) => (
            <label
              key={item.slug}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-border px-3 py-3 has-[:checked]:border-primary has-[:checked]:bg-secondary"
            >
              <input
                type="radio"
                name="checklist-month"
                value={item.value}
                checked={month === item.value}
                onChange={() => setMonth(item.value)}
                className="size-4 accent-primary"
              />
              <span className="font-medium">{item.label}</span>
            </label>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          The year starts at January. Ticks stay on this page while it is open. Nothing is sent to a server.
        </p>
      </fieldset>

      <section className="rounded-xl border border-border bg-card p-4 sm:p-6" aria-labelledby="checklist-month-heading">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 id="checklist-month-heading" className="font-heading text-2xl">
              {monthMeta.label} in the {region}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {done} of {total} crop jobs ticked for this month and region.
            </p>
          </div>
          <button
            type="button"
            onClick={clearMonth}
            className="inline-flex min-h-11 items-center rounded-lg border border-border px-3 py-2 text-sm font-medium print:hidden"
          >
            Clear this month
          </button>
        </div>
        <p className="mt-4 text-sm leading-relaxed print:hidden">
          Open the month jobs, then tick a crop when that job is done.{" "}
          {jobGuide ? (
            <Link href={`/guides/${jobGuide.slug}`} className="font-medium underline decoration-soil/60 underline-offset-2">
              {jobGuide.label}
            </Link>
          ) : null}
          {" · "}
          <Link href={`/what-to-sow/${monthMeta.slug}`} className="font-medium underline decoration-soil/60 underline-offset-2">
            What to sow in {monthMeta.label}
          </Link>
        </p>
      </section>

      {sections.map((section) => (
        <section key={section.job} className="rounded-xl border border-border bg-card p-4 sm:p-6">
          <h3 className="font-heading text-xl">{JOB_LABELS[section.job]}</h3>
          {section.crops.length === 0 ? (
            <p className="mt-3 text-sm text-muted-foreground">Nothing in this list for the {region} in {monthMeta.label}.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {section.crops.map((crop) => {
                const id = tickId(region, month, section.job, crop.slug);
                const guide = cropGrowGuideSlug(crop.slug);
                return (
                  <li key={crop.slug} className="rounded-lg border border-border px-3 py-2">
                    <div className="flex min-h-11 items-start gap-3">
                      <input
                        id={id}
                        type="checkbox"
                        checked={Boolean(ticks[id])}
                        onChange={() => toggle(id)}
                        className="mt-3 size-4 accent-primary"
                      />
                      <div className="py-2">
                        <label htmlFor={id} className="cursor-pointer font-medium">
                          {crop.name}
                        </label>
                        <p className="mt-1 text-sm text-muted-foreground print:hidden">
                          <Link href={`/grow/${crop.slug}`} prefetch={false} className="underline decoration-soil/60 underline-offset-2">
                            Crop page
                          </Link>
                          {guide ? (
                            <>
                              {" · "}
                              <Link href={`/guides/${guide}`} prefetch={false} className="underline decoration-soil/60 underline-offset-2">
                                Grow guide
                              </Link>
                            </>
                          ) : null}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
