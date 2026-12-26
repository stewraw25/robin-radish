"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/app-link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (videoRef.current && !prefersReducedMotion) {
      videoRef.current.play().catch(() => {
        // Autoplay may be blocked; that's fine
      });
    }
  }, [prefersReducedMotion]);

  return (
    <section className="relative overflow-hidden">
      {/* Warm gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50/80 via-background to-leaf/5" />
      
      {/* Video/Image Background - subtle overlay */}
      <div className="absolute inset-0 z-0">
        {!prefersReducedMotion ? (
          <video
            ref={videoRef}
            className={cn(
              "h-full w-full object-cover transition-opacity duration-1000",
              videoLoaded ? "opacity-20" : "opacity-0"
            )}
            autoPlay
            muted
            loop
            playsInline
            poster="/hero/hero-poster.webp"
            onCanPlay={() => setVideoLoaded(true)}
          >
            <source src="/hero/hero-slideshow.webm" type="video/webm" />
            <source src="/hero/hero-slideshow.mp4" type="video/mp4" />
          </video>
        ) : (
          <div
            className="h-full w-full bg-cover bg-center opacity-15"
            style={{ backgroundImage: "url(/hero/hero-poster.webp)" }}
            aria-hidden="true"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16 md:py-20">
        <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-12">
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
                this week's jobs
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

          {/* Featured product image - visible on larger screens */}
          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-robin/10 via-transparent to-leaf/10 blur-2xl" />
              <Link href="/sowing-calendar-2027" className="relative block overflow-hidden rounded-2xl border border-border/50 bg-card shadow-xl transition-transform hover:scale-[1.02]">
                <Image
                  src="/shop/preview-v2/veg2027-01-hero-kitchen.webp"
                  alt="The Robin & Radish 2027 UK vegetable sowing calendar displayed in a kitchen setting, showing botanical illustrations and monthly sowing dates"
                  width={700}
                  height={525}
                  className="h-auto w-full"
                  priority
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
                  <p className="text-sm font-medium">2027 UK Sowing Calendar</p>
                  <p className="text-xs opacity-90">£24.99 · Free UK postage</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
