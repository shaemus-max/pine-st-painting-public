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

const template = fs.readFileSync(templatePath, "utf8");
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

function emit(route, outFile) {
  const { html, head } = render(route);

  if (!head.includes("<title")) {
    console.warn(`  !  ${route} produced no <title> — missing an <SEO> tag?`);
  }

  const page = template
    .replace(STRIP_DEFAULTS, "")
    .replace("<!--app-head-->", head)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

  const outPath = path.join(distDir, outFile);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, page);
  return page.length;
}

let bytes = 0;
for (const route of routes) {
  const outFile =
    route === "/" ? "index.html" : path.join(route.slice(1), "index.html");
  bytes += emit(route, outFile);
  console.log(`  ${route.padEnd(46)} -> dist/${outFile}`);
}

// A dedicated 404 shell. Cloudflare Pages serves the nearest 404.html for
// unmatched requests, giving a real 404 status instead of a soft 200.
bytes += emit("/__not-found__", "404.html");
console.log(`  ${"(404 shell)".padEnd(46)} -> dist/404.html`);

console.log(
  `\n${routes.length + 1} files written, ${(bytes / 1024 / 1024).toFixed(1)} MB total.`,
);
