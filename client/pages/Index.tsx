import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight, Briefcase, Calculator, Cog, Globe2, LineChart, Plus, Rocket, Users, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { Marquee } from "@/components/site/Marquee";
import { TiltCard } from "@/components/site/TiltCard";
import { Orbs } from "@/components/site/Orbs";
import { CountUp } from "@/components/site/CountUp";
import { ShipConsole } from "@/components/site/ShipConsole";
import { ContactSection } from "@/components/site/ContactSection";
import { CaseVisual } from "@/components/site/CaseVisual";
import { caseStudies, services, type Service } from "@/data/content";
import { cn } from "@/lib/utils";

const heroStats = [
  { k: "+50", v: "Products shipped" },
  { k: "24/7", v: "Support & ops" },
  { k: "6 mos", v: "Avg time-to-market" },
  { k: "99.9%", v: "Uptime targets" },
];

const ROTATING = ["SaaS platforms.", "payroll engines.", "iGaming systems.", "AI copilots.", "real products."];

const FILTERS = [
  { key: "all", label: "All" },
  { key: "products", label: "Products" },
  { key: "ai", label: "AI & Data" },
  { key: "infra", label: "Infra & Web" },
] as const;
type FilterKey = (typeof FILTERS)[number]["key"];

const CATEGORY: Record<string, FilterKey> = {
  saas: "products",
  payroll: "products",
  igaming: "products",
  games: "products",
  ai: "ai",
  data: "ai",
  "edtech-ai": "ai",
  web: "infra",
  cloud: "infra",
};

const processSteps = [
  { title: "Discover", desc: "Business goals, constraints, and success metrics. We leave with a scoped plan and a clear definition of done.", icon: LineChart, week: "Week 1–2" },
  { title: "Design", desc: "UX, UI, architecture and delivery plan — clickable prototypes validated before a line of production code.", icon: Cog, week: "Week 2–4" },
  { title: "Build", desc: "Agile development with quality at every step: code review, automated tests and weekly demos.", icon: Rocket, week: "Sprints" },
  { title: "Launch", desc: "CI/CD, reliability, observability and scale — zero-downtime releases and runbooks for your team.", icon: Globe2, week: "Go-live" },
  { title: "Evolve", desc: "Roadmap execution and continuous improvement, backed by 24/7 support and ops.", icon: ArrowRight, week: "Ongoing" },
];

const engagementModels = [
  {
    icon: Briefcase,
    title: "Fixed-scope project",
    best: "Best for a defined product or MVP",
    desc: "We agree scope, milestones and a delivery date after discovery, then design, build and launch it end to end. You see working software in weekly demos.",
    points: ["Clear scope and timeline up front", "Weekly demos and progress reports", "Launch, handover and support"],
  },
  {
    icon: Users,
    title: "Dedicated product team",
    best: "Best for ongoing products and roadmaps",
    desc: "A cross-functional FastIO team (engineers, designer, QA and a delivery lead) that works on your roadmap month after month and owns the outcome with you.",
    points: ["Stable team that learns your domain", "Roadmap planning with your stakeholders", "Scale the team up or down monthly"],
  },
  {
    icon: Wrench,
    title: "Staff augmentation",
    best: "Best when your team needs more hands",
    desc: "Vetted senior engineers join your team, your tools and your stand-ups within days, and work under your technical direction.",
    points: ["Profiles you interview and choose", "Onboarded in under a week", "Flexible monthly engagements"],
  },
];

const industries = [
  { name: "Education", note: "School ERP, LMS, assessments" },
  { name: "Fintech & Payroll", note: "Payroll engines, payments, compliance" },
  { name: "Betting & iGaming", note: "Odds engines, KYC, risk" },
  { name: "SaaS & B2B", note: "Multi-tenant platforms, billing, analytics" },
  { name: "Games", note: "Mobile and WebGL, multiplayer, live ops" },
  { name: "AI-first products", note: "RAG, copilots, agents" },
];

