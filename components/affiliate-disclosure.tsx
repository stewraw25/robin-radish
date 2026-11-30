import { ShopLink } from "@/components/shop-link";
import {
  AMAZON_DOMAIN,
  affiliateUrl,
  amazonSearchUrl,
  merchants,
  trackingConfigured,
} from "@/lib/affiliates";

export function AffiliateDisclosure() {
  return (
    <div className="mt-6 space-y-4 leading-relaxed">
      <p>
        The Amazon Associates account used on this site was closed on 30 November 2026. Amazon search links may still appear, but this site does not claim commission from Amazon purchases.
      </p>
      <p>
        Some other links go to seed or bird-food shops. If the affiliate ID for that shop is set, and you buy after following the link, the site may earn a commission. You should not pay more because you clicked through. If the ID is not set yet, the link goes straight to the shop and is not tracked.
      </p>
      <p>
        Shop links use <code className="rounded bg-secondary px-1">rel=&quot;sponsored nofollow noopener&quot;</code> and open in a new tab. A short notice appears on pages that contain those links.
      </p>
      <p>
        Links to the printed sowing calendar and wall chart go to our own Etsy listings. They are not affiliate links and do not use sponsored tracking.
      </p>
      <p>
        The site does not publish product reviews, star ratings, awards or testimonials. Prices are shown for Robin & Radish print products sold on Etsy. Other shop links do not carry prices. A link is not a claim that one bag or one seed packet is better than another. Amazon links on this site are searches on {AMAZON_DOMAIN}, not a chosen product, unless a page says otherwise.
      </p>
      <h2 className="pt-4 font-heading text-2xl">Amazon</h2>
      <p>
        <ShopLink href={amazonSearchUrl("vegetable seeds")}>Amazon.co.uk</ShopLink>
        <span className="text-muted-foreground">
          {" "}
          · the UK Associates account was closed on 30 November 2026
        </span>
      </p>
      <p className="text-sm text-muted-foreground">
        Amazon search links may still include an Associates tag in the URL. That does not mean a commission is claimed.
      </p>
      <h2 className="pt-4 font-heading text-2xl">Shops and networks</h2>
      <ul className="space-y-4">
        {merchants.map((merchant) => (
          <li key={merchant.id}>
            <ShopLink href={affiliateUrl(merchant.homepage)}>{merchant.name}</ShopLink>
            <span className="text-muted-foreground">
              {" "}
              · {merchant.network}
              {trackingConfigured(merchant) ? " · tracking ID is set" : " · tracking ID is not set yet"}
            </span>
            <p className="text-sm text-muted-foreground">{merchant.blurb}</p>
          </li>
        ))}
      </ul>
      <p>
        Thompson & Morgan, Crocus and CJ Wildlife are on Awin. Haith&apos;s has used Webgains. Programme terms can change. The owner confirms the programmes before relying on them.
      </p>
    </div>
  );
}
