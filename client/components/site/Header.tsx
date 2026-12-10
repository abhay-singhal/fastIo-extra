import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ArrowRight, Menu } from "lucide-react";
import { Logo } from "./Logo";

const nav = [
  { label: "Services", href: "#services" },
  { label: "AI & Data", href: "#ai" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToHash = (href: string) => {
    const el = document.getElementById(href.slice(1));
    if (!el) return;
    const header = document.getElementById("site-header");
    const offset = (header?.offsetHeight ?? 0) + 12;
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - offset,
      behavior: "smooth",
    });
  };

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    setOpen(false);
    if (location.pathname !== "/") {
      // Not on the homepage — jump back with the hash; ScrollManager scrolls.
      navigate(`/${href}`);
      return;
    }
    scrollToHash(href);
  };

  return (
    <header
      id="site-header"
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#07090E]/70 backdrop-blur-2xl supports-[backdrop-filter]:bg-[#07090E]/60"
    >
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link to="/" aria-label="FastIO home" className="shrink-0" data-testid="header-logo-link">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              data-testid={`nav-link-${item.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
              className="text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/contact" className="hidden sm:block" data-testid="nav-cta-start-project">
            <Button className="bg-gradient-to-r from-brand to-brand2 text-[#07090E] shadow-lg shadow-brand/20 transition-shadow duration-300 hover:shadow-brand/40">
              Start a project
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>

          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="md:hidden border-white/10 bg-white/5"
                aria-label="Open navigation menu"
                data-testid="nav-mobile-menu-button"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[280px] border-white/10 bg-[#0D111A]/95 backdrop-blur-2xl"
            >
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <div className="mt-6 flex flex-col gap-1">
                {nav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.href)}
                    data-testid={`mobile-nav-link-${item.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                    className="rounded-lg px-3 py-3 text-base text-muted-foreground transition-colors duration-200 hover:bg-white/5 hover:text-foreground"
                  >
                    {item.label}
                  </a>
                ))}
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  data-testid="mobile-nav-cta-start-project"
                  className="mt-4"
                >
                  <Button className="w-full bg-gradient-to-r from-brand to-brand2 text-[#07090E]">
                    Start a project
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
