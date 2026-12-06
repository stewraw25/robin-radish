/**
 * Public site URL for canonicals, Open Graph, the sitemap, robots, and JSON-LD.
 * Set SITE_URL in the environment. The default is the intended production host.
 * Do not use VERCEL_URL: preview hostnames change on every deployment.
 */
/** Apex custom domain. No project-path prefix. */
export const BASE_PATH: string = "";
export const DEFAULT_SITE_URL = "https://robinandradish.co.uk";

export const SITE_NAME = "Robin & Radish";

export const BYLINE = "Robin & Radish";

/** First publication date for the evergreen sowing, crop and bird pages. */
export const EVERGREEN_DATE = "2026-11-17";

export function getSiteUrl(): string {
  const configured = process.env.SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");
  return DEFAULT_SITE_URL;
}

/**
 * Path or same-origin URL for a directory page, always with a trailing slash.
 * File URLs such as .pdf, .xml and .png are left unchanged. External URLs
 * are left unchanged. Use this for hrefs, breadcrumbs and other page links
 * so a later content build cannot reintroduce the no-slash form.
 */
export function pagePath(path: string): string {
  const raw = path.trim();
  if (!raw) return "/";
  if (/^(#|mailto:|tel:|javascript:|data:)/i.test(raw)) return raw;

  if (/^https?:\/\//i.test(raw)) {
    let url: URL;
    try {
      url = new URL(raw);
    } catch {
      return raw;
    }
    const origin = getSiteUrl();
    if (url.origin !== origin) return raw;
    const next = pagePath(`${url.pathname}${url.search}${url.hash}`);
    return `${origin}${next}`;
  }

  const match = raw.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);
  const pathname = match?.[1] ?? raw;
  const search = match?.[2] ?? "";
  const hash = match?.[3] ?? "";
  const prefixed = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (prefixed !== "/" && /\.[a-z0-9]+$/i.test(prefixed)) {
    return `${prefixed}${search}${hash}`;
  }
  const slashed = prefixed.endsWith("/") ? prefixed : `${prefixed}/`;
  return `${slashed}${search}${hash}`;
}

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return pagePath(path);
  return `${getSiteUrl()}${pagePath(path === "" ? "/" : path)}`;
}

/** Origin only, so Next can prefix basePath onto relative metadata URLs. */
export function getMetadataBase(): URL {
  const url = new URL(getSiteUrl());
  return new URL(`${url.protocol}//${url.host}`);
}

/**
 * Site path for a file in `public/`. Next does not add basePath to a raw
 * `src` or `href`, so every public image, PDF and similar URL goes through here.
 */
export function publicAsset(file: string): string {
  const name = file.replace(/^\/+/, "");
  if (!BASE_PATH) return `/${name}`;
  if (name.startsWith(`${BASE_PATH.replace(/^\//, "")}/`)) return `/${name}`;
  return `${BASE_PATH}/${name}`;
}

/**
 * Absolute URL for a public file or a generated image route such as opengraph-image.
 * `getSiteUrl()` is the apex origin, so this does not add a project path.
 */
export function absolutePublicUrl(file: string): string {
  const name = file.replace(/^\/+/, "");
  return `${getSiteUrl()}/${name}`;
}

/**
 * Contact address. Empty until the owner sets CONTACT_EMAIL.
 * There is no guessed inbox.
 */
export function getContactEmail(): string | null {
  const configured = process.env.CONTACT_EMAIL?.trim();
  if (!configured) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(configured)) return null;
  return configured;
}
