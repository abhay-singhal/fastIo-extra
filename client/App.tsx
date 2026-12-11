import "./global.css";

import { createRoot } from "react-dom/client";
import { Toaster } from "@/components/ui/sonner";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import Index from "./pages/Index";
import { SiteHeader } from "./components/site/Header";
import { SiteFooter } from "./components/site/Footer";
import { StarField } from "./components/site/StarField";
import { usePageMeta } from "./lib/seo";

// Home ships in the main bundle; every other page loads on demand.
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const WorkDetail = lazy(() => import("./pages/WorkDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

/**
 * Scrolls to top on route change, or to the `#hash` target
 * (with sticky-header offset) when navigating to an anchor.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const header = document.getElementById("site-header");
          const offset = (header?.offsetHeight ?? 0) + 12;
          window.scrollTo({
            top: el.getBoundingClientRect().top + window.scrollY - offset,
            behavior: "smooth",
          });
        }
      }, 80);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  usePageMeta(pathname);
  return null;
}

const App = () => (
  <>
    <Toaster />
    <BrowserRouter>
      <ScrollManager />
      <StarField />
      <SiteHeader />
      <main className="relative z-10">
        <Suspense fallback={<div className="min-h-[70vh]" />}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/work/:slug" element={<WorkDetail />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>
      <SiteFooter />
    </BrowserRouter>
  </>
);

createRoot(document.getElementById("root")!).render(<App />);
