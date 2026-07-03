import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

const LAYERS = [
  { label: "React", y: 1.15, color: "#3452FF", rot: 0 },
  { label: "Express / Node", y: 0, color: "#14161B", rot: Math.PI / 5 },
  { label: "PostgreSQL", y: -1.15, color: "#F5A623", rot: -Math.PI / 6 }
];

function Layer({ y, color, rot, index }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.z = rot + Math.sin(t * 0.15 + index) * 0.06;
    ref.current.position.y = y + Math.sin(t * 0.4 + index * 1.3) * 0.05;
  });

  return (
    <group ref={ref} position={[0, y, 0]}>
      <mesh rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.35, 0.012, 8, 64]} />
        <meshBasicMaterial color={color} transparent opacity={0.85} />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, 0, 0]}>
        <ringGeometry args={[0.05, 1.35, 48, 1]} />
        <meshBasicMaterial color={color} transparent opacity={0.04} side={2} />
      </mesh>
    </group>
  );
}

function Rig() {
  const group = useRef();
  useFrame((state) => {
    if (!group.current) return;
    const { pointer } = state;
    group.current.rotation.y += (pointer.x * 0.4 - group.current.rotation.y) * 0.04;
    group.current.rotation.x += (-pointer.y * 0.15 - group.current.rotation.x) * 0.04;
  });
  return (
    <group ref={group}>
      {LAYERS.map((l, i) => (
        <Layer key={l.label} y={l.y} color={l.color} rot={l.rot} index={i} />
      ))}
    </group>
  );
}

export default function StackScene() {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <Rig />
        </Suspense>
      </Canvas>
    </div>
  );
}
