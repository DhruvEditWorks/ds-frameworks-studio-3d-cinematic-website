"use client";

import { Float, RoundedBox, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function HolographicRoom() {
  const roomRef = useRef<THREE.Group>(null);

  useFrame(({ mouse }) => {
    if (!roomRef.current) {
      return;
    }

    roomRef.current.rotation.y = THREE.MathUtils.lerp(
      roomRef.current.rotation.y,
      mouse.x * 0.22,
      0.05,
    );
    roomRef.current.rotation.x = THREE.MathUtils.lerp(
      roomRef.current.rotation.x,
      mouse.y * 0.1,
      0.05,
    );
  });

  return (
    <group ref={roomRef}>
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.5}>
        <RoundedBox args={[5.2, 0.3, 5.2]} radius={0.08} position={[0, -1.9, 0]}>
          <meshStandardMaterial color="#111114" metalness={0.6} roughness={0.2} />
        </RoundedBox>
      </Float>
      {[
        [-1.8, 0.4, -0.7],
        [1.7, 0.7, -0.4],
        [0, 1.25, -1.4],
      ].map((position, index) => (
        <Float key={index} speed={1 + index * 0.2} rotationIntensity={0.15} floatIntensity={0.3}>
          <mesh position={position as [number, number, number]}>
            <planeGeometry args={[1.7, 1]} />
            <meshStandardMaterial color="#f7efe4" emissive="#8e171a" emissiveIntensity={1.15} />
          </mesh>
        </Float>
      ))}
      <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.65}>
        <group position={[0.1, 0.1, 1.3]}>
          <RoundedBox args={[1.9, 1, 0.85]} radius={0.15}>
            <meshStandardMaterial color="#151515" metalness={0.8} roughness={0.15} />
          </RoundedBox>
          <mesh position={[0.98, 0.06, 0]}>
            <cylinderGeometry args={[0.24, 0.3, 0.6, 28]} />
            <meshStandardMaterial color="#ece0d1" metalness={0.65} roughness={0.24} />
          </mesh>
        </group>
      </Float>
      {[-2.1, -0.7, 0.7, 2.1].map((x) => (
        <mesh key={x} position={[x, -1.15, -1.1]} rotation={[0, 0, Math.PI / 6]}>
          <boxGeometry args={[0.06, 2.4, 0.06]} />
          <meshStandardMaterial color="#5d0f14" emissive="#b51e23" emissiveIntensity={1.6} />
        </mesh>
      ))}
    </group>
  );
}

export function StudioRoomCanvas() {
  return (
    <Canvas camera={{ position: [0, 0.2, 7.4], fov: 40 }} dpr={[1, 1.5]}>
      <color attach="background" args={["#090909"]} />
      <fog attach="fog" args={["#090909", 6, 18]} />
      <ambientLight intensity={0.55} />
      <spotLight position={[2, 6, 4]} angle={0.32} penumbra={0.9} intensity={105} color="#fff5eb" />
      <pointLight position={[-3, 2, 1]} intensity={18} color="#b11f22" />
      <pointLight position={[0, -1, 3]} intensity={10} color="#ffffff" />
      <Sparkles count={100} scale={[10, 6, 10]} size={2.2} speed={0.2} color="#ff3b3b" />
      <HolographicRoom />
    </Canvas>
  );
}
