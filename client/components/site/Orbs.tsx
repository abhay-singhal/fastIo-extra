import { cn } from "@/lib/utils";

/**
 * Layered chromatic orbs: decorative ambient gradients that float slowly
 * behind key sections. Drawn with radial gradients rather than large CSS
 * blur filters, which are expensive to repaint on mobile GPUs.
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
      <div className="absolute -left-[10%] -top-[10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(79,70,229,0.18),transparent_65%)] animate-float-orb will-change-transform" />
      <div className="absolute -right-[15%] top-[35%] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.12),transparent_65%)] animate-float-orb will-change-transform [animation-delay:-6s]" />
      <div className="absolute bottom-[5%] left-[20%] h-[450px] w-[450px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.14),transparent_65%)] animate-float-orb will-change-transform [animation-delay:-12s]" />
    </div>
  );
}
