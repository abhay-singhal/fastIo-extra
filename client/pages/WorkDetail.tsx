import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { CountUp } from "@/components/site/CountUp";
import { Orbs } from "@/components/site/Orbs";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getCaseStudy } from "@/data/content";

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
            <p className="overline-tech">Case study — {study.client}</p>
            <h1 className="mt-4 max-w-3xl font-heading text-4xl font-bold tracking-tighter md:text-5xl">
              {study.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {study.summary}
            </p>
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
            <img
              src={study.image}
              alt=""
              className="h-64 w-full object-cover md:h-96"
              loading="lazy"
            />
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
              <p className="overline-tech">The challenge</p>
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

      {/* QUOTE BANNER */}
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
