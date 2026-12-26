import Image from "next/image";
import Link from "@/components/app-link";
import { EtsyBuyLink } from "@/components/etsy-buy-link";
import { buttonVariants } from "@/components/ui/button";
import type { PrintProduct } from "@/lib/prints";
import { publicAsset } from "@/lib/site";
import { cn } from "@/lib/utils";

export function FeaturedProductCard({ product, featured = false }: { product: PrintProduct; featured?: boolean }) {
  return (
    <article className={cn(
      "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg",
      featured && "md:col-span-2 md:flex-row"
    )}>
      <Link href={product.path} className={cn(
        "relative block overflow-hidden",
        featured ? "md:w-1/2" : "aspect-[4/3]"
      )}>
        <Image
          src={publicAsset(product.cardImage.file)}
          alt={product.cardImage.alt}
          width={product.cardImage.width}
          height={product.cardImage.height}
          className={cn(
            "h-full w-full object-cover transition-transform duration-300 group-hover:scale-105",
            featured ? "aspect-[4/3] md:aspect-auto" : ""
          )}
          loading="lazy"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      </Link>
      <div className={cn(
        "flex flex-1 flex-col justify-between p-5",
        featured && "md:p-6 lg:p-8"
      )}>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-robin">
            {product.id === "calendar" ? "2027 Wall Calendar" : "Evergreen Chart"}
          </p>
          <h3 className={cn(
            "mt-2 font-heading",
            featured ? "text-2xl lg:text-3xl" : "text-xl"
          )}>
            <Link href={product.path} className="hover:underline">
              {product.name}
            </Link>
          </h3>
          <p className={cn(
            "mt-2 leading-relaxed text-muted-foreground",
            featured ? "text-base" : "text-sm line-clamp-2"
          )}>
            {product.summary}
          </p>
        </div>
        <div className="mt-4">
          <p className="text-xl font-semibold text-foreground">
            {product.priceLabel}
            <span className="ml-2 text-sm font-normal text-muted-foreground">{product.postage}</span>
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <EtsyBuyLink product={product} />
            <Link href={product.path} className={cn(buttonVariants({ variant: "outline" }), "h-10 px-4")}>
              View details
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export function FeaturedProductsSection({ products }: { products: PrintProduct[] }) {
  const [calendar, chart] = products;
  
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-robin">Shop prints</p>
          <h2 className="mt-1 font-heading text-3xl sm:text-4xl">2027 calendar & wall chart</h2>
        </div>
        <Link href="/shop" className="hidden text-sm font-medium underline decoration-soil/60 underline-offset-2 hover:decoration-soil sm:block">
          View all prints
        </Link>
      </div>
      <p className="mt-3 max-w-3xl text-muted-foreground">
        Printed sowing calendars for UK vegetable gardens and allotments. Made to order, with free UK postage. The same months are on the free sowing planner.
      </p>
      
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {calendar && <FeaturedProductCard product={calendar} featured />}
      </div>
      
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {chart && <FeaturedProductCard product={chart} />}
        
        {/* Free checklist card */}
        <article className="flex flex-col overflow-hidden rounded-2xl border-2 border-dashed border-leaf/40 bg-leaf/5 p-5">
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-leaf">Free download</p>
            <h3 className="mt-2 font-heading text-xl">UK Sowing Checklist</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              A free 1-page A4 PDF showing what to sow indoors and outdoors each month. No sign-up needed.
            </p>
          </div>
          <div className="mt-4">
            <Link href="/free-sowing-checklist" className={cn(buttonVariants({ variant: "secondary" }), "h-10 px-4")}>
              Download free PDF
            </Link>
          </div>
        </article>
      </div>
      
      <p className="mt-6 text-center sm:hidden">
        <Link href="/shop" className="text-sm font-medium underline decoration-soil/60 underline-offset-2">
          View all prints in the shop
        </Link>
      </p>
    </section>
  );
}
