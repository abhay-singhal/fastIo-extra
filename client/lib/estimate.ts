import type { EstimateCurrency, ProjectEstimate } from "@shared/api";
import { services } from "@/data/content";

/** Baseline delivery scope per service: weeks and core team size. */
const SCOPE: Record<string, { weeks: number; team: number }> = {
  saas: { weeks: 10, team: 3 },
  payroll: { weeks: 12, team: 3 },
  igaming: { weeks: 14, team: 4 },
  games: { weeks: 12, team: 3 },
  ai: { weeks: 6, team: 2 },
  data: { weeks: 8, team: 2 },
  web: { weeks: 4, team: 2 },
  cloud: { weeks: 4, team: 1 },
  "edtech-ai": { weeks: 8, team: 2 },
};

export const COMPLEXITY = [
  { key: "mvp", label: "MVP", desc: "Core flows, one platform, launch fast", weeks: 0.7, team: 0.8 },
  { key: "standard", label: "Standard", desc: "Production-ready product with integrations", weeks: 1, team: 1 },
  { key: "enterprise", label: "Enterprise", desc: "Scale, compliance, SSO and multi-region", weeks: 1.5, team: 1.4 },
] as const;

export const URGENCY = [
  { key: "flexible", label: "Flexible", weeks: 1.1, team: 0.9 },
  { key: "standard", label: "Standard", weeks: 1, team: 1 },
  { key: "fast", label: "Fast-track", weeks: 0.75, team: 1.4 },
] as const;

export const BUDGETS: { USD: string; INR: string }[] = [
  { USD: "Under $10k", INR: "Under ₹8L" },
  { USD: "$10k – $25k", INR: "₹8L – ₹20L" },
  { USD: "$25k – $50k", INR: "₹20L – ₹40L" },
  { USD: "$50k – $100k", INR: "₹40L – ₹80L" },
  { USD: "$100k – $250k", INR: "₹80L – ₹2Cr" },
  { USD: "$250k+", INR: "₹2Cr+" },
];

export type BudgetFit = "tight" | "good" | "generous";

export const FIT_MESSAGE: Record<BudgetFit, string> = {
  tight: "Budget looks tight for this scope — we'd suggest a phased MVP first.",
  good: "Your budget fits this scope well.",
  generous: "Room to spare — we can add extra polish, QA and launch support.",
};

export interface EstimateInput {
  services: string[];
  complexity: number;
  urgency: string;
  budget: number;
}

export interface EstimateResult {
  timeline: string;
  team: string;
  fit: BudgetFit;
}

function formatTimeline(low: number, high: number) {
  if (high >= 10) {
    const mLow = Math.max(1, Math.round(low / 4.3));
    const mHigh = Math.max(mLow + 1, Math.round(high / 4.3));
    return `${mLow}–${mHigh} months`;
  }
  return `${low}–${high} weeks`;
}

export function computeEstimate(input: EstimateInput): EstimateResult | null {
  const items = input.services
    .map((s) => SCOPE[s])
    .filter(Boolean)
    .sort((a, b) => b.weeks - a.weeks);
  if (!items.length) return null;

  const [lead, ...rest] = items;
  const c = COMPLEXITY[input.complexity] ?? COMPLEXITY[1];
  const u = URGENCY.find((x) => x.key === input.urgency) ?? URGENCY[1];

  const weeks = (lead.weeks + rest.reduce((sum, x) => sum + x.weeks * 0.4, 0)) * c.weeks * u.weeks;
  // +1 for the delivery lead / designer who runs every engagement
  const team = (lead.team + rest.reduce((sum, x) => sum + x.team * 0.5, 0)) * c.team * u.team + 1;

  const weeksLow = Math.max(2, Math.round(weeks * 0.85));
  const weeksHigh = Math.max(weeksLow + 1, Math.round(weeks * 1.15));
  const teamLow = Math.max(2, Math.round(team * 0.85));
  const teamHigh = Math.max(teamLow + 1, Math.round(team * 1.15));

  const personWeeks = weeks * team;
  const tierIdx = [12, 30, 60, 120, 260].findIndex((t) => personWeeks < t);
  const tier = tierIdx === -1 ? 5 : tierIdx;
  const fit: BudgetFit =
    input.budget < tier ? "tight" : input.budget > tier + 1 ? "generous" : "good";

  return {
    timeline: formatTimeline(weeksLow, weeksHigh),
    team: `${teamLow}–${teamHigh} people`,
    fit,
  };
}

export function toProjectEstimate(
  input: EstimateInput,
  currency: EstimateCurrency,
  result: EstimateResult,
): ProjectEstimate {
  return {
    services: input.services.map(
      (slug) => services.find((s) => s.slug === slug)?.title ?? slug,
    ),
    complexity: COMPLEXITY[input.complexity]?.label ?? "Standard",
    urgency: URGENCY.find((u) => u.key === input.urgency)?.label ?? "Standard",
    currency,
    budget: BUDGETS[input.budget]?.[currency] ?? "",
    timeline: result.timeline,
    team: result.team,
    budgetFit: FIT_MESSAGE[result.fit],
  };
}
