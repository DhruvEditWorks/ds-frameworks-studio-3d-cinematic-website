"use client";

import { Float, MeshReflectorMaterial, RoundedBox, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function FilmStrip({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.3} rotationIntensity={0.4} floatIntensity={0.6}>
      <group position={position} rotation={[0.2, 0.5, -0.18]}>
        <RoundedBox args={[2.4, 0.62, 0.08]} radius={0.08}>
          <meshStandardMaterial color="#ddd4c4" metalness={0.35} roughness={0.25} />
        </RoundedBox>
        {[-0.84, -0.28, 0.28, 0.84].map((x) => (
          <mesh key={x} position={[x, 0, 0.055]}>
            <boxGeometry args={[0.24, 0.38, 0.01]} />
            <meshStandardMaterial color="#151515" />
          </mesh>
        ))}
        {[-1, -0.5, 0, 0.5, 1].map((x) => (
          <group key={x}>
            <mesh position={[x, 0.26, 0.055]}>
              <boxGeometry args={[0.13, 0.07, 0.01]} />
              <meshStandardMaterial color="#090909" />
            </mesh>
            <mesh position={[x, -0.26, 0.055]}>
              <boxGeometry args={[0.13, 0.07, 0.01]} />
              <meshStandardMaterial color="#090909" />
            </mesh>
          </group>
        ))}
      </group>
    </Float>
  );
}

function CameraRig({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.7}>
      <group position={position}>
        <RoundedBox args={[1.5, 0.9, 0.7]} radius={0.15}>
          <meshStandardMaterial color="#131313" metalness={0.75} roughness={0.2} />
        </RoundedBox>
        <mesh position={[0.82, 0.04, 0]}>
          <cylinderGeometry args={[0.24, 0.3, 0.55, 32]} />
          <meshStandardMaterial color="#e9e4d7" metalness={0.6} roughness={0.22} />
        </mesh>
        <mesh position={[-0.74, 0.52, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.55, 16]} />
          <meshStandardMaterial color="#3d0f11" emissive="#9a1a1e" emissiveIntensity={1.25} />
        </mesh>
      </group>
    </Float>
  );
}

function HaloOrb() {
  return (
    <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.4}>
      <mesh position={[0.3, 0.7, -1.8]}>
        <sphereGeometry args={[0.72, 48, 48]} />
        <meshStandardMaterial
          color="#ebded4"
          emissive="#97171b"
          emissiveIntensity={1.5}
          metalness={0.4}
          roughness={0.08}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ mouse, clock }) => {
    if (!groupRef.current) {
      return;
    }

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mouse.x * 0.16,
      0.04,
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -mouse.y * 0.12,
      0.04,
    );
    groupRef.current.position.y = Math.sin(clock.elapsedTime * 0.35) * 0.12;
  });

  return (
    <>
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 7, 22]} />
      <ambientLight intensity={0.6} />
      <spotLight
        position={[4, 7, 5]}
        angle={0.35}
        penumbra={0.8}
        intensity={120}
        color="#fff5ea"
      />
      <pointLight position={[-4, 2, 2]} intensity={35} color="#8f1519" />
      <pointLight position={[2, -1, -2]} intensity={15} color="#ffffff" />
      <Sparkles count={140} scale={[14, 8, 12]} size={2.4} speed={0.25} color="#d42d30" />
      <group ref={groupRef}>
        <FilmStrip position={[-2.7, 1.4, 0.6]} />
        <FilmStrip position={[2.4, -0.2, -0.3]} />
        <CameraRig position={[2.9, 1.8, -0.8]} />
        <CameraRig position={[-2.6, -1.2, -1.4]} />
        <HaloOrb />
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 0]}>
        <planeGeometry args={[30, 30]} />
        <MeshReflectorMaterial
          blur={[300, 80]}
          resolution={1024}
          mixBlur={1}
          mixStrength={28}
          mirror={0.75}
          color="#0b0b0d"
          roughness={0.3}
        />
      </mesh>
    </>
  );
}

export function HeroCanvas() {
  return (
    <Canvas
      className="h-full w-full"
      camera={{ position: [0, 0, 8], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <Scene />
    </Canvas>
  );
}
