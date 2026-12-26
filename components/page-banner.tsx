import { publicAsset } from "@/lib/site";

export type BannerKind = "robin-blossom" | "robin-reeds" | "lettuce-leaves" | "kale";

const BANNERS: Record<BannerKind, { alt: string; position: string }> = {
  "robin-blossom": {
    alt: "A European robin with an orange-red breast perched among branches with pink blossom",
    position: "object-[60%_50%]",
  },
  "robin-reeds": {
    alt: "A European robin singing from a reed stem",
    position: "object-[50%_45%]",
  },
  "lettuce-leaves": {
    alt: "Green and red lettuce leaves growing in a vegetable bed",
    position: "object-center",
  },
  kale: {
    alt: "Dark green curly kale plants in a vegetable garden",
    position: "object-center",
  },
};

/**
 * A bright photo strip near the top of a page. Decorative, so it sits after the
 * heading and loads lazily. Photo credits are in /media-credits.txt.
 */
export function PageBanner({
  kind,
  priority = false,
  className = "",
}: {
  kind: BannerKind;
  priority?: boolean;
  className?: string;
}) {
  const banner = BANNERS[kind];
  return (
    <figure
      className={`relative my-6 overflow-hidden rounded-2xl border-2 border-[#bfe0a8] bg-[#e3f3d8] shadow-sm ${className}`}
    >
      <picture>
        <source
          type="image/webp"
          srcSet={`${publicAsset(`/images/banners/${kind}-640.webp`)} 640w, ${publicAsset(`/images/banners/${kind}-1200.webp`)} 1200w`}
          sizes="(min-width: 1024px) 960px, 100vw"
        />
        <img
          src={publicAsset(`/images/banners/${kind}-1200.webp`)}
          alt={banner.alt}
          width={1200}
          height={514}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={`aspect-[5/2] w-full object-cover sm:aspect-[7/2] ${banner.position}`}
        />
      </picture>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#3f9a45] via-[#e8623a] to-[#e8407a]"
      />
    </figure>
  );
}
