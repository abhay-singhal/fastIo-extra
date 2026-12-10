import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CalendarClock, Check, Users } from "lucide-react";
import type { EstimateCurrency, ProjectEstimate } from "@shared/api";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { services } from "@/data/content";
import {
  BUDGETS,
  COMPLEXITY,
  FIT_MESSAGE,
  URGENCY,
  computeEstimate,
  toProjectEstimate,
} from "@/lib/estimate";

const FIT_STYLE = {
  tight: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  good: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  generous: "border-brand/30 bg-brand/10 text-brand",
} as const;

function StepLabel({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-sm font-medium">
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand/15 font-mono text-[10px] text-brand">
        {n}
      </span>
      {children}
    </p>
  );
}

export function CostEstimator({
  onChange,
}: {
  onChange: (estimate: ProjectEstimate | null) => void;
}) {
  const [selected, setSelected] = useState<string[]>(["saas"]);
  const [complexity, setComplexity] = useState(1);
  const [urgency, setUrgency] = useState<string>("standard");
  const [budget, setBudget] = useState(2);
  const [currency, setCurrency] = useState<EstimateCurrency>("INR");

  const input = useMemo(
    () => ({ services: selected, complexity, urgency, budget }),
    [selected, complexity, urgency, budget],
  );
  const result = useMemo(() => computeEstimate(input), [input]);

  useEffect(() => {
    onChange(result ? toProjectEstimate(input, currency, result) : null);
  }, [input, result, currency, onChange]);

  const toggle = (slug: string) =>
    setSelected((cur) =>
      cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug],
    );

  return (
    <div
      data-testid="cost-estimator"
      className="glass-strong relative overflow-hidden rounded-2xl p-5 shadow-[0_40px_80px_-40px_rgba(99,102,241,0.45)] sm:p-6 md:p-8"
    >
      <div aria-hidden className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-brand2/20 blur-3xl" />
      <div className="relative">
        <p className="overline-tech">Project estimator</p>
        <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight md:text-3xl">
          Estimate your timeline
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Pick what you need — we&apos;ll size the timeline and team instantly.
        </p>

        {/* 1. Services */}
        <div className="mt-7">
          <StepLabel n={1}>What do you need?</StepLabel>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {services.map((s) => {
              const on = selected.includes(s.slug);
              return (
                <button
                  key={s.slug}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(s.slug)}
                  data-testid={`estimator-service-${s.slug}`}
                  className={cn(
                    "flex min-h-[44px] items-center gap-1.5 rounded-lg border px-2 py-2 text-left text-[11px] transition-[border-color,background-color,color,transform] duration-200 active:scale-[0.97] sm:gap-2 sm:px-3 sm:text-xs",
                    on
                      ? "border-brand/60 bg-brand/10 text-foreground"
                      : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/25",
                  )}
                >
                  {on ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-brand" />
                  ) : (
                    <s.icon className="h-3.5 w-3.5 shrink-0" />
                  )}
                  {s.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Complexity */}
        <div className="mt-7">
          <div className="flex items-center justify-between">
            <StepLabel n={2}>Complexity</StepLabel>
            <span data-testid="estimator-complexity-value" className="font-mono text-xs text-brand">
              {COMPLEXITY[complexity].label}
            </span>
          </div>
          <Slider
            className="mt-4"
            min={0}
            max={2}
            step={1}
            value={[complexity]}
            onValueChange={(v) => setComplexity(v[0])}
            aria-label="Complexity"
            data-testid="estimator-complexity-slider"
          />
          <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground/70">
            {COMPLEXITY.map((c) => (
              <span key={c.key}>{c.label}</span>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{COMPLEXITY[complexity].desc}</p>
        </div>

        {/* 3. Urgency */}
        <div className="mt-7">
          <StepLabel n={3}>How soon?</StepLabel>
          <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-1">
            {URGENCY.map((u) => (
              <button
                key={u.key}
                type="button"
                aria-pressed={urgency === u.key}
                onClick={() => setUrgency(u.key)}
                data-testid={`estimator-urgency-${u.key}`}
                className={cn(
                  "min-h-[40px] rounded-md text-xs transition-colors duration-200",
                  urgency === u.key
                    ? "bg-brand/15 text-brand"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {u.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4. Budget */}
        <div className="mt-7">
          <div className="flex items-center justify-between gap-3">
            <StepLabel n={4}>Budget</StepLabel>
            <div className="flex rounded-md border border-white/10 bg-white/[0.03] p-0.5" role="group" aria-label="Currency">
              {(["INR", "USD"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={currency === c}
                  onClick={() => setCurrency(c)}
                  data-testid={`estimator-currency-${c.toLowerCase()}`}
                  className={cn(
                    "min-w-[44px] rounded px-2.5 py-1 font-mono text-xs transition-colors duration-200",
                    currency === c ? "bg-brand/15 text-brand" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {c === "INR" ? "₹ INR" : "$ USD"}
                </button>
              ))}
            </div>
          </div>
          <p data-testid="estimator-budget-value" className="mt-3 font-heading text-xl font-semibold">
            {BUDGETS[budget][currency]}
          </p>
          <Slider
            className="mt-3"
            min={0}
            max={BUDGETS.length - 1}
            step={1}
            value={[budget]}
            onValueChange={(v) => setBudget(v[0])}
            aria-label="Budget"
            data-testid="estimator-budget-slider"
          />
          <div className="mt-2 flex justify-between font-mono text-[10px] text-muted-foreground/70">
            <span>{BUDGETS[0][currency]}</span>
            <span>{BUDGETS[BUDGETS.length - 1][currency]}</span>
          </div>
        </div>

        {/* Result */}
        <div className="mt-8 rounded-xl bg-gradient-to-r from-brand/50 via-brand2/30 to-brand/50 p-[1px]">
          <div className="rounded-xl bg-[#07090E]/90 p-4 sm:p-5" data-testid="estimator-result">
            {result ? (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      <CalendarClock className="h-3.5 w-3.5" /> Timeline
                    </p>
                    <motion.p
                      key={result.timeline}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      data-testid="estimator-result-timeline"
                      className="mt-1 whitespace-nowrap bg-gradient-to-r from-brand to-brand2 bg-clip-text font-heading text-xl font-bold text-transparent sm:text-2xl md:text-3xl"
                    >
                      {result.timeline}
                    </motion.p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      <Users className="h-3.5 w-3.5" /> Team size
                    </p>
                    <motion.p
                      key={result.team}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      data-testid="estimator-result-team"
                      className="mt-1 whitespace-nowrap bg-gradient-to-r from-brand to-brand2 bg-clip-text font-heading text-xl font-bold text-transparent sm:text-2xl md:text-3xl"
                    >
                      {result.team}
                    </motion.p>
                  </div>
                </div>
                <p
                  data-testid="estimator-result-fit"
                  className={cn("mt-4 rounded-md border px-3 py-2 text-xs", FIT_STYLE[result.fit])}
                >
                  {FIT_MESSAGE[result.fit]}
                </p>
                <p className="mt-3 text-[11px] text-muted-foreground">
                  Indicative only. This estimate is attached to your enquiry so we can reply with a precise plan.
                </p>
              </>
            ) : (
              <p data-testid="estimator-empty" className="text-sm text-muted-foreground">
                Pick at least one service to see your estimate.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
