import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppShell } from "./App";
import { serviceAreas } from "@/data/serviceAreas";
import { articles } from "@/data/articles";

/**
 * The dynamic-route keys, exported so scripts/prerender.mjs can verify that
 * public/sitemap.xml still covers every city and article before using it as
 * the route manifest.
 */
export const routeData = {
  areaIds: Object.keys(serviceAreas),
  articleIds: articles.map((a) => a.id),
};

/**
 * Render one route to static HTML for the prerender pass.
 *
 * Returns the markup for #root plus the head tags react-helmet-async collected
 * while rendering, which scripts/prerender.mjs splices into the built template.
 */
export function render(url: string): { html: string; head: string } {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const queryClient = new QueryClient();

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <StaticRouter location={url}>
            <AppShell />
          </StaticRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>,
  );

  const { helmet } = helmetContext;

  // `prioritizeSeoTags` on the <Helmet> element moves the SEO-critical tags
  // (description, canonical, og:*) into a separate `priority` bucket. Omitting
  // it silently drops them from the output, so it must be emitted first.
  const head = [
    helmet?.priority?.toString(),
    helmet?.title.toString(),
    helmet?.meta.toString(),
    helmet?.link.toString(),
  ]
    .filter(Boolean)
    .join("\n    ");

  return { html, head };
}
