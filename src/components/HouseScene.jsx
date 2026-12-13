import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";

const C = { forest: "#263D30", sage: "#A8B99F", mist: "#E4EADD", sand: "#EAE5D9", olive: "#7D9275", glass: "#cfe0d6" };

function House({ pointer, still }) {
  const group = useRef(null);
  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const targetY = -0.55 + pointer.current.x * 0.5 + (still ? 0 : Math.sin(t * 0.5) * 0.12);
    const targetX = 0.18 - pointer.current.y * 0.25;
    g.rotation.y += (targetY - g.rotation.y) * 0.06;
    g.rotation.x += (targetX - g.rotation.x) * 0.06;
    g.position.y = still ? 0 : Math.sin(t * 1.1) * 0.08;
  });

  return (
    <group ref={group} scale={0.95}>
      {/* ground slab */}
      <mesh position={[0, -0.72, 0]}>
        <cylinderGeometry args={[1.75, 1.85, 0.16, 48]} />
        <meshStandardMaterial color={C.mist} roughness={0.9} />
      </mesh>
      <mesh position={[0, -0.62, 0]}>
        <cylinderGeometry args={[1.5, 1.5, 0.05, 48]} />
        <meshStandardMaterial color={C.sage} roughness={0.9} />
      </mesh>

      {/* main lower volume */}
      <mesh position={[-0.2, -0.2, 0]}>
        <boxGeometry args={[1.9, 0.8, 1.2]} />
        <meshStandardMaterial color={C.sand} roughness={0.8} />
      </mesh>
      {/* upper volume */}
      <mesh position={[0.25, 0.5, 0]}>
        <boxGeometry args={[1.2, 0.62, 1.05]} />
        <meshStandardMaterial color={C.forest} roughness={0.7} />
      </mesh>
      {/* roof slabs */}
      <mesh position={[-0.2, 0.22, 0]}>
        <boxGeometry args={[2.1, 0.07, 1.4]} />
        <meshStandardMaterial color={C.olive} roughness={0.6} />
      </mesh>
      <mesh position={[0.25, 0.86, 0]}>
        <boxGeometry args={[1.45, 0.07, 1.3]} />
        <meshStandardMaterial color={C.sage} roughness={0.6} />
      </mesh>
      {/* windows */}
      <mesh position={[-0.55, -0.15, 0.61]}>
        <boxGeometry args={[0.7, 0.45, 0.02]} />
        <meshStandardMaterial color={C.glass} roughness={0.15} metalness={0.2} />
      </mesh>
      <mesh position={[0.35, -0.3, 0.61]}>
        <boxGeometry args={[0.32, 0.5, 0.02]} />
        <meshStandardMaterial color={C.forest} roughness={0.5} />
      </mesh>
      <mesh position={[0.25, 0.5, 0.54]}>
        <boxGeometry args={[0.85, 0.34, 0.02]} />
        <meshStandardMaterial color={C.glass} roughness={0.15} metalness={0.2} emissive="#f7e9c4" emissiveIntensity={0.18} />
      </mesh>

      {/* trees */}
      {[
        [1.25, -0.3, 0.4, 1],
        [1.0, -0.4, -0.5, 0.7],
      ].map(([x, y, z, s], i) => (
        <group key={i} position={[x, y, z]} scale={s}>
          <mesh position={[0, -0.15, 0]}>
            <cylinderGeometry args={[0.05, 0.07, 0.3, 8]} />
            <meshStandardMaterial color="#6b5a45" />
          </mesh>
          <mesh position={[0, 0.2, 0]}>
            <coneGeometry args={[0.3, 0.7, 8]} />
            <meshStandardMaterial color={C.olive} roughness={0.9} flatShading />
          </mesh>
          <mesh position={[0, 0.55, 0]}>
            <coneGeometry args={[0.22, 0.5, 8]} />
            <meshStandardMaterial color={C.sage} roughness={0.9} flatShading />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function HouseScene() {
  const reduce = useReducedMotion();
  const wrap = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    const move = (e) => {
      pointer.current = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 };
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div ref={wrap} className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.2, 5.2], fov: 34 }}
        frameloop={visible && !reduce ? "always" : "demand"}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={1.05} />
        <directionalLight position={[3, 4, 3]} intensity={2.2} />
        <directionalLight position={[-3, 2, -2]} intensity={0.6} color="#e4eadd" />
        <House pointer={pointer} still={!!reduce} />
      </Canvas>
    </div>
  );
}
