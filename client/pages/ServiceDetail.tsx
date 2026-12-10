import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Gauge,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { CountUp } from "@/components/site/CountUp";
import { Orbs } from "@/components/site/Orbs";
import { Button } from "@/components/ui/button";
import { getCaseStudy, getService, services } from "@/data/content";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) {
    return (
      <div className="container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <p className="overline-tech">404</p>
        <h1 className="mt-3 font-heading text-3xl font-bold">
          That service doesn&apos;t exist
        </h1>
        <p className="mt-3 text-muted-foreground">
          The practice you&apos;re looking for isn&apos;t on our list.
        </p>
        <Link to="/" data-testid="service-detail-notfound-link-home" className="mt-6">
          <Button variant="outline" className="border-white/15 bg-white/5">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to home
          </Button>
        </Link>
      </div>
    );
  }

  const index = services.findIndex((s) => s.slug === service.slug);
  const Icon = service.icon;
  const related = service.relatedCaseStudy
    ? getCaseStudy(service.relatedCaseStudy)
    : undefined;

  return (
    <div className="relative">
      <Orbs className="-z-10 opacity-70" />
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.04)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.04)_1px,transparent_1px)] bg-[size:40px_40px] opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />

      {/* HERO */}
      <section className="container pb-14 pt-14 md:pt-20">
        <Link
          to="/#services"
          data-testid={`service-detail-back-link-${service.slug}`}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> All services
        </Link>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div>
              <p className="overline-tech">
                Service — {String(index + 1).padStart(2, "0")}
              </p>
              <h1 className="mt-4 font-heading text-4xl font-bold tracking-tighter md:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {service.tagline}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass-strong flex flex-col items-start gap-4 rounded-2xl p-6">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand/20 to-brand2/20 text-brand shadow-[0_0_30px_-5px_rgba(0,240,255,0.4)]">
                <Icon className="h-7 w-7" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Stack we bring
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {service.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-foreground/90"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* METRICS STRIP */}
      <section className="container pb-14">
        <div className="grid gap-4 sm:grid-cols-3">
          {service.metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.06}>
              <div className="glass flex items-center gap-4 rounded-xl p-5 transition-colors duration-200 hover:border-brand/30">
                <Gauge className="h-8 w-8 shrink-0 text-brand/80" />
                <div>
                  <div className="bg-gradient-to-r from-brand to-brand2 bg-clip-text font-heading text-2xl font-bold text-transparent">
                    <CountUp value={m.value} />
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    {m.label}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* OVERVIEW + CAPABILITIES */}
      <section className="container pb-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div>
              <p className="overline-tech">Overview</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {service.overview}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div>
              <p className="overline-tech">What we deliver</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {service.capabilities.map((c, i) => (
                  <li
                    key={c}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-card/70 p-4 text-sm backdrop-blur-xl transition-colors duration-200 hover:border-brand/30"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>
                      <span className="mr-2 font-mono text-xs text-muted-foreground/60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {c}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* RELATED CASE STUDY */}
      {related && (
        <section className="container pb-16">
          <Reveal>
            <Link
              to={`/work/${related.slug}`}
              data-testid={`service-detail-related-case-${related.slug}`}
              className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-card/80 backdrop-blur-xl transition-[border-color,box-shadow] duration-300 hover:border-brand/40 hover:shadow-[0_24px_60px_-20px_rgba(0,240,255,0.25)]"
            >
              <div className="relative grid md:grid-cols-[1fr_1.4fr]">
                <div className="relative h-48 md:h-auto">
                  <img
                    src={related.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0D111A]/80 md:bg-gradient-to-r" />
                </div>
                <div className="p-6 md:p-8">
                  <p className="overline-tech">Proven in production</p>
                  <h3 className="mt-3 font-heading text-2xl font-bold">
                    {related.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {related.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {related.stats.map((s) => (
                      <span
                        key={s.label}
                        className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                      >
                        {s.value} — {s.label}
                      </span>
                    ))}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                    Read the case study
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        </section>
      )}

      {/* CTA */}
      <section className="container pb-20">
        <Reveal>
          <div className="rounded-2xl bg-gradient-to-r from-brand/50 via-brand2/30 to-brand/50 p-[1px] shadow-[0_0_60px_-20px_rgba(0,240,255,0.4)]">
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0D111A]/95 p-8 backdrop-blur-xl md:flex-row md:items-center md:p-10">
              <div>
                <h2 className="font-heading text-2xl font-bold tracking-tight md:text-3xl">
                  Need {service.shortTitle.toLowerCase()} shipped right?
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Tell us the goal — we&apos;ll map the fastest compliant path
                  to production.
                </p>
              </div>
              <Link to="/contact" data-testid="service-cta-start-project">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-brand to-brand2 text-[#07090E] shadow-lg shadow-brand/25 transition-all duration-300 hover:scale-[1.02]"
                >
                  Start a project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
