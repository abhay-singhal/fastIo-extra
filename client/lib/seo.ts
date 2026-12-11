import { useEffect } from "react";
import { getCaseStudy, getService, SITE_URL } from "@/data/content";

const DEFAULT_TITLE = "FastIO | Software, SaaS & AI Product Studio";
const DEFAULT_DESCRIPTION =
  "FastIO designs, builds and runs software for businesses: SaaS platforms, school ERP, payroll, AI integrations, web and cloud. One senior team from first commit to production.";

function setMeta(selector: string, attr: "content" | "href", value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value);
}

function metaFor(pathname: string): { title: string; description: string } {
  const [, section, slug] = pathname.split("/");

  if (section === "services") {
    const s = getService(slug);
    if (s) return { title: `${s.title} | FastIO`, description: s.tagline };
  }
  if (section === "work") {
    const c = getCaseStudy(slug);
    if (c) return { title: `${c.title}: case study | FastIO`, description: c.summary };
  }
  if (section === "contact") {
    return {
      title: "Contact & project estimate | FastIO",
      description:
        "Tell us what you're building. Get an indicative timeline and team size, and a reply from FastIO within one business day.",
    };
  }
  return { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION };
}

/** Keeps the tab title, description, canonical and OG tags in step with the route. */
export function usePageMeta(pathname: string) {
  useEffect(() => {
    const { title, description } = metaFor(pathname);
    const url = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('link[rel="canonical"]', "href", url);
  }, [pathname]);
}
