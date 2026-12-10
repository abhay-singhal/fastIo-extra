import { Link } from "react-router-dom";
import {
  ArrowRight,
  Cloud,
  Cog,
  Cpu,
  Database,
  Gamepad2,
  Globe2,
  Layers,
  LineChart,
  Rocket,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { Marquee } from "@/components/site/Marquee";
import { HeroGraphics } from "@/components/site/HeroGraphics";
import { HeroThree } from "@/components/site/HeroThree";
import { CircuitBG } from "@/components/site/Circuit";
import { TechGrid } from "@/components/site/TechGrid";
import { TiltCard } from "@/components/site/TiltCard";
import { Orbs } from "@/components/site/Orbs";
import { ContactSection } from "@/components/site/ContactSection";
import { caseStudies, services } from "@/data/content";

const heroStats = [
  { k: "+50", v: "Products shipped" },
  { k: "24/7", v: "Support & ops" },
  { k: "6 mos", v: "Avg time-to-market" },
  { k: "99.9%", v: "Uptime targets" },
];

const processSteps = [
  {
    title: "Discover",
    desc: "Business goals, constraints, and success metrics.",
    icon: LineChart,
  },
  {
    title: "Design",
    desc: "UX, UI, architecture and delivery plan.",
    icon: Cog,
  },
  {
    title: "Build",
    desc: "Agile development with quality at every step.",
    icon: Rocket,
  },
  {
    title: "Launch",
    desc: "CI/CD, reliability, observability and scale.",
    icon: Globe2,
  },
  {
    title: "Evolve",
    desc: "Roadmap execution and continuous improvement.",
    icon: ArrowRight,
  },
];

export default function Index() {
  return (
    <div>
      {/* ============ HERO — layered 3D ============ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.05)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
        <Orbs className="-z-10" />
        <HeroGraphics />
        <CircuitBG />
        <TechGrid />
        <HeroThree />

        <div className="container pt-20 pb-24 md:pt-32 md:pb-36">
          <div className="max-w-3xl">
            <Reveal className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-background/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
              <span className="inline-flex h-2 w-2 rounded-full bg-brand animate-glow-pulse" />
              End-to-end product delivery
            </Reveal>
            <Reveal>
              <h1 className="mt-6 font-heading text-4xl font-bold leading-tight tracking-tighter sm:text-5xl md:text-6xl">
                We forge ideas into{" "}
                <span className="bg-gradient-to-r from-brand via-brand2 to-brand bg-[length:200%_200%] animate-gradient-x bg-clip-text text-transparent">
                  world-class software.
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                FastIO partners with companies to design, build and scale
                complete solutions — SaaS platforms, payroll systems, betting
                &amp; iGaming, games and high-performance web.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/contact" data-testid="hero-cta-start-project">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-brand via-brand2 to-brand bg-[length:160%_160%] text-[#07090E] shadow-xl shadow-brand/25 transition-all duration-500 hover:scale-[1.02] hover:shadow-brand/40"
                  >
                    Start a project
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <a href="#work" data-testid="hero-cta-see-work">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/15 bg-white/5 backdrop-blur transition-colors duration-200 hover:bg-white/10"
                  >
                    See our work
                  </Button>
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <dl className="mt-14 grid grid-cols-2 gap-6 sm:max-w-xl sm:grid-cols-4">
                {heroStats.map((s) => (
                  <div key={s.v}>
                    <dt className="sr-only">{s.v}</dt>
                    <dd className="font-heading text-2xl font-bold text-brand">
                      {s.k}
                    </dd>
                    <dd className="mt-1 text-xs text-muted-foreground">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ TECH MARQUEE ============ */}
      <section aria-label="Technologies we work with" className="border-y border-white/5 bg-[#05070B]/60 py-6">
        <Marquee
          items={[
            "LLMs",
            "RAG",
            "Vector DBs",
            "OpenAI",
            "Azure AI",
            "Vertex AI",
            "LangChain",
            "LlamaIndex",
            "Airflow",
            "Kafka",
            "Spark",
            "dbt",
            "Snowflake",
            "Kubernetes",
            "MLOps",
            "ETL Pipelines",
          ]}
          className="container"
        />
      </section>

      {/* ============ SERVICES — clickable tilt cards ============ */}
      <section id="services" className="relative scroll-mt-24 py-16 md:scroll-mt-28 md:py-24">
        <Orbs className="opacity-50" />
        <div className="container relative">
          <div className="max-w-2xl">
            <p className="overline-tech">01 — Solutions</p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tighter md:text-4xl">
              Solutions we deliver
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              From strategy to launch to scale — one partner for the whole
              journey. Pick a practice to see how we execute it.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.05}>
                <TiltCard className="h-full">
                  <Link
                    to={`/services/${s.slug}`}
                    data-testid={`service-card-${s.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-white/10 bg-card/70 p-6 backdrop-blur-xl transition-[border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-[0_24px_60px_-20px_rgba(0,240,255,0.25)]"
                  >
                    <div className="flex items-start justify-between">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand/15 to-brand2/15 text-brand [transform:translateZ(28px)]">
                        <s.icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs text-muted-foreground/50">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-xl font-semibold [transform:translateZ(24px)]">
                      {s.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground [transform:translateZ(16px)]">
                      {s.tagline}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                      Explore service
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ AI & DATA — layered glass ============ */}
      <section
        id="ai"
        className="relative scroll-mt-24 overflow-hidden border-y border-white/5 bg-[#05070B]/60 py-16 md:scroll-mt-28 md:py-24"
      >
        <div className="container relative grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <div>
              <p className="overline-tech">02 — AI &amp; Data</p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tighter md:text-4xl">
                AI-first solutions
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                We bring AI to your products responsibly: from discovery to
                model ops to secure integrations.
              </p>
              <ul className="mt-6 grid gap-3 text-sm">
                {[
                  "RAG search over your docs, data lakes and APIs",
                  "Copilots and chatbots with guardrails and analytics",
                  "ETL/ELT with Airflow/Kafka, dbt transformations",
                  "MLOps: model serving, monitoring and drift alerts",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link to="/services/ai" data-testid="ai-section-cta-ai-service">
                  <Button
                    variant="outline"
                    className="border-brand/40 bg-brand/5 text-brand transition-colors duration-200 hover:bg-brand/10"
                  >
                    Explore AI Integrations
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass-strong relative overflow-hidden rounded-2xl p-8 shadow-[0_40px_80px_-40px_rgba(99,102,241,0.4)]">
              <div className="absolute -top-16 -left-16 h-48 w-48 rounded-full bg-gradient-to-br from-brand/30 to-brand2/30 blur-3xl" />
              <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-gradient-to-br from-brand2/30 to-brand/30 blur-3xl" />
              <div className="relative grid grid-cols-2 gap-4">
                {[
                  { k: "Model", v: "GPT-4o | Llama-3" },
                  { k: "Vector DB", v: "Pinecone | pgvector" },
                  { k: "Pipelines", v: "Airflow • Kafka • dbt" },
                  { k: "Serving", v: "Kubernetes • Ray" },
                ].map((c) => (
                  <div
                    key={c.k}
                    className="rounded-lg border border-white/10 bg-background/60 p-4 backdrop-blur transition-colors duration-200 hover:border-brand/30"
                  >
                    <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      {c.k}
                    </div>
                    <div className="mt-1 font-heading text-sm font-semibold">
                      {c.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section id="process" className="relative scroll-mt-24 py-16 md:scroll-mt-28 md:py-24">
        <Orbs className="opacity-40" />
        <div className="container relative">
          <div className="max-w-2xl">
            <p className="overline-tech">03 — Process</p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tighter md:text-4xl">
              How we deliver
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              A proven, low-risk path from idea to shipped product.
            </p>
          </div>
          <ol className="mt-10 grid gap-6 md:grid-cols-5">
            {processSteps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.06}>
                <li className="group h-full rounded-xl border border-white/10 bg-card/70 p-5 backdrop-blur-xl transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_50px_-20px_rgba(0,240,255,0.2)]">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-brand/20 to-brand2/20 font-mono text-xs font-semibold text-brand">
                      {i + 1}
                    </span>
                    <step.icon className="h-4 w-4 text-brand/70" />
                    <span className="font-heading font-semibold text-foreground">
                      {step.title}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {step.desc}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ WORK — clickable case studies ============ */}
      <section
        id="work"
        className="relative scroll-mt-24 border-y border-white/5 bg-[#05070B]/60 py-16 md:scroll-mt-28 md:py-24"
      >
        <div className="container relative">
          <div className="max-w-2xl">
            <p className="overline-tech">04 — Selected work</p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tighter md:text-4xl">
              Outcomes over outputs
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              A few examples of what we ship. Open a case study for the full
              breakdown.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {caseStudies.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <TiltCard className="h-full" maxTilt={7}>
                  <Link
                    to={`/work/${p.slug}`}
                    data-testid={`work-card-${p.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-card/80 backdrop-blur-xl transition-[border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-[0_24px_60px_-20px_rgba(99,102,241,0.35)]"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={p.image}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D111A] via-transparent to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-[#07090E]/70 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-brand backdrop-blur">
                        {p.client}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-heading text-lg font-semibold [transform:translateZ(20px)]">
                        {p.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {p.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {p.stats.slice(0, 2).map((s) => (
                          <span
                            key={s.label}
                            className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[11px] text-muted-foreground"
                          >
                            {s.value} {s.label.toLowerCase()}
                          </span>
                        ))}
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                        Read case study
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ABOUT ============ */}
      <section id="about" className="relative scroll-mt-24 py-16 md:scroll-mt-28 md:py-24">
        <div className="container relative grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <div>
              <p className="overline-tech">05 — About</p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tighter md:text-4xl">
                Your product team, on demand
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                We are engineers, designers and product leaders who have
                shipped at scale. We integrate with your team or deliver
                independently, always owning the outcome.
              </p>
              <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
                {[
                  "Full-stack engineering",
                  "Product & UX design",
                  "DevOps & SRE",
                  "Compliance & security",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass-strong rounded-2xl p-8 shadow-[0_40px_80px_-40px_rgba(0,240,255,0.3)] transition-shadow duration-300">
              <div className="grid grid-cols-2 gap-6 text-center">
                {heroStats.map((s) => (
                  <div
                    key={s.v}
                    className="rounded-xl border border-white/10 bg-background/60 p-6 transition-colors duration-200 hover:border-brand/30"
                  >
                    <div className="bg-gradient-to-r from-brand to-brand2 bg-clip-text font-heading text-2xl font-bold text-transparent">
                      {s.k}
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {s.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ CONTACT ============ */}
      <section id="contact" className="relative scroll-mt-24 py-16 md:scroll-mt-28 md:py-24">
        <Orbs className="opacity-60" />
        <div className="container relative">
          <div className="max-w-2xl">
            <p className="overline-tech">06 — Contact</p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tighter md:text-4xl">
              Tell us about your project
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              We typically reply within a business day.
            </p>
          </div>
          <ContactSection />
        </div>
      </section>
    </div>
  );
}
