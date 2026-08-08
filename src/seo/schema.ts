import { serviceAreas } from "@/data/serviceAreas";
import type { Article } from "@/data/articles";
import type { FAQCategory } from "@/components/CategorizedFAQ";
import { reactNodeToText } from "./reactNodeToText";
import {
  DEFAULT_OG_IMAGE,
  EMAIL,
  PHONE_E164,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "./siteConfig";

/**
 * Stable @id for the business entity. Every other node references this rather
 * than repeating the payload, so consumers resolve one business across all 42
 * pages instead of 42 lookalike businesses.
 */
export const BUSINESS_ID = `${SITE_URL}/#business`;

/** The 11 served cities, as schema.org City nodes. */
const areaServed = Object.values(serviceAreas).map((area) => ({
  "@type": "City",
  name: area.name,
  containedInPlace: {
    "@type": "AdministrativeArea",
    name: `${area.region}, Ontario, Canada`,
  },
}));

const SERVICE_CATALOG: [string, string][] = [
  ["Interior Painting", "/services/interior"],
  ["Exterior Painting", "/services/exterior"],
  ["Fine Finish & Trim Painting", "/services/fine-finish"],
  ["Cabinet Refinishing", "/services/cabinetry"],
  ["Deck Staining & Wood Restoration", "/services/decks"],
  ["Commercial & Specialty Painting", "/services/commercial"],
];

/**
 * Site-wide business entity.
 *
 * PaintingContractor is a schema.org subtype of HomeAndConstructionBusiness ->
 * LocalBusiness, so it inherits full LocalBusiness semantics while being more
 * specific about the trade.
 *
 * This is a service-area business: no storefront, so `streetAddress` is
 * deliberately omitted. addressRegion/addressCountry are still supplied for
 * geographic grounding, and `areaServed` carries the 11 cities. Asserting a
 * street address here would contradict the Google Business Profile.
 */
export const localBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "PaintingContractor",
  "@id": BUSINESS_ID,
  name: SITE_NAME,
  url: SITE_URL,
  telephone: PHONE_E164,
  email: EMAIL,
  image: absoluteUrl(DEFAULT_OG_IMAGE),
  logo: absoluteUrl(DEFAULT_OG_IMAGE),
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    addressRegion: "ON",
    addressCountry: "CA",
  },
  areaServed,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Painting Services",
    itemListElement: SERVICE_CATALOG.map(([name, path]) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name,
        url: absoluteUrl(path),
      },
    })),
  },
});

/** Per-service node for the six /services/* pages. */
export const serviceSchema = ({
  name,
  description,
  path,
  image,
}: {
  name: string;
  description: string;
  path: string;
  image?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${absoluteUrl(path)}#service`,
  serviceType: name,
  name,
  description,
  url: absoluteUrl(path),
  provider: { "@id": BUSINESS_ID },
  areaServed,
  ...(image ? { image: absoluteUrl(image) } : {}),
});

/** FAQPage from the plain-string FAQs on service-area pages. */
export const faqSchema = (
  faqs: { question: string; answer: string }[],
  path: string,
) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${absoluteUrl(path)}#faq`,
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
});

/**
 * FAQPage from CategorizedFAQ data, whose answers are ReactNode and may contain
 * JSX. Answers are flattened to the exact visible text.
 */
export const categorizedFaqSchema = (
  categories: FAQCategory[],
  path: string,
) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${absoluteUrl(path)}#faq`,
  mainEntity: categories.flatMap((cat) =>
    cat.questions.map((q) => ({
      "@type": "Question",
      name: q.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: reactNodeToText(q.a),
      },
    })),
  ),
});

/**
 * BlogPosting for the 13 insight articles.
 *
 * `datePublished` / `dateModified` are emitted only when present in the data.
 * They are recommended rather than required by Google, and inventing them would
 * be a false claim about the content — so the fields stay absent until real
 * dates are supplied in src/data/articles.ts.
 *
 * `author` is the organisation rather than a named person, which is accurate
 * for org-authored content and avoids inventing a byline identity.
 */
export const articleSchema = (article: Article) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": `${absoluteUrl(`/insights/${article.id}`)}#article`,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": absoluteUrl(`/insights/${article.id}`),
  },
  headline: article.title,
  description: article.excerpt,
  image: absoluteUrl(article.image),
  articleSection: article.category,
  wordCount: article.content
    .flatMap((s) => s.paragraphs)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length,
  author: { "@type": "Organization", "@id": BUSINESS_ID, name: SITE_NAME },
  publisher: { "@id": BUSINESS_ID },
  ...(article.datePublished ? { datePublished: article.datePublished } : {}),
  ...(article.dateModified ? { dateModified: article.dateModified } : {}),
});
