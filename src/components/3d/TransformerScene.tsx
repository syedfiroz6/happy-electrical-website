
"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Float, OrbitControls } from "@react-three/drei";

function Transformer() {
  return (
    <group rotation={[0, -0.35, 0]} scale={1.15}>
      {/* Main transformer tank */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[2.5, 2, 1.35]} />
        <meshStandardMaterial color="#b5c2ce" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Front panel */}
      <mesh position={[0, 0, 0.69]}>
        <boxGeometry args={[2.2, 1.7, 0.035]} />
        <meshStandardMaterial color="#263b50" metalness={0.65} roughness={0.35} />
      </mesh>

      {/* Radiator fins */}
      {Array.from({ length: 13 }).map((_, i) => (
        <mesh key={i} position={[-1.05 + i * 0.175, 0, 0.78]} castShadow>
          <boxGeometry args={[0.055, 1.65, 0.16]} />
          <meshStandardMaterial color="#8295a7" metalness={0.85} roughness={0.28} />
        </mesh>
      ))}

      {/* Top cover */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <boxGeometry args={[2.65, 0.13, 1.5]} />
        <meshStandardMaterial color="#d2dce5" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Insulator bushings */}
      {[-0.7, 0, 0.7].map((x, i) => (
        <group key={i} position={[x, 1.35, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.13, 0.18, 0.55, 24]} />
            <meshStandardMaterial color="#d9e2e9" roughness={0.25} />
          </mesh>
          {Array.from({ length: 4 }).map((_, j) => (
            <mesh key={j} position={[0, -0.18 + j * 0.12, 0]}>
              <cylinderGeometry args={[0.23, 0.23, 0.045, 24]} />
              <meshStandardMaterial color="#aab8c6" metalness={0.45} roughness={0.3} />
            </mesh>
          ))}
          <mesh position={[0, 0.32, 0]}>
            <cylinderGeometry args={[0.035, 0.035, 0.25, 16]} />
            <meshStandardMaterial color="#d7e2ec" metalness={0.7} />
          </mesh>
        </group>
      ))}

      {/* Side radiator panels */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 1.35, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.18, 1.55, 0.95]} />
            <meshStandardMaterial color="#8398aa" metalness={0.8} roughness={0.3} />
          </mesh>
          {Array.from({ length: 7 }).map((_, i) => (
            <mesh key={i} position={[side * 0.11, -0.65 + i * 0.21, 0]}>
              <boxGeometry args={[0.12, 0.045, 1.08]} />
              <meshStandardMaterial color="#c0ccd6" metalness={0.75} roughness={0.3} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Base supports */}
      {[-0.85, 0.85].map((x) => (
        <mesh key={x} position={[x, -1.15, 0]} castShadow>
          <boxGeometry args={[0.22, 0.25, 1.5]} />
          <meshStandardMaterial color="#526477" metalness={0.8} />
        </mesh>
      ))}

      {/* Front details */}
      <mesh position={[0.75, 0.45, 0.72]}>
        <boxGeometry args={[0.42, 0.3, 0.05]} />
        <meshStandardMaterial color="#172a3d" metalness={0.5} />
      </mesh>
      <mesh position={[0.75, 0.45, 0.76]}>
        <boxGeometry args={[0.3, 0.16, 0.02]} />
        <meshStandardMaterial color="#65b4ff" emissive="#1769ad" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

export default function TransformerScene() {
  return (
    <div className="transformer-canvas">
      <Canvas
        camera={{ position: [4.5, 3.1, 5.5], fov: 36 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 7, 5]} intensity={2.4} castShadow />
        <pointLight position={[-4, 2, -3]} color="#268cff" intensity={35} />
        <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.12}>
          <Transformer />
        </Float>
        <Environment preset="city" />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 2}
          autoRotate
          autoRotateSpeed={0.45}
        />
      </Canvas>
    </div>
  );
}
