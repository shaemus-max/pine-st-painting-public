import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  absoluteUrl,
} from "./siteConfig";

/**
 * Serialize a JSON-LD payload for embedding in a <script> block.
 *
 * Escaping "<" means a stray "</script>" inside any string value can never
 * terminate the block early, which is the standard XSS/breakage guard for
 * inline JSON-LD. The escape is transparent to JSON parsers.
 */
const ldJson = (value: unknown) =>
  JSON.stringify(value).replace(/</g, "\\u003c");

export interface SEOProps {
  title: string;
  description?: string;
  /** Canonical path override. Defaults to the current location. */
  path?: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
  /** One or more JSON-LD nodes, baked into the prerendered HTML at build time. */
  jsonLd?: object | object[];
}

/**
 * Sets the per-route document head: title, description, canonical, robots,
 * Open Graph and Twitter card tags.
 *
 * During the prerender pass these are extracted server-side by
 * react-helmet-async and written into each route's static HTML, so crawlers
 * and social scrapers that never execute JavaScript still see them.
 */
export function SEO({
  title,
  description = DEFAULT_DESCRIPTION,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  noindex = false,
  jsonLd,
}: SEOProps) {
  const { pathname } = useLocation();
  const canonical = absoluteUrl(path ?? pathname);
  // Images are served from our own domain as root-relative paths, but og:image
  // and twitter:image must be absolute for scrapers to resolve them.
  const imageUrl = absoluteUrl(image);
  const ldBlocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet prioritizeSeoTags>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* Each page passes its hero image as `image`, and that hero is the LCP
          element on essentially every route. Preloading it lets the fetch start
          from the HTML rather than waiting on the React bundle to render the
          <img>. Same-origin relative path so it matches the img src exactly. */}
      {image.startsWith("/") && (
        <link rel="preload" as="image" href={image} fetchPriority="high" />
      )}
      <meta
        name="robots"
        content={
          noindex
            ? "noindex,nofollow"
            : "index,follow,max-image-preview:large,max-snippet:-1"
        }
      />

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:locale" content="en_CA" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {ldBlocks.map((block, i) => (
        <script key={i} type="application/ld+json">
          {ldJson(block)}
        </script>
      ))}
    </Helmet>
  );
}
