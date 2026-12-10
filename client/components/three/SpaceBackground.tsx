import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { MathUtils, type Points } from "three";

const pointer = { x: 0, y: 0 };

function StarLayer({
  count,
  radius,
  size,
  color,
  speed,
}: {
  count: number;
  radius: [number, number];
  size: number;
  color: string;
  speed: number;
}) {
  const ref = useRef<Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = radius[0] + Math.random() * (radius[1] - radius[0]);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count, radius]);

  useFrame((_, delta) => {
    const p = ref.current;
    if (!p) return;
    const scroll = window.scrollY * 0.00035 * speed;
    p.rotation.y += delta * 0.012 * speed;
    p.rotation.x = MathUtils.lerp(p.rotation.x, scroll + pointer.y * 0.06, 0.04);
    p.rotation.z = MathUtils.lerp(p.rotation.z, pointer.x * 0.04, 0.04);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={color}
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Fixed, non-interactive starfield rendered behind every page. Drifts with
 * scroll position and leans toward the pointer for a layered parallax feel.
 */
export function SpaceBackground() {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  const near = useMemo<[number, number]>(() => [4, 10], []);
  const far = useMemo<[number, number]>(() => [10, 22], []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 1], fov: 75 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
      >
        <StarLayer count={isMobile ? 450 : 1100} radius={far} size={0.05} color="#9BE7FF" speed={0.6} />
        <StarLayer count={isMobile ? 160 : 380} radius={near} size={0.045} color="#A5B4FC" speed={1.4} />
      </Canvas>
    </div>
  );
}
