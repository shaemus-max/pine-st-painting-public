import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { GlobalSEO } from "@/seo/GlobalSEO";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Index from "./pages/Index";
import Services from "./pages/Services";
import Interior from "./pages/services/Interior";
import Exterior from "./pages/services/Exterior";
import FineFinish from "./pages/services/FineFinish";
import Cabinetry from "./pages/services/Cabinetry";
import DecksRestoration from "./pages/services/DecksRestoration";
import Commercial from "./pages/services/Commercial";
import Areas from "./pages/Areas";
import AreaDetail from "./pages/AreaDetail";
import Gallery from "./pages/Gallery";
import Videos from "./pages/Videos";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Insights from "./pages/Insights";
import ArticleDetail from "./pages/ArticleDetail";
import NotFound from "./pages/NotFound";
import { ScrollToTop } from "@/components/ScrollToTop";
import { ScrollRestoration } from "@/components/ScrollRestoration";
import { PromoBanner } from "@/components/PromoBanner";
import SprayStudio from "./pages/SprayStudio";
import DesignStudio from "./pages/DesignStudio";
import PaintFinish from "./pages/PaintFinish";
import PaintTypes from "./pages/PaintTypes";

const queryClient = new QueryClient();

/**
 * Everything below the router, shared by the browser entry and the prerender
 * entry (src/entry-server.tsx).
 *
 * Toaster, Sonner and ScrollToTop stay outside: they contribute nothing to the
 * static HTML and are the only components doing portal/scroll-listener work,
 * so keeping them out of the server render removes that risk for free.
 */
export const AppShell = () => (
  <>
    <ScrollRestoration />
    <GlobalSEO />
    <div className="min-h-screen flex flex-col font-sans">
      <PromoBanner />
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/interior" element={<Interior />} />
          <Route path="/services/exterior" element={<Exterior />} />
          <Route path="/services/fine-finish" element={<FineFinish />} />
          <Route path="/services/cabinetry" element={<Cabinetry />} />
          <Route path="/services/decks" element={<DecksRestoration />} />
          <Route path="/services/commercial" element={<Commercial />} />
          <Route path="/areas" element={<Areas />} />
          <Route path="/areas/:cityId" element={<AreaDetail />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/insights/paint-finish" element={<PaintFinish />} />
          <Route path="/insights/paint-types" element={<PaintTypes />} />
          <Route path="/insights/:articleId" element={<ArticleDetail />} />
          <Route path="/spray-studio" element={<SprayStudio />} />
          <Route path="/design-studio" element={<DesignStudio />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  </>
);

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppShell />
          <ScrollToTop />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
