import { absoluteUrl, getSiteUrl, SITE_NAME } from "@/lib/site";

export function jsonLdScript(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleJsonLd({
  title,
  description,
  path,
  datePublished,
  dateModified,
  inLanguage = "en-GB",
}: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  inLanguage?: "en-GB" | "en-IE";
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished,
    dateModified: dateModified || datePublished,
    inLanguage,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: absoluteUrl("/"),
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: absoluteUrl("/"),
    },
    mainEntityOfPage: absoluteUrl(path),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: absoluteUrl("/"),
    description:
      "A UK garden guide about growing food at home and feeding garden birds.",
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: absoluteUrl("/"),
    description:
      "Grow-your-own food and garden bird feeding for UK gardens, with a weekly jobs note, a sowing planner, and plain guides.",
    inLanguage: "en-GB",
  };
}

export function productJsonLd({
  name,
  description,
  path,
  imageFiles,
  priceGbp,
  sku,
  offerUrl,
  digital = false,
}: {
  name: string;
  description: string;
  path: string;
  imageFiles: string[];
  priceGbp: string;
  sku: string;
  offerUrl?: string;
  /** Instant PDF downloads are not posted, so they omit UK shipping details. */
  digital?: boolean;
}) {
  const site = getSiteUrl();
  const pageUrl = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    sku,
    image: imageFiles.map((file) => `${site}/${file.replace(/^\/+/, "")}`),
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    offers: {
      "@type": "Offer",
      url: offerUrl || pageUrl,
      priceCurrency: "GBP",
      price: priceGbp,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      ...(digital
        ? {}
        : {
            shippingDetails: {
              "@type": "OfferShippingDetails",
              shippingRate: {
                "@type": "MonetaryAmount",
                value: "0",
                currency: "GBP",
              },
              shippingDestination: {
                "@type": "DefinedRegion",
                addressCountry: "GB",
              },
              deliveryTime: {
                "@type": "ShippingDeliveryTime",
                handlingTime: {
                  "@type": "QuantitativeValue",
                  minValue: 1,
                  maxValue: 3,
                  unitCode: "DAY",
                },
                transitTime: {
                  "@type": "QuantitativeValue",
                  minValue: 2,
                  maxValue: 4,
                  unitCode: "DAY",
                },
              },
            },
          }),
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "GB",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 14,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
      },
      seller: {
        "@type": "Organization",
        name: SITE_NAME,
        url: absoluteUrl("/"),
      },
    },
  };
}