const faqs = [
  {
    q: "What kind of projects do you take on?",
    a: "End-to-end products and platforms: SaaS, payroll and fintech systems, school ERP and EdTech, betting and iGaming, games, AI integrations, data platforms, websites and cloud infrastructure. We also add senior engineers to existing teams through staff augmentation.",
  },
  {
    q: "How long does a project usually take?",
    a: "It depends on scope. Most products reach market in around six months, and focused MVPs, websites or AI integrations are faster. Our project estimator gives you an indicative timeline and team size in a minute.",
  },
  {
    q: "How do you price your work?",
    a: "Fixed-scope projects are quoted after a short discovery phase, so the price is tied to an agreed scope. Dedicated teams and staff augmentation are billed monthly. Tell us your budget range in the estimator and we'll say honestly whether it fits.",
  },
  {
    q: "Can you work alongside our in-house team?",
    a: "Yes. We regularly join existing teams: working in your repositories, your tools and your rituals, or taking ownership of a separate part of the product. With staff augmentation our engineers work under your technical lead.",
  },
  {
    q: "What happens after launch?",
    a: "We stay on. Support and operations run 24/7, with monitoring, incident response and a roadmap for what comes next. Or we hand over with documentation and runbooks if your team takes it from there.",
  },
  {
    q: "Will you sign an NDA before we share details?",
    a: "Yes. Send us a note at the contact form or by email and we'll sign your NDA, or send ours, before the first detailed conversation.",
  },
];

