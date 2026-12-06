import Image from "next/image";
import Link from "@/components/app-link";
import { EtsyBuyLink } from "@/components/etsy-buy-link";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { isLiveEtsyUrl, type PrintProduct } from "@/lib/prints";
import { productJsonLd } from "@/lib/schema";
import { publicAsset } from "@/lib/site";

export function PrintProductDetails({
  product,
  faqs,
}: {
  product: PrintProduct;
  faqs: { q: string; a: string }[];
}) {
  const offerUrl = isLiveEtsyUrl(product.etsyUrl) ? product.etsyUrl : undefined;

  return (
    <>
      <p className="mt-2 text-xl font-semibold text-foreground">
        {product.priceLabel}
        <span className="ml-2 text-base font-normal text-muted-foreground">{product.postage}</span>
      </p>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{product.summary}</p>
      <div className="mt-6">
        <EtsyBuyLink product={product} />
        <p className="mt-2 text-sm text-muted-foreground">
          {isLiveEtsyUrl(product.etsyUrl)
            ? "Opens the Etsy listing in a new tab. This is the Robin & Radish print shop, not an affiliate link."
            : "The Etsy listing link will be added when the shop is published."}
        </p>
      </div>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2">
        {product.images.map((image) => (
          <li key={image.file}>
            <figure className="overflow-hidden rounded-xl border border-border bg-card">
              <Image
                src={publicAsset(image.file)}
                alt={image.alt}
                width={image.width}
                height={image.height}
                unoptimized
                className="h-auto w-full"
              />
              {image.caption ? (
                <figcaption className="px-4 py-3 text-sm text-muted-foreground">{image.caption}</figcaption>
              ) : null}
            </figure>
          </li>
        ))}
      </ul>
      <section className="mt-10 space-y-3">
        <h2 className="font-heading text-2xl">What you get</h2>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed">
          {product.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </section>
      {faqs.length > 0 ? <FaqList faqs={faqs} /> : null}
      <JsonLd
        data={productJsonLd({
          name: product.name,
          description: product.description,
          path: product.path,
          imageFiles: product.images.map((image) => image.file),
          priceGbp: product.priceGbp,
          sku: product.sku,
          offerUrl,
        })}
      />
    </>
  );
}

export function OtherPrintLink({ product }: { product: PrintProduct }) {
  return (
    <p className="mt-8 text-sm leading-relaxed">
      Also in the{" "}
      <Link href="/shop" className="font-medium underline decoration-soil/60 underline-offset-2">
        shop
      </Link>
      : the{" "}
      <Link href={product.path} className="font-medium underline decoration-soil/60 underline-offset-2">
        {product.shortName.toLowerCase()}
      </Link>
      , {product.priceLabel}, {product.postage.toLowerCase()}.
    </p>
  );
}
