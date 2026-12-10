import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, Sparkles } from "@react-three/drei";
import { Suspense, useRef } from "react";
import { MathUtils, type Group, type Mesh } from "three";

function PulseCore() {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    const s = 0.34 + Math.sin(state.clock.elapsedTime * 2.2) * 0.06;
    ref.current?.scale.setScalar(s);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1, 24, 24]} />
      <meshBasicMaterial color="#00F0FF" transparent opacity={0.9} />
    </mesh>
  );
}

function ReactorCore() {
  const group = useRef<Group>(null);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.12;
    g.rotation.x = MathUtils.lerp(g.rotation.x, -state.pointer.y * 0.35, 0.05);
    g.rotation.z = MathUtils.lerp(g.rotation.z, state.pointer.x * 0.18, 0.05);
  });

  return (
    <group ref={group}>
      {/* Outer holographic wireframe shell */}
      <mesh scale={1.95}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#00F0FF" wireframe transparent opacity={0.18} />
      </mesh>

      {/* Mid indigo lattice */}
      <mesh scale={1.45}>
        <icosahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#6366F1" wireframe transparent opacity={0.5} />
      </mesh>

      {/* Glass core + edge glow + pulsing heart */}
      <Float speed={2.2} rotationIntensity={0.9} floatIntensity={1.1}>
        <mesh>
          <icosahedronGeometry args={[0.85, 1]} />
          <meshStandardMaterial
            color="#141A26"
            metalness={0.85}
            roughness={0.18}
            envMapIntensity={1.6}
            transparent
            opacity={0.94}
          />
        </mesh>
        <mesh scale={1.02}>
          <icosahedronGeometry args={[0.85, 1]} />
          <meshBasicMaterial color="#00F0FF" wireframe transparent opacity={0.35} />
        </mesh>
        <PulseCore />
      </Float>

      {/* Cyber dust */}
      <Sparkles count={140} scale={7} size={2.2} speed={0.35} color="#67E8F9" opacity={0.6} />
    </group>
  );
}

export function HeroThree() {
  return (
    <div className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 lg:block w-[36%] h-[460px]">
      <Canvas camera={{ position: [0, 0, 4.4], fov: 40 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[2, 3, 2]} intensity={1.4} />
        <Suspense fallback={null}>
          <ReactorCore />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