const sectionHead = "mt-3 font-heading text-[1.75rem] font-bold leading-tight tracking-tighter sm:text-3xl md:text-5xl";

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % ROTATING.length), 2400);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative block h-[1.18em] overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.span
          key={ROTATING[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          data-testid="hero-rotating-word"
          className="absolute left-0 top-0 whitespace-nowrap bg-gradient-to-r from-brand via-brand2 to-brand bg-clip-text text-transparent"
        >
          {ROTATING[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function ServiceCard({ s, i }: { s: Service; i: number }) {
  return (
    <TiltCard className="h-full" maxTilt={8}>
      <Link
        to={`/services/${s.slug}`}
        data-testid={`service-card-${s.slug}`}
        className="group relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-card/70 p-6 backdrop-blur-xl transition-[border-color,box-shadow] duration-300 hover:border-brand/40 hover:shadow-[0_24px_60px_-20px_rgba(0,240,255,0.3)]"
      >
        <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="flex items-start justify-between">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand/15 to-brand2/15 text-brand transition-transform duration-300 [transform:translateZ(28px)] group-hover:scale-110">
            <s.icon className="h-5 w-5" />
          </div>
          <span className="font-mono text-xs text-muted-foreground/50">{String(i + 1).padStart(2, "0")}</span>
        </div>
        <h3 className="mt-5 font-heading text-xl font-semibold [transform:translateZ(24px)]">{s.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{s.tagline}</p>
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-1.5 transition-[opacity,transform] duration-300 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
            {s.tech.slice(0, 3).map((t) => (
              <span key={t} className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                {t}
              </span>
            ))}
          </div>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
            Explore service
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </TiltCard>
  );
}

function ServicesExplorer() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const list = services.filter((s) => filter === "all" || CATEGORY[s.slug] === filter);

  return (
    <>
      <div className="mt-8 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" role="tablist" aria-label="Filter services">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            role="tab"
            aria-selected={filter === f.key}
            onClick={() => setFilter(f.key)}
            data-testid={`services-filter-${f.key}`}
            className={cn(
              "relative shrink-0 rounded-full border px-4 py-2 text-sm transition-colors duration-200",
              filter === f.key ? "border-brand/50 text-[#07090E]" : "border-white/10 text-muted-foreground hover:text-foreground",
            )}
          >
            {filter === f.key && (
              <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-brand to-brand2" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
            )}
            <span className="relative">{f.label}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="mt-6 grid auto-rows-fr gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((s) => (
            <motion.div
              key={s.slug}
              layout
              initial={{ opacity: 0, scale: 0.92, rotateX: -12 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <ServiceCard s={s} i={services.indexOf(s)} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <div ref={ref} className="relative">
      <div aria-hidden className="absolute bottom-6 left-[19px] top-6 w-px bg-white/10" />
      <motion.div aria-hidden style={{ scaleY: progress }} className="absolute bottom-6 left-[19px] top-6 w-px origin-top bg-gradient-to-b from-brand to-brand2" />
      <ol className="grid gap-5">
        {processSteps.map((step, i) => (
          <Reveal key={step.title} delay={0.04}>
            <li data-testid={`process-step-${step.title.toLowerCase()}`} className="flex gap-3 sm:gap-5">
              <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand/40 bg-[#07090E] font-mono text-sm font-semibold text-brand shadow-[0_0_20px_-4px_rgba(0,240,255,0.5)]">
                {i + 1}
              </span>
              <div className="glass min-w-0 flex-1 rounded-2xl p-4 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-brand/30 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 font-heading text-lg font-semibold sm:text-xl">
                    <step.icon className="h-4 w-4 text-brand/80" />
                    {step.title}
                  </h3>
                  <span className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{step.week}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

export default function Index() {
  return (
    <div>
      {/* ============ HERO — kinetic headline + ship console ============ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.05)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.05)_1px,transparent_1px)] bg-[size:48px_48px] opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]" />
        <Orbs className="-z-10" />

        <div className="container pb-14 pt-12 md:pb-20 md:pt-20">
          <Reveal className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-background/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-glow-pulse" />
            Product studio · Shipping now
          </Reveal>
          <Reveal>
            <h1 className="mt-6 max-w-5xl font-heading text-[2.5rem] font-bold leading-[1.02] tracking-tighter sm:text-6xl lg:text-[5.25rem]">
              We forge ideas into
              <RotatingWord />
            </h1>
          </Reveal>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal delay={0.05}>
              <div>
                <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                  FastIO partners with companies to design, build and scale complete solutions — SaaS platforms, payroll
                  systems, betting &amp; iGaming, games and high-performance web. One senior team, from first commit to
                  production.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link to="/contact" data-testid="hero-cta-start-project">
                    <Button size="lg" className="w-full bg-gradient-to-r from-brand via-brand2 to-brand bg-[length:160%_160%] text-[#07090E] shadow-xl shadow-brand/25 transition-[transform,box-shadow] duration-300 hover:scale-[1.02] hover:shadow-brand/40 sm:w-auto">
                      Estimate your project
                      <Calculator className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <a href="#work" data-testid="hero-cta-see-work">
                    <Button size="lg" variant="outline" className="w-full border-white/15 bg-white/5 backdrop-blur transition-colors duration-200 hover:bg-white/10 sm:w-auto">
                      See what we shipped
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <ShipConsole />
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4">
              {heroStats.map((s) => (
                <div key={s.v} className="bg-[#07090E]/85 p-4 backdrop-blur sm:p-6">
                  <dt className="sr-only">{s.v}</dt>
                  <dd className="font-heading text-3xl font-bold text-brand md:text-4xl" data-testid="hero-stat-value">
                    <CountUp value={s.k} />
                  </dd>
                  <dd className="mt-1 text-xs text-muted-foreground">{s.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ============ TECH MARQUEE ============ */}
      <section aria-label="Technologies we work with" className="border-y border-white/5 bg-[#05070B]/60 py-6">
        <Marquee items={["LLMs", "RAG", "Vector DBs", "OpenAI", "Azure AI", "Vertex AI", "LangChain", "LlamaIndex", "Airflow", "Kafka", "Spark", "DataBase", "Snowflake", "Kubernetes", "MLOps", "ETL Pipelines"]} className="container" />
      </section>

      {/* ============ SERVICES — filterable, uniform cards ============ */}
      <section id="services" className="relative scroll-mt-24 py-16 md:scroll-mt-28 md:py-24">
        <div className="container relative">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="overline-tech">01 — Solutions</p>
              <h2 className={sectionHead}>Solutions we deliver</h2>
            </div>
            <p className="max-w-sm leading-relaxed text-muted-foreground">From strategy to launch to scale — filter by what you&apos;re building, open a practice to see how we execute it.</p>
          </div>
          <ServicesExplorer />
        </div>
      </section>

      {/* ============ AI & DATA ============ */}
      <section id="ai" className="relative scroll-mt-24 overflow-hidden border-y border-white/5 bg-[#05070B]/60 py-16 md:scroll-mt-28 md:py-24">
        <div className="container relative grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <div>
              <p className="overline-tech">02 — AI &amp; Data</p>
              <h2 className={sectionHead}>AI-first solutions</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">We bring AI to your products responsibly: from discovery to model ops to secure integrations.</p>
              <ul className="mt-6 grid gap-3 text-sm">
                {["RAG search over your docs, data lakes and APIs", "Copilots and chatbots with guardrails and analytics", "ETL/ELT with Airflow/Kafka, dbt transformations", "MLOps: model serving, monitoring and drift alerts"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/services/ai" data-testid="ai-section-cta-ai-service" className="mt-8 inline-block">
                <Button variant="outline" className="border-brand/40 bg-brand/5 text-brand transition-colors duration-200 hover:bg-brand/10">
                  Explore AI Integrations
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative [perspective:1200px]">
              <div aria-hidden className="absolute inset-0 translate-x-5 translate-y-5 rounded-2xl border border-white/5 bg-brand2/10" />
              <div aria-hidden className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl border border-white/10 bg-card/40" />
              <div className="glass-strong relative overflow-hidden rounded-2xl p-6 shadow-[0_40px_80px_-40px_rgba(99,102,241,0.5)] transition-transform duration-500 sm:p-8 lg:[transform:rotateY(-8deg)_rotateX(4deg)] lg:hover:[transform:rotateY(0deg)_rotateX(0deg)]">
                <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
                  {[{ k: "Model", v: "GPT-4o | Llama-3" }, { k: "Vector DB", v: "Pinecone | pgvector" }, { k: "Pipelines", v: "Airflow • Kafka • dbt" }, { k: "Serving", v: "Kubernetes • Ray" }].map((c) => (
                    <div key={c.k} className="rounded-lg border border-white/10 bg-background/60 p-3 backdrop-blur transition-colors duration-200 hover:border-brand/30 sm:p-4">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:text-xs">{c.k}</div>
                      <div className="mt-1 font-heading text-sm font-semibold">{c.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ PROCESS — sticky timeline ============ */}
      <section id="process" className="relative scroll-mt-24 py-16 md:scroll-mt-28 md:py-24">
        <div className="container grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <div className="md:sticky md:top-28 md:self-start">
            <p className="overline-tech">03 — Process</p>
            <h2 className={sectionHead}>How we deliver</h2>
            <p className="mt-3 max-w-sm leading-relaxed text-muted-foreground">A proven, low-risk path from idea to shipped product — five phases, one accountable team.</p>
            <Link to="/contact" data-testid="process-cta-estimate" className="mt-8 inline-block">
              <Button variant="outline" className="border-white/15 bg-white/5 transition-colors duration-200 hover:bg-white/10">
                Get your timeline
                <Calculator className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <ProcessTimeline />
        </div>
      </section>

      {/* ============ ENGAGEMENT MODELS ============ */}
      <section id="engage" className="relative scroll-mt-24 border-t border-white/5 py-16 md:scroll-mt-28 md:py-24">
        <div className="container relative">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="overline-tech">04 — Ways to work</p>
              <h2 className={sectionHead}>Pick how we work together</h2>
            </div>
            <p className="max-w-sm leading-relaxed text-muted-foreground">Three engagement models, one standard of engineering. Start with one and switch as your needs change.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {engagementModels.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.06} className="h-full">
                <div data-testid={`engagement-${i}`} className="glass flex h-full flex-col rounded-2xl p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-brand/30">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand/15 to-brand2/15 text-brand">
                    <m.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-semibold">{m.title}</h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.15em] text-brand/80">{m.best}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.desc}</p>
                  <ul className="mt-5 grid gap-2 text-sm">
                    {m.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WORK — equal cards, swipe rail on mobile ============ */}
      <section id="work" className="relative scroll-mt-24 border-y border-white/5 bg-[#05070B]/60 py-16 md:scroll-mt-28 md:py-24">
        <div className="container relative">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="overline-tech">05 — Selected work</p>
              <h2 className={sectionHead}>Outcomes over outputs</h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground lg:hidden">Swipe →</p>
          </div>
          <div className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0" data-testid="work-rail">
            {caseStudies.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06} className="w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-auto">
                <TiltCard className="h-full" maxTilt={6}>
                  <Link
                    to={`/work/${p.slug}`}
                    data-testid={`work-card-${p.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-card/80 backdrop-blur-xl transition-[border-color,box-shadow] duration-300 hover:border-brand/40 hover:shadow-[0_24px_60px_-20px_rgba(99,102,241,0.4)]"
                  >
                    <div className="relative h-44 overflow-hidden sm:h-48">
                      <CaseVisual study={p} width={640} imgClassName="transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D111A] via-[#0D111A]/30 to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-[#07090E]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-brand backdrop-blur">{p.industry}</span>
                      <ArrowUpRight className="absolute right-4 top-4 h-5 w-5 text-foreground/70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3 className="font-heading text-lg font-semibold sm:text-xl">{p.title}</h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                      <dl className="mt-auto grid grid-cols-3 gap-2 pt-5">
                        {p.stats.map((s) => (
                          <div key={s.label} className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
                            <dd className="font-heading text-sm font-bold text-brand sm:text-base">
                              <CountUp value={s.value} />
                            </dd>
                            <dt className="mt-0.5 text-[10px] leading-tight text-muted-foreground">{s.label}</dt>
                          </div>
                        ))}
                      </dl>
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
              <p className="overline-tech">06 — About</p>
              <h2 className={sectionHead}>Your product team, on demand</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">We are engineers, designers and product leaders who have shipped at scale. We integrate with your team or deliver independently, always owning the outcome.</p>
              <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
                {["Full-stack engineering", "Product & UX design", "DevOps & SRE", "Compliance & security"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              {heroStats.map((s) => (
                <div key={s.v} className="glass-strong rounded-2xl p-5 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-brand/30 sm:p-6">
                  <div className="bg-gradient-to-r from-brand to-brand2 bg-clip-text font-heading text-3xl font-bold text-transparent">
                    <CountUp value={s.k} />
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">{s.v}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <div className="container relative mt-14">
          <Reveal>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Industries we build for</h3>
            <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
              {industries.map((ind) => (
                <li key={ind.name} className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors duration-200 hover:border-brand/30">
                  <p className="font-heading text-sm font-semibold">{ind.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{ind.note}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" className="relative scroll-mt-24 border-t border-white/5 bg-[#05070B]/60 py-16 md:scroll-mt-28 md:py-24">
        <div className="container grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <div className="md:sticky md:top-28 md:self-start">
            <p className="overline-tech">07 — FAQ</p>
            <h2 className={sectionHead}>Questions we hear often</h2>
            <p className="mt-3 max-w-sm leading-relaxed text-muted-foreground">Something else on your mind? Ask us directly and we&apos;ll reply within a business day.</p>
          </div>
          <div className="grid gap-3">
            {faqs.map((f) => (
              <details key={f.q} className="group glass rounded-2xl p-5 transition-colors duration-200 open:border-brand/30 sm:p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold sm:text-lg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="h-5 w-5 shrink-0 text-brand transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CONTACT ============ */}
      <section id="contact" className="relative scroll-mt-24 border-t border-white/5 py-16 md:scroll-mt-28 md:py-24">
        <Orbs className="opacity-60" />
        <div className="container relative">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="overline-tech">08 — Contact</p>
              <h2 className={sectionHead}>Tell us about your project</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">We typically reply within a business day.</p>
            </div>
            <Link to="/contact" data-testid="home-contact-estimator-link">
              <Button variant="outline" className="border-brand/40 bg-brand/5 text-brand transition-colors duration-200 hover:bg-brand/10">
                <Calculator className="mr-2 h-4 w-4" />
                Try the project estimator
              </Button>
            </Link>
          </div>
          <ContactSection />
        </div>
      </section>
    </div>
  );
}
