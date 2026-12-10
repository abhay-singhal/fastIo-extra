import type { LucideIcon } from "lucide-react";
import {
  Layers,
  Wallet,
  Gamepad2,
  Rocket,
  Cpu,
  Database,
  Globe2,
  Cloud,
  LineChart,
} from "lucide-react";

export interface ServiceMetric {
  label: string;
  value: string;
}

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  icon: LucideIcon;
  overview: string;
  capabilities: string[];
  metrics: ServiceMetric[];
  tech: string[];
  relatedCaseStudy?: string;
}

export const services: Service[] = [
  {
    slug: "saas",
    title: "SaaS Platforms",
    shortTitle: "SaaS",
    tagline:
      "Multi-tenant, secure, subscription-ready architectures engineered for hyper-scale.",
    icon: Layers,
    overview:
      "We design and build SaaS products end to end — from multi-tenant data architecture and subscription billing to RBAC, enterprise SSO and self-service analytics. Every platform ships with observability, audit trails and a scaling path from first customer to global load.",
    capabilities: [
      "Multi-tenant database architecture",
      "Stripe & Razorpay billing engines",
      "RBAC & enterprise SSO (SAML/OAuth)",
      "Self-service portals & product analytics",
      "Feature flags & phased rollouts",
      "SOC2-ready audit logging",
    ],
    metrics: [
      { label: "p95 latency", value: "<80ms" },
      { label: "Multi-region uptime", value: "99.99%" },
      { label: "Products shipped", value: "20+" },
    ],
    tech: ["React", "Node.js", "PostgreSQL", "Redis", "Stripe", "Kubernetes"],
    relatedCaseStudy: "saas-analytics-platform",
  },
  {
    slug: "payroll",
    title: "Payroll Systems",
    shortTitle: "Payroll",
    tagline:
      "Compliant, auditable, multi-country payroll calculation and disbursement rails.",
    icon: Wallet,
    overview:
      "Payroll leaves zero margin for error, so we build engines that are deterministic, auditable and compliant by construction — statutory tax logic, bank integrations, payrun workflows and employee self-service, with every calculation traceable down to the line item.",
    capabilities: [
      "Tax engine & statutory compliance",
      "Direct bank API integrations",
      "Automated payrun workflows",
      "Employee self-service (ESS) mobile UI",
      "Payslip generation & e-filing exports",
      "Full audit trails & retro calculations",
    ],
    metrics: [
      { label: "Jurisdictions live", value: "4+" },
      { label: "Payroll accuracy", value: "100%" },
      { label: "Payrun time", value: "-70%" },
    ],
    tech: ["Node.js", "PostgreSQL", "Temporal.io", "React", "AWS KMS", "Terraform"],
    relatedCaseStudy: "fintech-payroll-suite",
  },
  {
    slug: "igaming",
    title: "Betting & iGaming",
    shortTitle: "iGaming",
    tagline:
      "Real-time odds, automated risk limits, KYC compliance and fraud protection.",
    icon: Gamepad2,
    overview:
      "High-throughput betting and gaming platforms demand microsecond decisions. We build odds engines, risk and liability controls, KYC pipelines and payment rails that hold up under peak event traffic — with compliance and responsible-gaming built into the core.",
    capabilities: [
      "Microsecond odds processing engine",
      "Automated identity & KYC verification",
      "Real-time anti-collusion & fraud tracing",
      "Multi-currency & crypto payment gateways",
      "Player account management (PAM)",
      "Regulatory reporting & geo-fencing",
    ],
    metrics: [
      { label: "Peak bets / second", value: "50,000" },
      { label: "KYC turnaround", value: "18s" },
      { label: "Platform uptime", value: "99.995%" },
    ],
    tech: ["Rust", "Redis Cluster", "WebSockets", "React Native", "Three.js", "Kafka"],
    relatedCaseStudy: "igaming-engine",
  },
  {
    slug: "games",
    title: "Games & Interactive",
    shortTitle: "Games",
    tagline:
      "Engaging mobile and WebGL multiplayer games powered by resilient matchmaking.",
    icon: Rocket,
    overview:
      "From concept to live ops: we build cross-platform games with real-time multiplayer, in-game economies and telemetry-driven live operations. Unity or Three.js on the front, battle-tested matchmaking and liveness on the back.",
    capabilities: [
      "Real-time WebSocket matchmaking",
      "In-game economy & virtual assets",
      "Telemetry & LiveOps dashboards",
      "Cross-platform Unity & Three.js engines",
      "Season passes & progression systems",
      "Anti-cheat & server-authoritative logic",
    ],
    metrics: [
      { label: "Daily player sessions", value: "1.2M+" },
      { label: "Match latency", value: "<50ms" },
      { label: "Platforms", value: "iOS/Android/Web" },
    ],
    tech: ["Unity", "Three.js", "WebSockets", "Go", "Redis", "Grafana"],
  },
  {
    slug: "ai",
    title: "AI Integrations",
    shortTitle: "AI",
    tagline:
      "Enterprise RAG pipelines, autonomous agents, fine-tuned LLMs and guardrailed search.",
    icon: Cpu,
    overview:
      "We bring AI to production responsibly: retrieval pipelines over your own data, agentic copilots with tool calling and guardrails, and evaluation harnesses that measure quality before your users ever see a hallucination.",
    capabilities: [
      "Custom RAG over hybrid data lakes",
      "Agentic copilots with tool calling",
      "Embedding ingestion & pgvector / Pinecone indexing",
      "Hallucination guardrails & token optimization",
      "Evaluation harnesses & golden datasets",
      "Fine-tuning & distillation pipelines",
    ],
    metrics: [
      { label: "Query resolution automation", value: "65%" },
      { label: "Answer grounding", value: "Cited" },
      { label: "Models supported", value: "GPT / Llama / Gemini" },
    ],
    tech: ["OpenAI", "LangChain", "LlamaIndex", "pgvector", "Pinecone", "Vertex AI"],
  },
  {
    slug: "data",
    title: "Data & MLOps",
    shortTitle: "Data",
    tagline:
      "Automated ETL/ELT pipelines, feature stores, model serving clusters and drift alerts.",
    icon: Database,
    overview:
      "Data platforms that survive scale: orchestrated ingestion, dbt-modelled warehouses, feature stores and model serving with drift monitoring — so the models your business relies on stay accurate after launch, not just on demo day.",
    capabilities: [
      "Apache Airflow & Kafka stream processing",
      "dbt transformations & warehousing (Snowflake)",
      "Kubernetes / Ray model serving",
      "Continuous feature validation & drift monitoring",
      "Column-level lineage & data quality gates",
      "Cost-aware storage tiering",
    ],
    metrics: [
      { label: "Daily ingestion", value: "TB-scale" },
      { label: "Pipeline latency", value: "<1 min" },
      { label: "Alert drift coverage", value: "100%" },
    ],
    tech: ["Airflow", "Kafka", "dbt", "Snowflake", "Ray", "Kubernetes"],
    relatedCaseStudy: "saas-analytics-platform",
  },
  {
    slug: "web",
    title: "Web Experiences",
    shortTitle: "Web",
    tagline:
      "High-converting, award-caliber digital flagships with sub-second load times.",
    icon: Globe2,
    overview:
      "Your website is your hardest-working salesperson. We design and engineer marketing sites, product configurators and headless CMS platforms that load in under a second, rank well, and feel alive — without sacrificing Core Web Vitals for spectacle.",
    capabilities: [
      "Headless CMS architecture",
      "Interactive 3D WebGL / R3F experiences",
      "Core Web Vitals 95+ optimization",
      "Full internationalization & SEO infrastructure",
      "A/B testing & conversion instrumentation",
      "Accessibility to WCAG 2.2 AA",
    ],
    metrics: [
      { label: "Lighthouse performance", value: "100/100" },
      { label: "Typical LCP", value: "<1.2s" },
      { label: "Conversion uplift", value: "+35%" },
    ],
    tech: ["React", "Vite", "Three.js", "Tailwind", "Sanity", "Vercel"],
  },
  {
    slug: "cloud",
    title: "Cloud & DevOps",
    shortTitle: "Cloud",
    tagline:
      "Immutable infrastructure-as-code, autoscaling Kubernetes and 24/7 observability.",
    icon: Cloud,
    overview:
      "We turn cloud operations into a product: immutable IaC, zero-downtime pipelines, autoscaling clusters and observability that pages a human before a customer notices. Security hardening and cost governance come standard.",
    capabilities: [
      "Terraform & AWS/GCP/Azure orchestration",
      "Zero-downtime blue/green CI/CD pipelines",
      "Prometheus, Grafana & OpenTelemetry observability",
      "SOC2 / ISO 27001 cloud hardening",
      "Autoscaling & spot-optimization strategies",
      "Disaster recovery & chaos drills",
    ],
    metrics: [
      { label: "Commit to prod", value: "~6 min" },
      { label: "Change failure rate", value: "<2%" },
      { label: "On-call coverage", value: "24/7" },
    ],
    tech: ["Terraform", "Kubernetes", "AWS", "Grafana", "OpenTelemetry", "GitHub Actions"],
  },
  {
    slug: "edtech-ai",
    title: "EdTech & AI Training",
    shortTitle: "EdTech",
    tagline:
      "Adaptive learning platforms, automated grading models and corporate AI bootcamps.",
    icon: LineChart,
    overview:
      "Learning products that adapt to the learner: adaptive curriculum engines, automated code and essay evaluation, sandboxed practice environments — plus corporate training programs that take engineering teams from AI-curious to AI-productive.",
    capabilities: [
      "Adaptive curriculum engines",
      "Automated code & essay evaluation",
      "Interactive sandbox environments",
      "Enterprise team upskilling portals",
      "Progress analytics & mastery tracking",
      "LMS integrations (SCORM/xAPI)",
    ],
    metrics: [
      { label: "Learner engagement", value: "+40%" },
      { label: "Grading turnaround", value: "Instant" },
      { label: "Teams trained", value: "30+" },
    ],
    tech: ["React", "Python", "FastAPI", "OpenAI", "Docker", "PostgreSQL"],
  },
];

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  summary: string;
  image: string;
  stats: ServiceMetric[];
  techStack: string[];
  challenge: string;
  approach: { title: string; detail: string }[];
  outcome: string[];
  quote: { text: string; author: string; role: string };
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "fintech-payroll-suite",
    title: "Fintech Payroll Suite",
    client: "Veloce Global Payroll",
    summary:
      "From zero to a compliant payroll engine operating seamlessly across 4 countries in under 6 months.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=srgb&fm=jpg&q=85",
    stats: [
      { label: "Time to market", value: "5.5 mos" },
      { label: "Jurisdictions", value: "4 countries" },
      { label: "Compliance rate", value: "100%" },
    ],
    techStack: ["React 18", "Node.js", "PostgreSQL", "Temporal.io", "AWS KMS", "Terraform"],
    challenge:
      "Veloce was expanding into four countries with four different tax codes, filing calendars and banking rails — held together by spreadsheets. Every month-end was a fire drill, and one rounding error in the wrong jurisdiction meant regulatory exposure. They needed a payroll engine their auditors could trust and their team could operate without a data team on staff.",
    approach: [
      {
        title: "Deterministic tax core",
        detail:
          "We modelled each jurisdiction's statutory rules as versioned, testable modules — every calculation reproducible from an immutable input snapshot, so retro adjustments never rewrite history.",
      },
      {
        title: "Orchestrated payruns",
        detail:
          "Temporal.io workflows coordinate each payrun: validations, approvals, bank file generation and disbursement — with automatic retries and human-in-the-loop checkpoints at every irreversible step.",
      },
      {
        title: "Auditable by default",
        detail:
          "Every state change is written to an append-only ledger with encryption via AWS KMS. Auditors get read-only replay of any payslip ever generated, down to the tax line.",
      },
    ],
    outcome: [
      "First cross-border payroll run live in 5.5 months",
      "100% statutory compliance across all 4 jurisdictions since launch",
      "Month-end close reduced from 9 days to under 2",
      "Zero payroll errors in 18+ consecutive pay cycles",
    ],
    quote: {
      text: "FastIO delivered the most regulated part of our business as a product our team actually enjoys operating. Our auditors asked who built it.",
      author: "Chief Operating Officer",
      role: "Veloce Global Payroll",
    },
  },
  {
    slug: "saas-analytics-platform",
    title: "SaaS Analytics Platform",
    client: "MetricFlow AI",
    summary:
      "Real-time streaming telemetry, visual query builders and automated billing for 50,000+ daily active accounts.",
    image:
      "https://images.unsplash.com/photo-1758073519996-6d3c63b4922c?crop=entropy&cs=srgb&fm=jpg&q=85",
    stats: [
      { label: "Daily users", value: "50,000+" },
      { label: "Query latency", value: "42ms" },
      { label: "Data processed", value: "12 TB/day" },
    ],
    techStack: ["ClickHouse", "Apache Kafka", "Next.js", "Go", "Kubernetes", "Stripe"],
    challenge:
      "MetricFlow's product had outgrown its Postgres-backed dashboards: interactive queries were timing out, ingestion lagged by hours, and billing for usage-based pricing was manually reconciled in spreadsheets. Growth was throttled by infrastructure the team had already outgrown.",
    approach: [
      {
        title: "Streaming backbone",
        detail:
          "We moved ingestion to Kafka with exactly-once semantics into ClickHouse — dashboards now reflect events in under two seconds, even at 12 TB/day.",
      },
      {
        title: "Interactive at any scale",
        detail:
          "A visual query builder compiles user gestures into pre-validated ClickHouse SQL with result caching — 42ms p95 query latency on datasets billions of rows wide.",
      },
      {
        title: "Billing as a first-class citizen",
        detail:
          "Usage metering streams through the same pipeline into Stripe — every invoice reconciles against the exact events that generated it, with zero manual spreadsheet work.",
      },
    ],
    outcome: [
      "p95 dashboard query latency down from 8s+ to 42ms",
      "Usage-based billing fully automated across 50,000+ accounts",
      "Ingestion lag eliminated — sub-2s event-to-dashboard",
      "Infrastructure cost per customer reduced 38%",
    ],
    quote: {
      text: "They rebuilt our data plane in flight without a single day of downtime. Our customers noticed the speed before they noticed the migration.",
      author: "VP Engineering",
      role: "MetricFlow AI",
    },
  },
  {
    slug: "igaming-engine",
    title: "High-Throughput iGaming Engine",
    client: "ApexPlay Global",
    summary:
      "Modular sports betting and live casino engine with real-time risk control, automated KYC and anti-fraud heuristics.",
    image:
      "https://images.unsplash.com/photo-1667984390538-3dea7a3fe33d?crop=entropy&cs=srgb&fm=jpg&q=85",
    stats: [
      { label: "Peak bets/sec", value: "50,000" },
      { label: "KYC turnaround", value: "18s" },
      { label: "Uptime", value: "99.995%" },
    ],
    techStack: ["Rust", "Redis Cluster", "WebSockets", "React Native", "Three.js", "Kafka"],
    challenge:
      "ApexPlay's legacy platform buckled during major sporting events: bet placement slowed to seconds exactly when volume peaked, risk exposure was monitored in batches minutes stale, and manual KYC reviews created a signup bottleneck measured in days, not seconds.",
    approach: [
      {
        title: "Rust odds core",
        detail:
          "Bet placement and odds recalculation moved to a Rust service with lock-free data structures — 50,000 bets per second sustained with microsecond odds propagation.",
      },
      {
        title: "Real-time risk surface",
        detail:
          "Liability and exposure dashboards stream over WebSockets with per-market limits enforced in-flight — traders see and cap risk in milliseconds, not batch cycles.",
      },
      {
        title: "KYC without the queue",
        detail:
          "An automated verification pipeline — document OCR, liveness checks and sanctions screening — returns decisions in a median 18 seconds, with only edge cases routed to humans.",
      },
    ],
    outcome: [
      "50,000 bets/second sustained through the biggest event of the year",
      "99.995% platform uptime across 12 months",
      "Player signups up 3x after KYC dropped to seconds",
      "Fraud losses down 62% with real-time anti-collusion tracing",
    ],
    quote: {
      text: "The platform didn't flinch on our biggest event weekend. That's the first time in years our traders watched the game instead of the graphs.",
      author: "Head of Trading",
      role: "ApexPlay Global",
    },
  },
];

export const getService = (slug?: string) =>
  services.find((s) => s.slug === slug);

export const getCaseStudy = (slug?: string) =>
  caseStudies.find((c) => c.slug === slug);

export const CONTACT_EMAIL = "business@fastio.in";
