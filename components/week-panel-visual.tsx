import Image from "next/image";
import Link from "@/components/app-link";
import { buttonVariants } from "@/components/ui/button";
import type { GardenWeek, WeekTask } from "@/lib/weeks";
import { weekRangeLabel } from "@/lib/dates";
import { publicAsset } from "@/lib/site";
import { cn } from "@/lib/utils";

function TaskList({ tasks, maxItems = 3 }: { tasks: WeekTask[]; maxItems?: number }) {
  const displayTasks = tasks.slice(0, maxItems);
  return (
    <ul className="space-y-2">
      {displayTasks.map((task) => (
        <li key={task.name} className="flex gap-2">
          <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary-foreground/60" aria-hidden="true" />
          <div>
            <p className="font-medium text-primary-foreground">{task.name}</p>
            <p className="text-sm leading-relaxed text-primary-foreground/80">{task.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function WeekPanelVisual({
  week,
  live,
}: {
  week: GardenWeek;
  live: boolean;
}) {
  const range = weekRangeLabel(week.weekOf);
  
  return (
    <section aria-labelledby="week-heading" className="relative overflow-hidden bg-primary text-primary-foreground">
      {/* Decorative background image */}
      <div className="absolute inset-0 opacity-10">
        <Image
          src={publicAsset("/plates/december-768.webp")}
          alt=""
          fill
          className="object-cover"
          aria-hidden="true"
          loading="lazy"
        />
      </div>
      
      <div className="relative mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="flex-1">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-foreground/80">
              This week in the garden
            </p>
            <h2 id="week-heading" className="mt-1 font-heading text-3xl sm:text-4xl">
              {range}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-primary-foreground/90">
              {week.intro}
            </p>
            {!live && (
              <p className="mt-3 inline-flex items-center gap-2 rounded-lg bg-background/15 px-3 py-1.5 text-sm">
                <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
                This is the latest note on the site, covering an earlier week.
              </p>
            )}
          </div>
          <div className="flex-shrink-0">
            <Link
              href={`/this-week/${week.weekOf}`}
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "h-11 px-5 font-semibold"
              )}
            >
              Read the full note
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-xl bg-card/95 p-4 text-card-foreground backdrop-blur-sm">
            <h3 className="flex items-center gap-2 font-heading text-lg">
              <span className="text-leaf" aria-hidden="true">🌱</span>
              Sow & plant
            </h3>
            <div className="mt-3">
              <TaskList tasks={week.sow} maxItems={2} />
            </div>
          </article>
          
          <article className="rounded-xl bg-card/95 p-4 text-card-foreground backdrop-blur-sm">
            <h3 className="flex items-center gap-2 font-heading text-lg">
              <span className="text-soil" aria-hidden="true">🥕</span>
              Harvest
            </h3>
            <div className="mt-3">
              <TaskList tasks={week.harvest} maxItems={2} />
            </div>
          </article>
          
          <article className="rounded-xl bg-card/95 p-4 text-card-foreground backdrop-blur-sm">
            <h3 className="flex items-center gap-2 font-heading text-lg">
              <span className="text-robin" aria-hidden="true">🐦</span>
              Birds to look for
            </h3>
            <div className="mt-3">
              <TaskList tasks={week.birds} maxItems={2} />
            </div>
          </article>
          
          <article className="rounded-xl bg-card/95 p-4 text-card-foreground backdrop-blur-sm">
            <h3 className="flex items-center gap-2 font-heading text-lg">
              <span aria-hidden="true">🌻</span>
              What to put out
            </h3>
            <div className="mt-3">
              <TaskList tasks={week.food} maxItems={2} />
            </div>
          </article>
        </div>

        <p className="mt-6 text-center text-sm text-primary-foreground/70">
          <Link href="/this-week" className="font-medium underline decoration-primary-foreground/40 underline-offset-4 hover:decoration-primary-foreground/70">
            Browse all weekly notes
          </Link>
        </p>
      </div>
    </section>
  );
}
