export const SITE_URL = "https://www.pinestpainting.com";
export const SITE_NAME = "Pine St. Painting";

export const DEFAULT_TITLE = "Pine St. Painting — Luxury Residential Painting";
export const DEFAULT_DESCRIPTION =
  "Fully insured residential interior & exterior painting serving Southern Georgian Bay, Simcoe County & Muskoka.";
export const DEFAULT_OG_IMAGE =
  "https://vibe.filesafe.space/1782173157380806648/assets/5c309a2d-da66-4a17-8500-0cdc8fdee76d.png";

/**
 * Resolve a route path to its absolute URL.
 *
 * `new URL("/", SITE_URL)` keeps the trailing slash on the home page and drops
 * it everywhere else, which is exactly the shape public/sitemap.xml uses — so
 * canonical tags and sitemap <loc> values agree without special-casing.
 */
export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();
