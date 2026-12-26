import { JsonLd } from "@/components/json-ld";
import { absoluteUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

export type ProductVideoId =
  | "veg-sowing-calendar-2027"
  | "sowing-chart"
  | "perpetual-calendar"
  | "cut-flower-calendar"
  | "growing-planner";

type ProductVideoInfo = {
  name: string;
  description: string;
  /** ISO 8601 duration, for VideoObject. */
  duration: string;
};

export const productVideos: Record<ProductVideoId, ProductVideoInfo> = {
  "veg-sowing-calendar-2027": {
    name: "2027 UK Vegetable Sowing Calendar: short look at the print",
    description:
      "A short video panning across mockups of the Robin & Radish 2027 UK vegetable sowing calendar, showing the cover and the monthly botanical pages. The pictures are mockups, not photographs of a printed copy.",
    duration: "PT14S",
  },
  "sowing-chart": {
    name: "UK Sowing Chart: short look at the print",
    description:
      "A short video panning across mockups of the Robin & Radish UK sowing and growing wall chart, showing the crop rows and month columns. The pictures are mockups, not photographs of a printed copy.",
    duration: "PT14S",
  },
  "perpetual-calendar": {
    name: "Perpetual Calendar: short look at the print",
    description:
      "A short video panning across mockups of the Robin & Radish dateless perpetual calendar of UK seasonal fruit and vegetables. The pictures are mockups, not photographs of a printed copy.",
    duration: "PT14S",
  },
  "cut-flower-calendar": {
    name: "2027 Cut Flower Calendar: short look at the print",
    description:
      "A short video panning across mockups of the Robin & Radish 2027 cut flower and flower garden sowing calendar. The pictures are mockups, not photographs of a printed copy.",
    duration: "PT12S",
  },
  "growing-planner": {
    name: "Growing Planner: short look at the print",
    description:
      "A short video panning across mockups of the Robin & Radish UK growing planner pack, including botanical colour edition pages and ink-friendly home-print pages. The pictures are mockups, not photographs of a printed copy.",
    duration: "PT14S",
  },
};

/** Date the product videos were added to the site. */
const UPLOAD_DATE = "2026-12-26";

export function ProductVideo({
  id,
  className,
  headingLevel = "h2",
  showHeading = true,
}: {
  id: ProductVideoId;
  className?: string;
  headingLevel?: "h2" | "h3";
  showHeading?: boolean;
}) {
  const video = productVideos[id];
  const base = `/video/${id}`;
  const Heading = headingLevel;
  const headingId = `video-${id}-heading`;

  return (
    <figure className={cn("overflow-hidden rounded-xl border border-border bg-card", className)}>
      {showHeading ? (
        <Heading id={headingId} className="px-4 pt-4 font-heading text-xl sm:px-5">
          {video.name}
        </Heading>
      ) : null}
      <video
        className="mt-3 aspect-[4/3] h-auto w-full bg-muted"
        controls
        muted
        playsInline
        preload="none"
        poster={`${base}-poster.webp`}
        width={1280}
        height={960}
        aria-label={video.name}
      >
        <source src={`${base}.webm`} type="video/webm" />
        <source src={`${base}.mp4`} type="video/mp4" />
        Your browser cannot play this video.
      </video>
      <figcaption className="px-4 py-3 text-sm text-muted-foreground sm:px-5">
        Short video of the mockups. A mockup, not a photograph.
      </figcaption>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: video.name,
          description: video.description,
          thumbnailUrl: [absoluteUrl(`${base}-poster.webp`)],
          uploadDate: UPLOAD_DATE,
          duration: video.duration,
          contentUrl: absoluteUrl(`${base}.mp4`),
        }}
      />
    </figure>
  );
}
