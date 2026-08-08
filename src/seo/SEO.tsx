import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  absoluteUrl,
} from "./siteConfig";

export interface SEOProps {
  title: string;
  description?: string;
  /** Canonical path override. Defaults to the current location. */
  path?: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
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
}: SEOProps) {
  const { pathname } = useLocation();
  const canonical = absoluteUrl(path ?? pathname);

  return (
    <Helmet prioritizeSeoTags>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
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
      <meta property="og:image" content={image} />
      <meta property="og:locale" content="en_CA" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}
