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
    relatedCaseStudy: "ai-support-copilot",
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
    relatedCaseStudy: "school-erp",
  },
];

export interface CaseStudy {
  slug: string;
  title: string;
  /** Sector label shown instead of a client name. */
  industry: string;
  summary: string;
  /** Photo URL; studies without one get a branded visual. */
  image?: string;
  stats: ServiceMetric[];
  engagement: ServiceMetric[];
  /** Service slugs this project draws on. */
  services: string[];
  techStack: string[];
  /** Background on the project, shown above the challenge. */
  overview: string;
  challenge: string;
  /** Delivery phases, in order. */
  timeline: { phase: string; duration: string; detail: string }[];
  /** Key technical decisions ("Under the hood"). */
  architecture: { title: string; detail: string }[];
  /** How things worked before and after, per area. */
  beforeAfter: { area: string; before: string; after: string }[];
  approach: { title: string; detail: string }[];
  /** What was delivered, grouped. */
  delivered: { title: string; items: string[] }[];
  outcome: string[];
  quote?: { text: string; author: string; role: string };
}

const photo = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=70`;

export const caseStudies: CaseStudy[] = [
  {
    slug: "school-erp",
    title: "School ERP for Indian Schools",
    industry: "Education · FastIO product",
    summary:
      "A multi-tenant school management platform that runs admissions, attendance, fees with UPI payments, exams, payroll and parent communication from one system.",
    stats: [
      { label: "Product modules", value: "60+" },
      { label: "User roles", value: "7" },
      { label: "Languages", value: "2" },
    ],
    engagement: [
      { label: "Type", value: "In-house SaaS product" },
      { label: "Market", value: "Indian K-12 schools" },
      { label: "Status", value: "Ready for school demos" },
    ],
    services: ["saas", "edtech-ai", "payroll", "cloud"],
    techStack: ["Next.js", "React 19", "NestJS", "PostgreSQL", "Redis", "Razorpay"],
    overview:
      "School ERP is FastIO's own product: a cloud platform that a school signs up for, sets up with a guided wizard and runs its whole day on. It was shaped around Indian schools from the ground up, from fee heads and RTE seats to Hindi screens and parents who log in with a phone number, and it is sold and supported by FastIO.",
    timeline: [
      {
        "phase": "India localisation",
        "duration": "Phase 1",
        "detail": "Switched currency, phone formats, holidays, grading and fee rules to Indian norms, added Hindi alongside English, and built a complete demo school with real-looking classes, staff and parents."
      },
      {
        "phase": "Core school screens",
        "duration": "Phase 2",
        "detail": "Students, attendance, fee collection and dues, leave approvals, circulars and the parent portal, so a school can run a normal day end to end."
      },
      {
        "phase": "Online payments",
        "duration": "Phase 3",
        "detail": "Razorpay integration in three steps: fees first, then events, trips and activities, then prepaid canteen wallets for students."
      },
      {
        "phase": "Platform & rollout",
        "duration": "Ongoing",
        "detail": "Platform console for trials and activation, codebase and database documentation, and onboarding of schools one by one."
      }
    ],
    architecture: [
      {
        "title": "Isolated by the database",
        "detail": "Every tenanted table is protected by PostgreSQL row-level security, so a query can only ever see the current school's rows, even if application code has a bug."
      },
      {
        "title": "A school per subdomain, or its own domain",
        "detail": "Each school gets yourschool.<domain> and can point a custom domain at it. The same route tree serves both, and one login page serves staff, students and guardians."
      },
      {
        "title": "Heavy work off the request path",
        "detail": "Excel imports, data exports and email notifications run as background jobs on Redis, so a principal exporting five years of records never slows down a teacher marking attendance."
      },
      {
        "title": "Payments that can't double-charge",
        "detail": "Payment callbacks are idempotent and reconciled against the fee ledger, so a retried webhook or a double-tapped Pay button never creates a second charge or a duplicate receipt."
      },
      {
        "title": "Audit trail on every change",
        "detail": "Fee edits, concessions, marks and permission changes are written to an audit log with who, when and what changed, which matters when money and results are involved."
      }
    ],
    beforeAfter: [
      {
        "area": "Attendance",
        "before": "Paper registers, totalled by hand at month end",
        "after": "Marked on a teacher's phone, visible to parents the same day"
      },
      {
        "area": "Fees",
        "before": "Receipt books, spreadsheets and cash at the counter",
        "after": "Fee ledger with online UPI payments that reconcile automatically"
      },
      {
        "area": "Results",
        "before": "Marks typed into Word, report cards printed one by one",
        "after": "Marks entered once, report cards generated for the whole class"
      },
      {
        "area": "Parent updates",
        "before": "Circulars on personal WhatsApp groups",
        "after": "Notices, results and dues in the parent portal"
      }
    ],
    challenge:
      "Most schools we spoke to were running on a patchwork: admissions in a register, attendance on paper, fees in spreadsheets and receipts books, results typed into Word, and circulars sent through personal WhatsApp groups. Off-the-shelf ERPs were either built for another country's fee and exam system, or were desktop software that parents never saw. Schools wanted one system that fits Indian fee structures, works on a teacher's phone and gives parents a real window into their child's day.",
    approach: [
      {
        title: "One platform, many schools",
        detail:
          "Every school gets its own subdomain on a shared, multi-tenant platform. PostgreSQL row-level security keeps each school's data isolated at the database layer, not only in application code, so onboarding a new school is configuration, not a new deployment.",
      },
      {
        title: "Built around how Indian schools run",
        detail:
          "Fee heads, instalments, concessions and RTE seats; CBSE/ICSE-style grading and report cards; Indian holidays, phone-number logins for parents, and the whole interface in English and Hindi.",
      },
      {
        title: "Roles that match the staff room",
        detail:
          "Director, principal, accounts, office, librarian, teacher and parent each see a dashboard and menu shaped for their job, with fine-grained permissions and an audit trail behind every change.",
      },
      {
        title: "Payments parents actually use",
        detail:
          "Parents pay fees, events, trips and canteen wallets online through Razorpay (UPI, cards, net banking). Payments reconcile automatically against the fee ledger, and the counter still records cash and cheques.",
      },
    ],
    delivered: [
      {
        title: "Admissions & students",
        items: ["Enquiry to admission pipeline", "Student records and guardians", "Bulk import from Excel", "Promotions and year-end rollover", "Certificates and ID slips"],
      },
      {
        title: "Academics",
        items: ["Classes, sections and subjects", "Timetable", "Homework", "Exams, grading and report cards", "Library"],
      },
      {
        title: "Finance",
        items: ["Fee structures, concessions and RTE", "Fee collection and receipts", "Online payments via Razorpay", "Dues and defaulter tracking", "Staff payroll"],
      },
      {
        title: "Campus & communication",
        items: ["Student and staff attendance from a phone", "Notices and circulars", "School calendar and holidays", "Transport and canteen", "Parent portal"],
      },
    ],
    outcome: [
      "The office, the classroom and the accounts desk work in one system instead of five",
      "One codebase serving any number of schools, each on its own subdomain",
      "Parents see attendance, results, notices and fees, and pay online from their phone",
      "Full data export, so a school is never locked in",
    ],
  },
  {
    slug: "fintech-payroll-suite",
    title: "Fintech Payroll Suite",
    industry: "Fintech · Payroll",
    summary:
      "From zero to a compliant payroll engine operating seamlessly across 4 countries in under 6 months.",
    image: photo("photo-1558494949-ef010cbdcc31"),
    stats: [
      { label: "Time to market", value: "5.5 mos" },
      { label: "Jurisdictions", value: "4 countries" },
      { label: "Compliance rate", value: "100%" },
    ],
    engagement: [
      { label: "Duration", value: "5.5 months to launch" },
      { label: "Team", value: "5 engineers + QA" },
      { label: "Model", value: "Fixed-scope build, then retainer" },
    ],
    services: ["payroll", "cloud", "saas"],
    techStack: ["React 18", "Node.js", "PostgreSQL", "Temporal.io", "AWS KMS", "Terraform"],
    overview:
      "A fast-growing payroll provider was moving from one country to four. Their existing process worked for one tax system and a few hundred employees; it would not survive four tax systems, four banking rails and the audits that come with them. They brought FastIO in to build the payroll engine as a product, not a project.",
    timeline: [
      {
        "phase": "Discovery & rules mapping",
        "duration": "Weeks 1–3",
        "detail": "Mapped every statutory rule, filing deadline and bank file format across the four countries with the client's compliance team, and agreed the audit requirements up front."
      },
      {
        "phase": "Tax core & ledger",
        "duration": "Weeks 4–10",
        "detail": "Built the versioned tax modules and the append-only ledger, with a test suite of real historical payslips that every change had to reproduce exactly."
      },
      {
        "phase": "Payruns & banking",
        "duration": "Weeks 11–18",
        "detail": "Temporal workflows for payruns, approvals and disbursement, plus bank file generation for each country's rails."
      },
      {
        "phase": "Parallel runs & launch",
        "duration": "Weeks 19–24",
        "detail": "Ran the new engine alongside the old process for two cycles, reconciled every difference, then switched over country by country."
      }
    ],
    architecture: [
      {
        "title": "Rules as versioned code",
        "detail": "Each country's tax rules live in their own module with an effective date, so a mid-year rule change is a new version, not an edit, and old payslips still recalculate to the same number."
      },
      {
        "title": "Durable workflows",
        "detail": "Temporal.io persists every payrun step. If a bank API times out halfway through, the workflow resumes exactly where it stopped instead of paying anyone twice."
      },
      {
        "title": "Encryption with managed keys",
        "detail": "Salary and bank details are encrypted with AWS KMS keys, with access logged and limited to the services that need it."
      },
      {
        "title": "Golden payslip tests",
        "detail": "Hundreds of historical payslips form a regression suite. A change that moves any payslip by a single paisa or cent fails the build."
      }
    ],
    beforeAfter: [
      {
        "area": "Month-end close",
        "before": "9 days of spreadsheet reconciliation",
        "after": "Under 2 days, mostly approvals"
      },
      {
        "area": "New country",
        "before": "A new spreadsheet and a new specialist",
        "after": "A new tax module on the same engine"
      },
      {
        "area": "Audits",
        "before": "Rebuilding numbers from email threads",
        "after": "Read-only replay of any payslip, down to the tax line"
      }
    ],
    challenge:
      "The client was expanding into four countries with four different tax codes, filing calendars and banking rails, held together by spreadsheets. Every month-end was a fire drill, and one rounding error in the wrong jurisdiction meant regulatory exposure. They needed a payroll engine their auditors could trust and their team could operate without a data team on staff.",
    approach: [
      {
        title: "Deterministic tax core",
        detail:
          "We modelled each jurisdiction's statutory rules as versioned, testable modules: every calculation reproducible from an immutable input snapshot, so retro adjustments never rewrite history.",
      },
      {
        title: "Orchestrated payruns",
        detail:
          "Temporal.io workflows coordinate each payrun: validations, approvals, bank file generation and disbursement, with automatic retries and human-in-the-loop checkpoints at every irreversible step.",
      },
      {
        title: "Auditable by default",
        detail:
          "Every state change is written to an append-only ledger with encryption via AWS KMS. Auditors get read-only replay of any payslip ever generated, down to the tax line.",
      },
    ],
    delivered: [
      { title: "Payroll engine", items: ["Per-country statutory tax modules", "Retro calculations and arrears", "Payslip generation", "Statutory filing exports"] },
      { title: "Operations", items: ["Payrun approval workflow", "Bank file generation and disbursement", "Employee self-service portal", "Role-based access for HR and finance"] },
      { title: "Platform", items: ["Append-only audit ledger", "KMS-encrypted sensitive data", "Infrastructure as code with Terraform", "Monitoring and alerting"] },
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
      role: "Multi-country payroll provider",
    },
  },
  {
    slug: "saas-analytics-platform",
    title: "SaaS Analytics Platform",
    industry: "SaaS · Product analytics",
    summary:
      "Real-time streaming telemetry, visual query builders and automated billing for 50,000+ daily active accounts.",
    image: photo("photo-1758073519996-6d3c63b4922c"),
    stats: [
      { label: "Daily users", value: "50,000+" },
      { label: "Query latency", value: "42ms" },
      { label: "Data processed", value: "12 TB/day" },
    ],
    engagement: [
      { label: "Duration", value: "7 months, ongoing support" },
      { label: "Team", value: "6 engineers" },
      { label: "Model", value: "Dedicated product team" },
    ],
    services: ["saas", "data", "cloud"],
    techStack: ["ClickHouse", "Apache Kafka", "Next.js", "Go", "Kubernetes", "Stripe"],
    overview:
      "An analytics SaaS had found product-market fit faster than its infrastructure could keep up. Customers loved the product but were waiting seconds for dashboards, and finance was reconciling usage invoices by hand. FastIO took over the data plane and billing while the in-house team kept building features.",
    timeline: [
      {
        "phase": "Audit & design",
        "duration": "Weeks 1–3",
        "detail": "Profiled the slowest queries and ingestion paths, sized ClickHouse and Kafka for three years of growth, and planned a migration with no downtime."
      },
      {
        "phase": "Streaming backbone",
        "duration": "Weeks 4–12",
        "detail": "Kafka ingestion into ClickHouse running in parallel with the old Postgres pipeline, with continuous comparison of the two."
      },
      {
        "phase": "Query builder & cutover",
        "duration": "Weeks 13–22",
        "detail": "New visual query builder on ClickHouse, then customer cohorts moved over gradually behind feature flags."
      },
      {
        "phase": "Usage billing",
        "duration": "Weeks 23–30",
        "detail": "Metering on the same event stream feeding Stripe, with reconciliation reports for finance."
      }
    ],
    architecture: [
      {
        "title": "Exactly-once ingestion",
        "detail": "Kafka transactions and idempotent ClickHouse inserts mean an event is counted once, even through retries and restarts, which matters when the same events drive invoices."
      },
      {
        "title": "Compiled, safe queries",
        "detail": "The query builder emits only pre-validated SQL shapes with per-tenant filters injected server-side, so no customer can ever query another customer's data."
      },
      {
        "title": "Caching where it counts",
        "detail": "Popular dashboard queries are cached by tenant and time bucket, so the heaviest dashboards load instantly on refresh."
      },
      {
        "title": "Dual-run migration",
        "detail": "Old and new pipelines ran side by side, with automated diffing of results, until every tenant's numbers matched."
      }
    ],
    beforeAfter: [
      {
        "area": "Dashboard speed",
        "before": "8+ seconds, with timeouts on big accounts",
        "after": "42 ms p95"
      },
      {
        "area": "Data freshness",
        "before": "Hours behind",
        "after": "Under 2 seconds"
      },
      {
        "area": "Usage invoices",
        "before": "Reconciled in spreadsheets each month",
        "after": "Generated automatically from the same event stream"
      }
    ],
    challenge:
      "The product had outgrown its Postgres-backed dashboards: interactive queries were timing out, ingestion lagged by hours, and billing for usage-based pricing was manually reconciled in spreadsheets. Growth was throttled by infrastructure the team had already outgrown.",
    approach: [
      {
        title: "Streaming backbone",
        detail:
          "We moved ingestion to Kafka with exactly-once semantics into ClickHouse. Dashboards now reflect events in under two seconds, even at 12 TB/day.",
      },
      {
        title: "Interactive at any scale",
        detail:
          "A visual query builder compiles user gestures into pre-validated ClickHouse SQL with result caching: 42ms p95 query latency on datasets billions of rows wide.",
      },
      {
        title: "Billing as a first-class citizen",
        detail:
          "Usage metering streams through the same pipeline into Stripe. Every invoice reconciles against the exact events that generated it, with zero manual spreadsheet work.",
      },
    ],
    delivered: [
      { title: "Data plane", items: ["Kafka ingestion with exactly-once delivery", "ClickHouse analytical store", "Zero-downtime migration from Postgres"] },
      { title: "Product", items: ["Visual query builder", "Shareable dashboards", "Query result caching"] },
      { title: "Revenue", items: ["Usage metering pipeline", "Stripe usage-based billing", "Invoice reconciliation reports"] },
    ],
    outcome: [
      "p95 dashboard query latency down from 8s+ to 42ms",
      "Usage-based billing fully automated across 50,000+ accounts",
      "Ingestion lag eliminated: sub-2s event-to-dashboard",
      "Infrastructure cost per customer reduced 38%",
    ],
    quote: {
      text: "They rebuilt our data plane in flight without a single day of downtime. Our customers noticed the speed before they noticed the migration.",
      author: "VP Engineering",
      role: "SaaS analytics company",
    },
  },
  {
    slug: "igaming-engine",
    title: "High-Throughput iGaming Engine",
    industry: "Betting & iGaming",
    summary:
      "Modular sports betting and live casino engine with real-time risk control, automated KYC and anti-fraud heuristics.",
    image: photo("photo-1667984390538-3dea7a3fe33d"),
    stats: [
      { label: "Peak bets/sec", value: "50,000" },
      { label: "KYC turnaround", value: "18s" },
      { label: "Uptime", value: "99.995%" },
    ],
    engagement: [
      { label: "Duration", value: "9 months, ongoing ops" },
      { label: "Team", value: "8 engineers + SRE" },
      { label: "Model", value: "Dedicated team with 24/7 on-call" },
    ],
    services: ["igaming", "cloud", "data"],
    techStack: ["Rust", "Redis Cluster", "WebSockets", "React Native", "Three.js", "Kafka"],
    overview:
      "A sports betting and live casino operator was losing its biggest days to its own platform: slowdowns at kick-off, stale risk numbers and new players stuck in a KYC queue. FastIO rebuilt the core engine and risk tooling, and stayed on to run it.",
    timeline: [
      {
        "phase": "Load modelling",
        "duration": "Weeks 1–4",
        "detail": "Replayed traffic from past peak events to find exactly where bet placement and odds updates broke down."
      },
      {
        "phase": "Rust odds core",
        "duration": "Weeks 5–16",
        "detail": "New bet placement and odds engine, shadow-tested against live traffic before taking any real bets."
      },
      {
        "phase": "Risk & KYC",
        "duration": "Weeks 17–28",
        "detail": "Streaming risk dashboards with in-flight limits, and the automated KYC pipeline with human review for edge cases."
      },
      {
        "phase": "Peak-season launch",
        "duration": "Weeks 29–36",
        "detail": "Load-tested beyond the previous record, then launched ahead of the season with a 24/7 on-call rotation."
      }
    ],
    architecture: [
      {
        "title": "Lock-free hot path",
        "detail": "Bet placement runs in a Rust service on lock-free structures with in-memory market state, so throughput holds steady as concurrency rises."
      },
      {
        "title": "Limits enforced in flight",
        "detail": "Liability limits are checked as each bet is accepted, not in a batch afterwards, so the book can never drift past what the traders set."
      },
      {
        "title": "Event-sourced bets",
        "detail": "Every bet and odds change is an event on Kafka, which feeds risk, settlement, reporting and fraud detection from one source of truth."
      },
      {
        "title": "Compliance in the core",
        "detail": "Geo-fencing, deposit limits and self-exclusion are enforced by the platform itself, not bolted on per market."
      }
    ],
    beforeAfter: [
      {
        "area": "Peak events",
        "before": "Bet placement slowed to seconds at kick-off",
        "after": "50,000 bets/second sustained"
      },
      {
        "area": "Risk view",
        "before": "Batch reports, minutes stale",
        "after": "Live exposure with limits enforced per bet"
      },
      {
        "area": "Player signup",
        "before": "Manual KYC taking days",
        "after": "Automated decisions in a median 18 seconds"
      }
    ],
    challenge:
      "The operator's legacy platform buckled during major sporting events: bet placement slowed to seconds exactly when volume peaked, risk exposure was monitored in batches minutes stale, and manual KYC reviews created a signup bottleneck measured in days, not seconds.",
    approach: [
      {
        title: "Rust odds core",
        detail:
          "Bet placement and odds recalculation moved to a Rust service with lock-free data structures: 50,000 bets per second sustained with microsecond odds propagation.",
      },
      {
        title: "Real-time risk surface",
        detail:
          "Liability and exposure dashboards stream over WebSockets with per-market limits enforced in-flight. Traders see and cap risk in milliseconds, not batch cycles.",
      },
      {
        title: "KYC without the queue",
        detail:
          "An automated verification pipeline (document OCR, liveness checks and sanctions screening) returns decisions in a median 18 seconds, with only edge cases routed to humans.",
      },
    ],
    delivered: [
      { title: "Betting core", items: ["Odds and bet placement engine", "Per-market liability limits", "Live casino integration"] },
      { title: "Player", items: ["Automated KYC pipeline", "Player account management", "Multi-currency wallets"] },
      { title: "Trust & safety", items: ["Real-time anti-collusion tracing", "Responsible-gaming controls", "Regulatory reports and geo-fencing"] },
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
      role: "Sports betting operator",
    },
  },
  {
    slug: "ai-support-copilot",
    title: "AI Support Copilot",
    industry: "AI · Customer support",
    summary:
      "A retrieval-grounded copilot that answers customer questions from product docs and past tickets, and drafts replies for agents to approve.",
    stats: [
      { label: "Queries automated", value: "65%" },
      { label: "Answers cited", value: "100%" },
      { label: "First version live", value: "6 wks" },
    ],
    engagement: [
      { label: "Duration", value: "6 weeks to launch" },
      { label: "Team", value: "3 engineers" },
      { label: "Model", value: "Fixed-scope build" },
    ],
    services: ["ai", "data"],
    techStack: ["OpenAI", "LlamaIndex", "pgvector", "FastAPI", "React", "PostgreSQL"],
    overview:
      "A software company's support team was growing linearly with its customer base, and most tickets were questions already answered somewhere in the docs or in old tickets. After a generic chatbot failed, they asked FastIO for an assistant that would only say what it could prove.",
    timeline: [
      {
        "phase": "Data & evaluation set",
        "duration": "Weeks 1–2",
        "detail": "Collected docs, wiki and resolved tickets, redacted personal data, and built a golden set of real questions with approved answers."
      },
      {
        "phase": "Retrieval & answers",
        "duration": "Weeks 3–4",
        "detail": "Indexing pipeline, retrieval tuning and answer generation with citations, scored against the golden set after every change."
      },
      {
        "phase": "Helpdesk integration",
        "duration": "Week 5",
        "detail": "Reply drafting inside the helpdesk for agents, plus the customer-facing answer widget."
      },
      {
        "phase": "Launch & tuning",
        "duration": "Week 6",
        "detail": "Rolled out to a share of traffic first, reviewed hand-offs daily, then opened to all customers."
      }
    ],
    architecture: [
      {
        "title": "Hybrid retrieval",
        "detail": "Keyword and vector search combined in PostgreSQL with pgvector, then re-ranked, which finds both exact error codes and loosely worded questions."
      },
      {
        "title": "Refuse rather than guess",
        "detail": "If retrieved passages don't support an answer above a confidence threshold, the copilot hands the conversation to a person with the context attached."
      },
      {
        "title": "Evaluation in CI",
        "detail": "Prompt, model and retrieval changes run against the golden set automatically; a drop in accuracy or citation quality blocks the release."
      },
      {
        "title": "Privacy first",
        "detail": "Personal data is redacted before anything is indexed, and customer conversations are not used to train third-party models."
      }
    ],
    beforeAfter: [
      {
        "area": "Repeat questions",
        "before": "Answered by hand, every time",
        "after": "65% resolved without an agent"
      },
      {
        "area": "Trust",
        "before": "Previous chatbot switched off for making things up",
        "after": "Every answer cites its source"
      },
      {
        "area": "Agent time",
        "before": "Spent on lookups",
        "after": "Spent on the complex tickets"
      }
    ],
    challenge:
      "A growing support team was answering the same questions every day, buried across a help centre, internal wikis and years of tickets. A generic chatbot had been tried and switched off: it made up answers. The team wanted automation they could trust, with every answer traceable to a source.",
    approach: [
      {
        title: "Ground every answer",
        detail:
          "Docs, wiki pages and resolved tickets are chunked, embedded and indexed in pgvector. The copilot answers only from retrieved passages and cites them; when nothing relevant is found it hands over to a human instead of guessing.",
      },
      {
        title: "Measure before shipping",
        detail:
          "We built a golden set of real customer questions with approved answers and scored every prompt and retrieval change against it, so quality went up release by release rather than by feel.",
      },
      {
        title: "Agents stay in control",
        detail:
          "Inside the helpdesk the copilot drafts replies with sources attached. Agents approve, edit or reject, and those decisions feed back into the evaluation set.",
      },
    ],
    delivered: [
      { title: "Copilot", items: ["Customer-facing answer widget", "Agent reply drafting in the helpdesk", "Human hand-off when unsure"] },
      { title: "Knowledge pipeline", items: ["Ingestion from docs, wiki and tickets", "Nightly re-indexing", "PII redaction before indexing"] },
      { title: "Quality", items: ["Golden evaluation set", "Answer and citation scoring", "Usage and deflection dashboard"] },
    ],
    outcome: [
      "65% of incoming questions resolved without an agent",
      "Every answer links to the source it came from",
      "Agents spend their time on the complex tickets",
      "Evaluation harness reused for every later model upgrade",
    ],
  },
  {
    slug: "staff-augmentation-scale-up",
    title: "Scaling a Product Team in Weeks",
    industry: "Staff augmentation · SaaS",
    summary:
      "Senior FastIO engineers embedded in a SaaS company's own team to hit a fixed launch date, then handed back cleanly.",
    stats: [
      { label: "Engineers embedded", value: "4" },
      { label: "Onboarded in", value: "5 days" },
      { label: "Launch date", value: "Met" },
    ],
    engagement: [
      { label: "Duration", value: "6 months" },
      { label: "Team", value: "3 full-stack + 1 DevOps" },
      { label: "Model", value: "Monthly staff augmentation" },
    ],
    services: ["saas", "cloud"],
    techStack: ["React", "Node.js", "TypeScript", "PostgreSQL", "AWS", "GitHub Actions"],
    overview:
      "A B2B SaaS company signed its largest customer yet, with a go-live date written into the contract. Its own engineers were committed to the core roadmap, so it asked FastIO for senior engineers who could join the team and deliver the customer's requirements without slowing anything else down.",
    timeline: [
      {
        "phase": "Matching",
        "duration": "Days 1–2",
        "detail": "Shortlisted engineers against the client's stack and ways of working; their engineering lead interviewed and chose the team."
      },
      {
        "phase": "Onboarding",
        "duration": "Days 3–5",
        "detail": "Access, local setup, a walkthrough of the architecture and a first small ticket merged by each engineer in the first week."
      },
      {
        "phase": "Delivery",
        "duration": "Months 1–5",
        "detail": "Enterprise features built inside the client's sprints, reviewed by their leads and released on their release train."
      },
      {
        "phase": "Wind-down",
        "duration": "Month 6",
        "detail": "Knowledge-transfer sprint, pairing with in-house engineers and a planned, gradual roll-off."
      }
    ],
    architecture: [
      {
        "title": "Their standards, not ours",
        "detail": "Our engineers followed the client's coding standards, branching model and review rules from day one, so their code is indistinguishable from the in-house team's."
      },
      {
        "title": "Infrastructure that scaled with the team",
        "detail": "Our DevOps engineer added per-branch staging environments and faster CI, which helped the whole engineering team, not just ours."
      },
      {
        "title": "Documentation as you go",
        "detail": "Every feature shipped with architecture notes and runbooks in the client's own wiki, so nothing lived only in our heads."
      }
    ],
    beforeAfter: [
      {
        "area": "Capacity",
        "before": "Fully booked on the core roadmap",
        "after": "Four extra senior engineers in a week"
      },
      {
        "area": "Enterprise deal",
        "before": "Go-live date at risk",
        "after": "Delivered on the agreed date"
      },
      {
        "area": "After the engagement",
        "before": "Fear of a second codebase to maintain",
        "after": "One codebase, documented and owned in-house"
      }
    ],
    challenge:
      "A SaaS company had signed an enterprise customer with a fixed go-live date, and its in-house team was already fully booked on the core roadmap. Hiring would take months they didn't have, and a separate outsourced team would mean a second codebase to merge later.",
    approach: [
      {
        title: "Matched, not just assigned",
        detail:
          "We shortlisted profiles against the client's stack and culture within two days. Their engineering lead interviewed each one and picked the team.",
      },
      {
        title: "Inside their workflow",
        detail:
          "Our engineers joined the client's Slack, stand-ups, sprint planning and code review, committing to the same repositories under the same standards as the in-house team.",
      },
      {
        title: "A clean exit",
        detail:
          "From the start, work was documented in the client's own wiki and paired with in-house engineers, so when the engagement wound down there was nothing to hand over that wasn't already known.",
      },
    ],
    delivered: [
      { title: "Features", items: ["Enterprise SSO and roles", "Admin console for the new customer", "Data import and export tooling"] },
      { title: "Platform", items: ["CI/CD pipeline hardening", "Staging environment per branch", "Monitoring and alerting"] },
      { title: "Handover", items: ["Runbooks and architecture notes", "Pairing sessions with the in-house team", "Knowledge-transfer sprint"] },
    ],
    outcome: [
      "Enterprise customer went live on the agreed date",
      "Core roadmap kept moving in parallel",
      "No second codebase: all work merged into the client's repos",
      "Team scaled back down with no disruption",
    ],
  },
];

export const getService = (slug?: string) =>
  services.find((s) => s.slug === slug);

export const getCaseStudy = (slug?: string) =>
  caseStudies.find((c) => c.slug === slug);

export const CONTACT_EMAIL = "business@fastio.in";
export const SITE_URL = "https://fastio.in";
