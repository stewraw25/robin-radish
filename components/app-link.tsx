"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { pagePath } from "@/lib/site";

type LinkProps = ComponentProps<typeof NextLink>;

function normalizeHref(href: LinkProps["href"]): LinkProps["href"] {
  if (typeof href === "string") return pagePath(href);
  if (href && typeof href === "object" && typeof href.pathname === "string") {
    return { ...href, pathname: pagePath(href.pathname) };
  }
  return href;
}

/** Drop-in Link that writes directory pages with a trailing slash. */
export default function Link({ href, ...props }: LinkProps) {
  return <NextLink href={normalizeHref(href)} {...props} />;
}
