import { Helmet } from "react-helmet-async";
import { localBusinessSchema } from "./schema";

const ldJson = (value: unknown) =>
  JSON.stringify(value).replace(/</g, "\\u003c");

/**
 * Site-wide LocalBusiness (PaintingContractor) entity.
 *
 * Rendered once inside AppShell so it lands on all 42 prerendered routes plus
 * the 404 shell. Everything else references it by @id rather than repeating it.
 */
export function GlobalSEO() {
  return (
    <Helmet>
      <script type="application/ld+json">
        {ldJson(localBusinessSchema())}
      </script>
    </Helmet>
  );
}
