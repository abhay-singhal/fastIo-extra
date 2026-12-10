import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LINES = [
  { t: "$ fastio init --product saas-platform", c: "text-foreground" },
  { t: "→ scaffolding multi-tenant core…", c: "text-muted-foreground" },
  { t: "✓ auth · billing · RBAC wired", c: "text-emerald-400" },
  { t: "$ fastio test --all", c: "text-foreground" },
  { t: "✓ 1,284 tests passed in 38s", c: "text-emerald-400" },
  { t: "$ fastio deploy --env=prod --regions=6", c: "text-foreground" },
  { t: "✓ zero-downtime rollout complete", c: "text-emerald-400" },
  { t: "● live · p95 42ms · uptime 99.99%", c: "text-brand" },
];

/** Looping "build → test → deploy" terminal that says: these people ship. */
export function ShipConsole() {
  const [count, setCount] = useState(1);

  useEffect(() => {
    const delay = count >= LINES.length ? 2800 : 650;
    const id = setTimeout(() => setCount((c) => (c >= LINES.length ? 1 : c + 1)), delay);
    return () => clearTimeout(id);
  }, [count]);

  return (
    <div className="relative" data-testid="hero-ship-console">
      {/* layered depth plates */}
      <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl border border-white/5 bg-brand2/10" />
      <div aria-hidden className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl border border-white/10 bg-card/50" />

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0A0E16]/90 shadow-[0_40px_100px_-40px_rgba(0,240,255,0.45)] backdrop-blur-xl">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-3 font-mono text-[11px] text-muted-foreground">fastio — ship.log</span>
          <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-glow-pulse" /> live
          </span>
        </div>
        <div className="min-h-[248px] space-y-2 p-4 font-mono text-[11px] leading-relaxed sm:min-h-[272px] sm:p-5 sm:text-[13px]">
          {LINES.slice(0, count).map((l, i) => (
            <motion.p
              key={`${l.t}-${i}`}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className={l.c}
            >
              {l.t}
              {i === count - 1 && <span className="ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 bg-brand animate-glow-pulse" />}
            </motion.p>
          ))}
        </div>
      </div>

      {/* floating status chips (desktop depth layer) */}
      <motion.div
        aria-hidden
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="glass-strong absolute -left-8 -top-5 hidden rounded-xl px-3 py-2 font-mono text-[11px] lg:block"
      >
        <span className="text-emerald-400">✓</span> Deploy #482 shipped
      </motion.div>
      <motion.div
        aria-hidden
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="glass-strong absolute -bottom-6 -right-4 hidden rounded-xl px-3 py-2 font-mono text-[11px] lg:block"
      >
        Sprint 12 · <span className="text-brand">on track</span>
      </motion.div>
    </div>
  );
}
