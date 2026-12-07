"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function GlobeAndCompass() {
  const globeGroupRef = useRef<THREE.Group>(null);
  const needleGroupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (globeGroupRef.current) {
      globeGroupRef.current.rotation.y += delta * 0.2;
    }
    if (needleGroupRef.current) {
      // Subtle float animation
      needleGroupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.8) * 0.15;
    }
  });

  return (
    <group>
      {/* Outer Wireframe Globe */}
      <group ref={globeGroupRef}>
        <mesh>
          <sphereGeometry args={[2.2, 32, 32]} />
          <meshStandardMaterial
            color="#0F2347"
            roughness={0.2}
            metalness={0.8}
            wireframe={true}
            transparent={true}
            opacity={0.35}
          />
        </mesh>

        {/* Inner Solid Core */}
        <mesh>
          <sphereGeometry args={[1.9, 32, 32]} />
          <meshStandardMaterial
            color="#0F2347"
            roughness={0.4}
            metalness={0.6}
            transparent={true}
            opacity={0.15}
          />
        </mesh>

        {/* Orbital Gold Rings */}
        <mesh rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[2.4, 0.02, 16, 100]} />
          <meshStandardMaterial color="#C9A227" roughness={0.1} metalness={0.9} emissive="#C9A227" emissiveIntensity={0.2} />
        </mesh>
        <mesh rotation={[-Math.PI / 3, Math.PI / 6, 0]}>
          <torusGeometry args={[2.5, 0.015, 16, 100]} />
          <meshStandardMaterial color="#C9A227" roughness={0.1} metalness={0.9} transparent opacity={0.6} />
        </mesh>
      </group>

      {/* Center Floating Compass Needle */}
      <group ref={needleGroupRef}>
        {/* Gold Tip (North) */}
        <mesh position={[0, 0.9, 0]}>
          <coneGeometry args={[0.22, 1.4, 4]} />
          <meshStandardMaterial color="#C9A227" roughness={0.2} metalness={0.9} emissive="#C9A227" emissiveIntensity={0.3} />
        </mesh>

        {/* Navy Base (South) */}
        <mesh position={[0, -0.9, 0]} rotation={[0, 0, Math.PI]}>
          <coneGeometry args={[0.22, 1.4, 4]} />
          <meshStandardMaterial color="#0F2347" roughness={0.3} metalness={0.7} />
        </mesh>

        {/* Pivot Ring */}
        <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.3, 0.05, 16, 32]} />
          <meshStandardMaterial color="#C9A227" roughness={0.1} metalness={0.9} />
        </mesh>
      </group>
    </group>
  );
}

export default function Hero3DGlobe() {
  return (
    <div className="w-full h-[320px] sm:h-[400px] relative flex items-center justify-center">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        style={{ background: "transparent" }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
        <directionalLight position={[-10, -10, -10]} intensity={0.5} color="#C9A227" />
        <pointLight position={[0, 2, 3]} intensity={1} color="#C9A227" />
        
        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
          <GlobeAndCompass />
        </Float>
        
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}
