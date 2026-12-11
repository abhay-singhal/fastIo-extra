import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { CountUp } from "@/components/site/CountUp";
import { Orbs } from "@/components/site/Orbs";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { caseStudies, getCaseStudy, getService } from "@/data/content";
import { CaseVisual } from "@/components/site/CaseVisual";

export default function WorkDetail() {
  const { slug } = useParams();
  const study = getCaseStudy(slug);

  if (!study) {
    return (
      <div className="container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <p className="overline-tech">404</p>
        <h1 className="mt-3 font-heading text-3xl font-bold">
          Case study not found
        </h1>
        <p className="mt-3 text-muted-foreground">
          The project you&apos;re looking for isn&apos;t published here.
        </p>
        <Link to="/" data-testid="work-detail-notfound-link-home" className="mt-6">
          <Button variant="outline" className="border-white/15 bg-white/5">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to home
          </Button>
        </Link>
      </div>
    );
  }

  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];

  return (
    <div className="relative">
      <Orbs className="-z-10 opacity-70" />

      {/* HERO */}
      <section className="container pb-12 pt-14 md:pt-20">
        <Link
          to="/#work"
          data-testid={`work-detail-back-link-${study.slug}`}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> All work
        </Link>

        <Reveal>
          <div className="mt-8">
            <p className="overline-tech">Case study · {study.industry}</p>
            <h1 className="mt-4 max-w-3xl font-heading text-4xl font-bold tracking-tighter md:text-5xl">
              {study.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {study.summary}
            </p>
            <dl className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
              {study.engagement.map((e) => (
                <div key={e.label} className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{e.label}</dt>
                  <dd className="mt-1 text-sm font-medium">{e.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>

      {/* IMPACT METRICS */}
      <section className="container pb-12">
        <div className="grid gap-4 sm:grid-cols-3">
          {study.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="glass rounded-xl p-6 text-center transition-colors duration-200 hover:border-brand/30">
                <div className="bg-gradient-to-r from-brand to-brand2 bg-clip-text font-heading text-3xl font-bold text-transparent">
                  <CountUp value={s.value} />
                </div>
                <div className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {s.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* HERO IMAGE */}
      <section className="container pb-14">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-white/10">
            <div className="h-64 md:h-96">
              <CaseVisual study={study} eager />
            </div>
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(7,9,14,0.1) 0%, rgba(7,9,14,0.7) 60%, rgba(7,9,14,0.98) 100%)",
              }}
            />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 md:bottom-6 md:left-6">
              {study.techStack.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-white/10 bg-[#07090E]/70 px-2.5 py-1 font-mono text-xs text-foreground/90 backdrop-blur"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* CHALLENGE + APPROACH/OUTCOME TABS */}
      <section className="container pb-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <div>
              <p className="overline-tech">About the project</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {study.overview}
              </p>
              <p className="overline-tech mt-10">The challenge</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {study.challenge}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <Tabs defaultValue="approach" className="w-full">
              <TabsList className="bg-white/5 border border-white/10">
                <TabsTrigger
                  value="approach"
                  data-testid="work-tab-approach"
                  className="data-[state=active]:bg-brand/15 data-[state=active]:text-brand"
                >
                  Approach
                </TabsTrigger>
                <TabsTrigger
                  value="outcome"
                  data-testid="work-tab-outcome"
                  className="data-[state=active]:bg-brand/15 data-[state=active]:text-brand"
                >
                  Outcome
                </TabsTrigger>
              </TabsList>
              <TabsContent value="approach" data-testid="work-tab-content-approach" className="mt-5">
                <ol className="grid gap-4">
                  {study.approach.map((a, i) => (
                    <li
                      key={a.title}
                      className="rounded-xl border border-white/10 bg-card/70 p-5 backdrop-blur-xl transition-colors duration-200 hover:border-brand/30"
                    >
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-brand/20 to-brand2/20 font-mono text-xs font-semibold text-brand">
                          {i + 1}
                        </span>
                        <h3 className="font-heading font-semibold">{a.title}</h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {a.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </TabsContent>
              <TabsContent value="outcome" data-testid="work-tab-content-outcome" className="mt-5">
                <ul className="grid gap-3">
                  {study.outcome.map((o) => (
                    <li
                      key={o}
                      className="flex items-start gap-3 rounded-xl border border-white/10 bg-card/70 p-4 text-sm backdrop-blur-xl transition-colors duration-200 hover:border-brand/30"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      {o}
                    </li>
                  ))}
                </ul>
              </TabsContent>
            </Tabs>
          </Reveal>
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section className="container pb-14">
        <Reveal>
          <p className="overline-tech">Before and after</p>
        </Reveal>
        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
          <div className="hidden grid-cols-[0.7fr_1fr_1fr] gap-px bg-white/10 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground md:grid">
            <div className="bg-[#0B0F18] px-5 py-3">Area</div>
            <div className="bg-[#0B0F18] px-5 py-3">Before</div>
            <div className="bg-[#0B0F18] px-5 py-3 text-brand">After</div>
          </div>
          {study.beforeAfter.map((row) => (
            <div key={row.area} className="grid gap-px border-t border-white/10 bg-white/10 first:border-t-0 md:grid-cols-[0.7fr_1fr_1fr]">
              <div className="bg-card/80 px-5 py-4 font-heading font-semibold">{row.area}</div>
              <div className="bg-card/80 px-5 py-4 text-sm text-muted-foreground">
                <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.2em] md:hidden">Before</span>
                {row.before}
              </div>
              <div className="bg-card/80 px-5 py-4 text-sm">
                <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.2em] text-brand md:hidden">After</span>
                {row.after}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section className="container pb-14">
        <Reveal>
          <p className="overline-tech">How it came together</p>
        </Reveal>
        <ol className="relative mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {study.timeline.map((t, i) => (
            <Reveal key={t.phase} delay={i * 0.05} className="h-full">
              <li className="glass flex h-full flex-col rounded-2xl p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-brand/40 font-mono text-xs font-semibold text-brand">
                    {i + 1}
                  </span>
                  <span className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {t.duration}
                  </span>
                </div>
                <h3 className="mt-4 font-heading font-semibold">{t.phase}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.detail}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* UNDER THE HOOD */}
      <section className="container pb-14">
        <Reveal>
          <p className="overline-tech">Under the hood</p>
        </Reveal>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {study.architecture.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.04} className="h-full md:[&:last-child:nth-child(odd)]:col-span-2">
              <div className="h-full rounded-2xl border border-white/10 bg-card/70 p-5 backdrop-blur-xl transition-colors duration-200 hover:border-brand/30">
                <h3 className="font-heading font-semibold">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHAT WE DELIVERED */}
      <section className="container pb-14">
        <Reveal>
          <p className="overline-tech">What we delivered</p>
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {study.delivered.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.05}>
              <div className="glass h-full rounded-2xl p-5 transition-colors duration-200 hover:border-brand/30">
                <h3 className="font-heading font-semibold">{group.title}</h3>
                <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted-foreground">Services used:</span>
          {study.services.map((slug) => {
            const svc = getService(slug);
            return svc ? (
              <Link
                key={slug}
                to={`/services/${slug}`}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 transition-colors duration-200 hover:border-brand/40 hover:text-brand"
              >
                {svc.title}
              </Link>
            ) : null;
          })}
        </div>
      </section>

      {/* QUOTE BANNER */}
      {study.quote && (
      <section className="container pb-14">
        <Reveal>
          <div className="glass-strong relative overflow-hidden rounded-2xl p-8 md:p-10">
            <Quote className="absolute right-8 top-8 h-16 w-16 text-brand/10" />
            <blockquote className="max-w-3xl">
              <p className="font-heading text-xl font-medium leading-relaxed md:text-2xl">
                &ldquo;{study.quote.text}&rdquo;
              </p>
              <footer className="mt-5 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {study.quote.author}
                </span>{" "}
                — {study.quote.role}
              </footer>
            </blockquote>
          </div>
        </Reveal>
      </section>
      )}

      {/* NEXT STUDY */}
      <section className="container pb-14">
        <Link
          to={`/work/${next.slug}`}
          data-testid="work-next-case-study"
          className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-card/60 p-6 backdrop-blur-xl transition-colors duration-200 hover:border-brand/40"
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Next case study · {next.industry}</p>
            <p className="mt-1 font-heading text-lg font-semibold md:text-xl">{next.title}</p>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-brand transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </section>

      {/* CTA */}
      <section className="container pb-20">
        <Reveal>
          <div className="rounded-2xl bg-gradient-to-r from-brand2/50 via-brand/30 to-brand2/50 p-[1px] shadow-[0_0_60px_-20px_rgba(99,102,241,0.4)]">
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0D111A]/95 p-8 backdrop-blur-xl md:flex-row md:items-center md:p-10">
              <div>
                <h2 className="font-heading text-2xl font-bold tracking-tight md:text-3xl">
                  Building something similar?
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  We&apos;ll bring the same rigor to your roadmap.
                </p>
              </div>
              <Link to="/contact" data-testid="work-cta-start-project">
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
