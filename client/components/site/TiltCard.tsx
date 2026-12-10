import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, type PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  className?: string;
  /** Max rotation in degrees on each axis */
  maxTilt?: number;
}

/**
 * Interactive 3D tilt wrapper — tracks the pointer and applies springy
 * rotateX/rotateY perspective tilt plus a cyan glare follower. Children
 * can use .depth-1 / .depth-2 to push content forward on the Z axis.
 */
export function TiltCard({ children, className, maxTilt = 9 }: PropsWithChildren<TiltCardProps>) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 160, damping: 18 });
  const sy = useSpring(py, { stiffness: 160, damping: 18 });

  const rotateX = useTransform(sy, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(sx, [0, 1], [-maxTilt, maxTilt]);

  const glareX = useTransform(sx, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(sy, [0, 1], ["0%", "100%"]);
  const glare = useMotionTemplate`radial-gradient(340px circle at ${glareX} ${glareY}, rgba(0, 240, 255, 0.10), transparent 75%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div
      style={{ perspective: 1000 }}
      className={cn("h-full", className)}
      data-testid="tilt-card"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full w-full"
      >
        {children}
        <motion.div
          aria-hidden
          style={{ background: glare }}
          className="pointer-events-none absolute inset-0 z-10 rounded-2xl"
        />
      </motion.div>
    </div>
  );
}
