/**
 * Render every route in public/sitemap.xml to static HTML.
 *
 * Runs after `vite build` (client) and `vite build --ssr` (server bundle).
 * For each URL it renders the app with StaticRouter, collects the head tags
 * react-helmet-async produced, and writes dist/<path>/index.html.
 *
 * The sitemap doubles as the route manifest, so a route missing from it is
 * never prerendered. The guard below fails the build when the sitemap and the
 * data files disagree, which is what keeps that coupling safe.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const distDir = path.join(root, "dist");
const templatePath = path.join(distDir, "index.html");

if (!fs.existsSync(templatePath)) {
  console.error("dist/index.html not found — run `vite build` first.");
  process.exit(1);
}

let template = fs.readFileSync(templatePath, "utf8");

// ---------------------------------------------------------------------------
// Inline the stylesheet
// ---------------------------------------------------------------------------
// Vite emits a single ~17 KB stylesheet and links it from <head>, which makes it
// render-blocking: on a throttled mobile connection nothing paints until that
// extra request completes, and it competes for bandwidth with the JS bundle and
// the fonts. The whole file is small enough to inline, which removes a round
// trip from the critical path entirely.
//
// The trade-off is that the CSS is no longer separately cacheable across pages.
// That is the right call here because HTML is served must-revalidate while the
// stylesheet is content-hashed and immutable, so first paint matters more than
// the repeat-visit saving.
const cssLink = template.match(
  /\s*<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/,
);
if (cssLink) {
  const cssPath = path.join(distDir, cssLink[1]);
  const css = fs.readFileSync(cssPath, "utf8");
  template = template.replace(cssLink[0], `\n    <style>${css}</style>`);
  console.log(
    `  inlined ${cssLink[1]} (${(css.length / 1024).toFixed(1)} KB) — no longer render-blocking\n`,
  );
} else {
  console.warn("  !  no stylesheet link found to inline\n");
}
const { render, routeData } = await import(
  path.join(root, "dist-ssr", "entry-server.js")
);

// ---------------------------------------------------------------------------
// Route manifest
// ---------------------------------------------------------------------------

const sitemap = fs.readFileSync(
  path.join(root, "public", "sitemap.xml"),
  "utf8",
);
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
  new URL(m[1]).pathname,
);

if (routes.length === 0) {
  console.error("No <loc> entries found in public/sitemap.xml.");
  process.exit(1);
}

// Guard: the sitemap is hand-maintained, so verify it still covers every
// dynamic route before trusting it as the manifest.
const missing = [
  ...routeData.areaIds.map((id) => `/areas/${id}`),
  ...routeData.articleIds.map((id) => `/insights/${id}`),
].filter((r) => !routes.includes(r));

if (missing.length) {
  console.error(
    `\npublic/sitemap.xml is out of date — missing ${missing.length} route(s):`,
  );
  missing.forEach((m) => console.error(`  ${m}`));
  console.error("\nAdd them to the sitemap and rebuild.\n");
  process.exit(1);
}

// ---------------------------------------------------------------------------
// Emit
// ---------------------------------------------------------------------------

const STRIP_DEFAULTS =
  /[ \t]*<!--seo-default-start-->[\s\S]*?<!--seo-default-end-->\n?/;

/** Render one route and splice it into the built client template. */
function renderPage(route) {
  const { html, head } = render(route);

  if (!head.includes("<title")) {
    console.warn(`  !  ${route} produced no <title> — missing an <SEO> tag?`);
  }

  return template
    .replace(STRIP_DEFAULTS, "")
    .replace("<!--app-head-->", head)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
}

function writePage(outFile, page) {
  const outPath = path.join(distDir, outFile);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, page);
  return page.length;
}

let bytes = 0;
let files = 0;

for (const route of routes) {
  const page = renderPage(route);

  if (route === "/") {
    bytes += writePage("index.html", page);
    files += 1;
    console.log(`  ${route.padEnd(42)} -> dist/index.html`);
    continue;
  }

  const slug = route.slice(1);

  // Two copies of the same render, because Cloudflare Pages resolves an asset
  // path by trying, in order: an exact file match, then `<path>.html`, then a
  // `<path>/index.html` directory index — and the directory index case is
  // served via a 308 redirect to the trailing-slash URL.
  //
  // Sitemap <loc> values and our canonical tags both use the non-trailing-slash
  // form, so writing `<path>.html` lets Pages answer those URLs with a direct
  // 200 and no redirect hop. The directory copy stays so the trailing-slash
  // variant is prerendered too rather than falling through to the SPA shell.
  // Both carry the same canonical, so the pair consolidates cleanly.
  bytes += writePage(`${slug}.html`, page);
  bytes += writePage(path.join(slug, "index.html"), page);
  files += 2;
  console.log(`  ${route.padEnd(42)} -> dist/${slug}.html  +  dist/${slug}/index.html`);
}

// A dedicated 404 shell. Cloudflare Pages serves the nearest 404.html for
// unmatched requests, giving a real 404 status instead of a soft 200.
bytes += writePage("404.html", renderPage("/__not-found__"));
files += 1;
console.log(`  ${"(404 shell)".padEnd(42)} -> dist/404.html`);

console.log(
  `\n${files} files written for ${routes.length} routes, ${(bytes / 1024 / 1024).toFixed(1)} MB total.`,
);
