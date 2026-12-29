"use client";

import Link from "@/components/app-link";
import { useMemo, useState } from "react";
import {
  DIFFICULTY_OPTIONS,
  SEASON_OPTIONS,
  SPACE_OPTIONS,
  SUN_OPTIONS,
  type CropBrowseItem,
  type DifficultyId,
  type SeasonId,
  type SpaceId,
  type SunId,
} from "@/lib/crop-browse";

export function CropLibrary({ items }: { items: CropBrowseItem[] }) {
  const [season, setSeason] = useState<SeasonId | "any">("any");
  const [sun, setSun] = useState<SunId | "any">("any");
  const [space, setSpace] = useState<SpaceId | "any">("any");
  const [difficulty, setDifficulty] = useState<DifficultyId | "any">("any");

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (season !== "any" && !item.seasons.includes(season)) return false;
      if (sun === "sun" && item.sun !== "sun" && item.sun !== "sun-or-light-shade") return false;
      if (sun === "sun-or-light-shade" && item.sun !== "sun-or-light-shade") return false;
      if (space !== "any" && !item.spaces.includes(space)) return false;
      if (difficulty !== "any" && !item.difficulties.includes(difficulty)) return false;
      return true;
    });
  }, [items, season, sun, space, difficulty]);

  const vegetables = filtered.filter((item) => item.kind === "vegetable");
  const herbs = filtered.filter((item) => item.kind === "herb");

  function clear() {
    setSeason("any");
    setSun("any");
    setSpace("any");
    setDifficulty("any");
  }

  return (
    <div className="mt-8 space-y-8">
      <form className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-6" onSubmit={(event) => event.preventDefault()}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-heading text-2xl">Browse the crop library</h2>
          <button
            type="button"
            onClick={clear}
            className="inline-flex min-h-11 items-center rounded-lg border border-border px-3 py-2 text-sm font-medium"
          >
            Clear filters
          </button>
        </div>
        <p className="text-sm text-muted-foreground">
          Filters use harvest months, the position note on each crop page, and crops already named in the first-year, beginner, container and raised-bed guides. Difficulty follows the beginner planning guide: forgiving crops, the first-year list, and crops that need more attention or space.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <FilterSelect
            id="crop-season"
            label="Harvest season"
            value={season}
            onChange={(value) => setSeason(value as SeasonId | "any")}
            options={SEASON_OPTIONS}
          />
          <FilterSelect
            id="crop-sun"
            label="Sun"
            value={sun}
            onChange={(value) => setSun(value as SunId | "any")}
            options={SUN_OPTIONS}
          />
          <FilterSelect
            id="crop-space"
            label="Growing space"
            value={space}
            onChange={(value) => setSpace(value as SpaceId | "any")}
            options={SPACE_OPTIONS}
          />
          <FilterSelect
            id="crop-difficulty"
            label="Difficulty"
            value={difficulty}
            onChange={(value) => setDifficulty(value as DifficultyId | "any")}
            options={DIFFICULTY_OPTIONS}
          />
        </div>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "crop" : "crops"} match these filters.
        </p>
      </form>

      <CropGroup title="Vegetables" crops={vegetables} />
      <CropGroup title="Herbs" crops={herbs} />
    </div>
  );
}

function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { id: string; label: string }[];
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full rounded-lg border border-input bg-background px-3 text-base"
      >
        <option value="any">Any</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function CropGroup({ title, crops }: { title: string; crops: CropBrowseItem[] }) {
  return (
    <section>
      <h2 className="font-heading text-2xl">{title}</h2>
      {crops.length === 0 ? (
        <p className="mt-3 text-sm text-muted-foreground">No {title.toLowerCase()} match these filters.</p>
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {crops.map((crop) => (
            <li key={crop.slug}>
              <Link
                href={`/grow/${crop.slug}`}
                prefetch={false}
                className="block h-full rounded-xl border border-border bg-card p-4 hover:border-primary"
              >
                <h3 className="font-heading text-xl">{crop.name}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{crop.note}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
