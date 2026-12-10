import { cn } from "@/lib/utils";

/**
 * Layered chromatic orbs — z-depth layer 5. Purely decorative ambient
 * gradients that float slowly behind key sections.
 */
export function Orbs({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      <div className="absolute -top-[10%] -left-[10%] h-[500px] w-[500px] rounded-full bg-indigo-600/15 blur-[140px] animate-float-orb" />
      <div className="absolute top-[35%] -right-[15%] h-[600px] w-[600px] rounded-full bg-cyan-500/10 blur-[160px] animate-float-orb [animation-delay:-6s]" />
      <div className="absolute bottom-[5%] left-[20%] h-[450px] w-[450px] rounded-full bg-violet-600/12 blur-[130px] animate-float-orb [animation-delay:-12s]" />
    </div>
  );
}
