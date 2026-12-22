import { buttonVariants } from "@/components/ui/button";
import { isLiveEtsyUrl, withEtsyUtm, type PrintProduct } from "@/lib/prints";
import { cn } from "@/lib/utils";

export function EtsyBuyLink({
  product,
  campaign,
  className,
}: {
  product: PrintProduct;
  campaign?: string;
  className?: string;
}) {
  const live = isLiveEtsyUrl(product.etsyUrl);
  const label = `Buy on Etsy · ${product.priceLabel}`;

  if (!live) {
    return (
      <p
        className={cn(
          buttonVariants({ size: "lg", variant: "outline" }),
          "h-auto min-h-11 cursor-default px-5 text-base opacity-70",
          className,
        )}
      >
        Buy on Etsy · {product.priceLabel}
        <span className="sr-only">. The listing link will be added when the shop is published.</span>
      </p>
    );
  }

  return (
    <a
      href={withEtsyUtm(product.etsyUrl, campaign ?? product.id)}
      className={cn(buttonVariants({ size: "lg" }), "h-11 px-5 text-base", className)}
      rel="noopener noreferrer"
      target="_blank"
    >
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
