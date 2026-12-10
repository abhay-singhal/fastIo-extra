import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const NUM = /^([^\d]*)(\d[\d,]*\.?\d*)(.*)$/;

/**
 * Counts a stat up from 0 when it scrolls into view. Keeps any prefix/suffix
 * ("+50", "99.9%", "<80ms", "5.5 mos", "50,000+"). Non-numeric values
 * ("Instant", "TB-scale") are rendered as-is.
 */
export function CountUp({
  value,
  className,
  duration = 1.6,
}: {
  value: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const m = value.match(NUM);
  const [display, setDisplay] = useState(m ? `${m[1]}0${m[3]}` : value);
  const [done, setDone] = useState(!m);

  useEffect(() => {
    const match = value.match(NUM);
    if (!match || !inView) return;
    const raw = match[2];
    const target = parseFloat(raw.replace(/,/g, ""));
    const decimals = (raw.split(".")[1] ?? "").length;
    const comma = raw.includes(",");
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        const n = comma
          ? v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
          : v.toFixed(decimals);
        setDisplay(`${match[1]}${n}${match[3]}`);
      },
      onComplete: () => {
        setDisplay(value);
        setDone(true);
      },
    });
    return () => controls.stop();
  }, [inView, value, duration]);

  return (
    <span
      ref={ref}
      data-done={done}
      className={cn(
        "tabular-nums transition-[filter,opacity] duration-500",
        !done && "opacity-80 blur-[0.5px]",
        className,
      )}
    >
      {display}
    </span>
  );
}
