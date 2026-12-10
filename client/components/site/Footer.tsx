import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { Logo } from "./Logo";
import { CONTACT_EMAIL, services } from "@/data/content";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const footerServices = services.slice(0, 5);

  return (
    <footer className="relative z-10 mt-24 border-t border-white/10 bg-[#05070B]">
      <div className="container grid gap-12 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            End-to-end software solutions across SaaS, payroll, iGaming, games
            and web. We architect, build, ship and scale.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            data-testid="footer-link-email"
            className="mt-6 inline-flex items-center gap-2 text-sm text-brand transition-colors duration-200 hover:text-foreground"
          >
            <Mail className="h-4 w-4" />
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="md:col-span-4">
          <h3 className="overline-tech">Services</h3>
          <ul className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            {footerServices.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/services/${s.slug}`}
                  data-testid={`footer-link-service-${s.slug}`}
                  className="text-muted-foreground transition-colors duration-200 hover:text-brand"
                >
                  {s.shortTitle}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/#services"
                data-testid="footer-link-all-services"
                className="text-muted-foreground transition-colors duration-200 hover:text-brand"
              >
                All services
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="overline-tech">Company</h3>
          <ul className="mt-4 grid gap-2 text-sm">
            <li>
              <Link to="/#process" data-testid="footer-link-process" className="text-muted-foreground transition-colors duration-200 hover:text-brand">
                How we deliver
              </Link>
            </li>
            <li>
              <Link to="/#work" data-testid="footer-link-work" className="text-muted-foreground transition-colors duration-200 hover:text-brand">
                Selected work
              </Link>
            </li>
            <li>
              <Link to="/#about" data-testid="footer-link-about" className="text-muted-foreground transition-colors duration-200 hover:text-brand">
                About us
              </Link>
            </li>
            <li>
              <Link to="/contact" data-testid="footer-link-contact" className="text-muted-foreground transition-colors duration-200 hover:text-brand">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container flex flex-col items-start justify-between gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {year} FastIO. All rights reserved.</p>
          <p className="font-mono tracking-[0.2em] uppercase">Future Engineered</p>
        </div>
      </div>
    </footer>
  );
}
