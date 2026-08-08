import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "@fontsource/dm-serif-display/400.css";
import "@fontsource/dm-serif-display/400-italic.css";
import "@fontsource/fira-sans/300.css";
import "@fontsource/fira-sans/400.css";
import "@fontsource/fira-sans/500.css";
import "@fontsource/fira-sans/600.css";

const container = document.getElementById("root")!;

/**
 * Adopt the prerendered markup instead of replacing it.
 *
 * `createRoot().render()` on a non-empty container throws the server-rendered
 * DOM away and rebuilds it from scratch. The hero image had therefore already
 * painted, only to be destroyed and re-created once the bundle executed, which
 * is what produced the ~1.8s "element render delay" against LCP. Hydrating
 * reuses those nodes, so the first paint is the final paint.
 *
 * `vite dev` serves an empty #root, so fall back to createRoot there.
 */
if (container.firstChild) {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}
