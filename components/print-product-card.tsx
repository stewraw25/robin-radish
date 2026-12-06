import Image from "next/image";
import Link from "@/components/app-link";
import { EtsyBuyLink } from "@/components/etsy-buy-link";
import { buttonVariants } from "@/components/ui/button";
import type { PrintProduct } from "@/lib/prints";
import { publicAsset } from "@/lib/site";
import { cn } from "@/lib/utils";

export function PrintProductCard({ product }: { product: PrintProduct }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card">
      <Link href={product.path} className="block overflow-hidden">
        <Image
          src={publicAsset(product.cardImage.file)}
          alt={product.cardImage.alt}
          width={product.cardImage.width}
          height={product.cardImage.height}
          unoptimized
          className="h-auto w-full"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-2xl">
          <Link href={product.path} className="hover:underline">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-lg font-semibold text-foreground">
          {product.priceLabel}
          <span className="ml-2 text-sm font-normal text-muted-foreground">{product.postage}</span>
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.summary}</p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <EtsyBuyLink product={product} />
          <Link href={product.path} className={cn(buttonVariants({ size: "lg", variant: "outline" }), "h-11 px-5 text-base")}>
            Find out more
          </Link>
        </div>
      </div>
    </article>
  );
}

export function PrintProductGrid({ products }: { products: PrintProduct[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {products.map((product) => (
        <li key={product.id}>
          <PrintProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
