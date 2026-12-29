"use client";

import Link from "@/components/app-link";
import { useMemo, useState } from "react";
import { BirdPhoto, BirdPhotoCredit } from "@/components/bird-photo";
import { Button } from "@/components/ui/button";
import { getBird } from "@/lib/birds";
import { comparePairs } from "@/lib/bird-compare";
import {
  BEHAVIOUR_OPTIONS,
  COLOUR_OPTIONS,
  SIZE_OPTIONS,
  filtersAreEmpty,
  matchBirds,
  type BirdBehaviour,
  type BirdColour,
  type BirdSize,
} from "@/lib/bird-id";

type Filters = {
  size: BirdSize | null;
  colour: BirdColour | null;
  behaviour: BirdBehaviour | null;
};

const empty: Filters = { size: null, colour: null, behaviour: null };

export function BirdIdentifier() {
  const [filters, setFilters] = useState<Filters>(empty);

  const matches = useMemo(() => matchBirds(filters), [filters]);
  const ready = !filtersAreEmpty(filters);

  function reset() {
    setFilters(empty);
  }

  return (
    <form
      className="space-y-8"
      onSubmit={(event) => event.preventDefault()}
      onReset={(event) => {
        event.preventDefault();
        reset();
      }}
    >
      <fieldset className="space-y-3">
        <legend className="font-heading text-xl">How big was it?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {SIZE_OPTIONS.map((option) => (
            <label
              key={option.id}
              className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border border-border bg-card px-3 py-3 has-[:checked]:border-primary has-[:checked]:bg-secondary"
            >
              <input
                type="radio"
                name="size"
                value={option.id}
                checked={filters.size === option.id}
                onChange={() => setFilters((current) => ({ ...current, size: option.id }))}
                className="mt-1 size-4 accent-primary"
              />
              <span>
                <span className="block font-medium">{option.label}</span>
                <span className="block text-sm text-muted-foreground">{option.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="font-heading text-xl">What colour stood out?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {COLOUR_OPTIONS.map((option) => (
            <label
              key={option.id}
              className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border border-border bg-card px-3 py-3 has-[:checked]:border-primary has-[:checked]:bg-secondary"
            >
              <input
                type="radio"
                name="colour"
                value={option.id}
                checked={filters.colour === option.id}
                onChange={() => setFilters((current) => ({ ...current, colour: option.id }))}
                className="mt-1 size-4 accent-primary"
              />
              <span>
                <span className="block font-medium">{option.label}</span>
                <span className="block text-sm text-muted-foreground">{option.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="font-heading text-xl">What was it doing?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {BEHAVIOUR_OPTIONS.map((option) => (
            <label
              key={option.id}
              className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border border-border bg-card px-3 py-3 has-[:checked]:border-primary has-[:checked]:bg-secondary"
            >
              <input
                type="radio"
                name="behaviour"
                value={option.id}
                checked={filters.behaviour === option.id}
                onChange={() => setFilters((current) => ({ ...current, behaviour: option.id }))}
                className="mt-1 size-4 accent-primary"
              />
              <span>
                <span className="block font-medium">{option.label}</span>
                <span className="block text-sm text-muted-foreground">{option.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-wrap gap-3">
        <Button type="reset" variant="outline" className="h-11 px-5 text-base">
          Clear choices
        </Button>
      </div>

      <section aria-labelledby="id-results" className="space-y-4">
        <h2 id="id-results" className="font-heading text-2xl">
          Possible matches
        </h2>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {!ready
            ? "Choose a size, a colour, or what the bird was doing. You can pick one of each. The list stays empty until you choose something, so a page load does not download every photograph."
            : matches.length === 0
              ? "Nothing on this site matches all of those choices. Clear one filter, or browse the birds hub and the similar-species pages."
              : matches.length === 1
                ? "One species on this site matches those choices. Open the page to check the field marks."
                : `${matches.length} species on this site match those choices. Open a page to check the field marks, or use a similar-species comparison if two look alike.`}
        </p>

        {ready && matches.length > 0 ? (
          <ul className="grid gap-3 sm:grid-cols-2">
            {matches.map((slug) => {
              const bird = getBird(slug);
              if (!bird) return null;
              return (
                <li key={slug}>
                  <div className="h-full rounded-xl border border-border bg-card p-3 hover:border-primary">
                    <Link href={`/birds/${slug}`} className="flex items-start gap-3">
                      <BirdPhoto slug={slug} imageOnly className="aspect-[4/3] w-24 shrink-0" />
                      <span className="min-w-0">
                        <span className="block font-heading text-xl">{bird.name}</span>
                        <span className="mt-1 block text-sm text-muted-foreground">{bird.summary}</span>
                      </span>
                    </Link>
                    <BirdPhotoCredit slug={slug} className="mt-2" />
                  </div>
                </li>
              );
            })}
          </ul>
        ) : null}
      </section>

      <section aria-labelledby="id-compare" className="space-y-3">
        <h2 id="id-compare" className="font-heading text-2xl">
          Similar species
        </h2>
        <p className="text-sm text-muted-foreground">
          If two birds still look the same, these side-by-side pages use RSPB field marks. Chiffchaff and willow warbler do not have pages on this site yet, so that pair is not included.
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {comparePairs.map((pair) => (
            <li key={pair.slug}>
              <Link
                href={`/birds/compare/${pair.slug}`}
                className="block rounded-xl border border-border bg-card px-4 py-3 font-medium underline-offset-2 hover:border-primary hover:underline"
              >
                {pair.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </form>
  );
}
