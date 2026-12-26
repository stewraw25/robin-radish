"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "@/components/app-link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const HERO_ALT =
  "A European robin perched among reeds, followed by a robin on a twig, a blue tit at a bird feeder, a blackbird in an apple tree, and vegetable garden beds";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/** Server render and first paint assume no preference; the client updates after hydration. */
function getReducedMotionServer() {
  return false;
}

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionServer
  );
  const [videoLoaded, setVideoLoaded] = useState(false);

  // The video can already be ready before React hydrates and attaches onCanPlay,
  // so check readyState once it is mounted as well.
  const attachVideo = (el: HTMLVideoElement | null) => {
    videoRef.current = el;
    if (el && el.readyState >= 3) setVideoLoaded(true);
  };

  useEffect(() => {
    if (videoRef.current && !prefersReducedMotion) {
      videoRef.current.play().catch(() => {
        // Autoplay may be blocked; the poster stays visible, which is fine
      });
    }
  }, [prefersReducedMotion]);

  return (
    <section className="relative overflow-hidden">
      {/* Warm gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50/80 via-background to-leaf/5" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16 md:py-20">
        <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-center md:gap-12">
          {/* Text content - always visible for SEO */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-robin">
              UK vegetable garden & allotment guide
            </p>
            <h1 className="mt-3 font-heading text-4xl leading-[1.1] text-foreground sm:text-5xl lg:text-6xl">
              Grow food.
              <span className="block text-leaf">Feed the birds.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/80">
              Weekly jobs, sowing months and plain guides for UK plots. Plus a 2027 printed wall calendar to plan your whole year.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/shop"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 px-6 text-base font-semibold shadow-md hover:shadow-lg transition-shadow"
                )}
              >
                Shop the 2027 calendar
              </Link>
              <Link
                href="/free-sowing-checklist"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "h-12 border-2 px-6 text-base font-semibold bg-background/90 backdrop-blur-sm"
                )}
              >
                Get the free checklist
              </Link>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              Or browse{" "}
              <Link href="/this-week" className="font-medium text-foreground underline decoration-soil/50 underline-offset-2 hover:decoration-soil">
                this week&apos;s jobs
              </Link>
              ,{" "}
              <Link href="/what-to-sow" className="font-medium text-foreground underline decoration-soil/50 underline-offset-2 hover:decoration-soil">
                what to sow by month
              </Link>
              , or{" "}
              <Link href="/guides" className="font-medium text-foreground underline decoration-soil/50 underline-offset-2 hover:decoration-soil">
                starter guides
              </Link>
              .
            </p>
          </div>

          {/* Wildlife and garden video: robins, garden birds and veg beds */}
          <div>
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-robin/10 via-transparent to-leaf/10 blur-2xl" />
              <figure className="relative overflow-hidden rounded-2xl border border-border/50 bg-card shadow-xl">
                <div className="relative aspect-video w-full bg-muted">
                  {/* Poster underneath, so something shows before the video loads and when motion is reduced */}
                  <picture>
                    <source srcSet="/hero/hero-poster.webp" type="image/webp" />
                    <img
                      src="/hero/hero-poster.jpg"
                      alt={HERO_ALT}
                      width={1280}
                      height={720}
                      fetchPriority="high"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </picture>
                  {!prefersReducedMotion ? (
                    <video
                      ref={attachVideo}
                      className={cn(
                        "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000",
                        videoLoaded ? "opacity-100" : "opacity-0"
                      )}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      poster="/hero/hero-poster.webp"
                      aria-label={HERO_ALT}
                      onCanPlay={() => setVideoLoaded(true)}
            onLoadedData={() => setVideoLoaded(true)}
            onPlaying={() => setVideoLoaded(true)}
                    >
                      <source src="/hero/hero-wildlife.webm" type="video/webm" />
                      <source src="/hero/hero-wildlife.mp4" type="video/mp4" />
                    </video>
                  ) : null}
                </div>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
