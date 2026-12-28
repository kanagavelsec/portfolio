"use client";

import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { CyberGlobeFallback } from "@/visualizations/CyberGlobeFallback";

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function GlobeScene({ mouseOffset }: { mouseOffset: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const nodePositions = useMemo(() => {
    const pts: [number, number, number][] = [];
    const radius = 1.56;
    const count = 42;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      pts.push([
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius,
      ]);
    }
    return pts;
  }, []);

  const particleGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(nodePositions.flat());
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geom;
  }, [nodePositions]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        mouseOffset.y * 0.22,
        0.06
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -mouseOffset.x * 0.14,
        0.06
      );
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = state.clock.elapsedTime * 0.28;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={1.8} color="#38BDF8" />
      <pointLight position={[-5, -4, 3]} intensity={1.1} color="#22D3EE" />

      <group ref={groupRef}>
        <mesh>
          <sphereGeometry args={[1.42, 32, 32]} />
          <meshStandardMaterial
            color="#061426"
            roughness={0.7}
            metalness={0.3}
            transparent
            opacity={0.92}
          />
        </mesh>

        <mesh>
          <icosahedronGeometry args={[1.52, 3]} />
          <meshBasicMaterial
            color="#38BDF8"
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>

        <mesh>
          <sphereGeometry args={[1.55, 24, 16]} />
          <meshBasicMaterial
            color="#7DD3FC"
            wireframe
            transparent
            opacity={0.14}
          />
        </mesh>

        <points geometry={particleGeometry}>
          <pointsMaterial
            color="#22D3EE"
            size={0.075}
            sizeAttenuation
            transparent
            opacity={0.95}
          />
        </points>

        {nodePositions.slice(0, 8).map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.042, 10, 10]} />
            <meshBasicMaterial color={idx % 2 === 0 ? "#F0F9FF" : "#38BDF8"} />
          </mesh>
        ))}
      </group>

      <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.35, 0]}>
        <torusGeometry args={[2.02, 0.012, 12, 96]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.45} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-Math.PI / 3.2, -0.4, 0]}>
        <torusGeometry args={[2.28, 0.008, 12, 96]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.3} />
      </mesh>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.55}
      />
    </>
  );
}

export function CyberGlobe({
  mouseOffset,
}: {
  mouseOffset: { x: number; y: number };
}) {
  const reducedMotion = useReducedMotion();
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isDesktopOrTablet = window.innerWidth >= 640;
    if (!isDesktopOrTablet || reducedMotion) {
      setCanRender3D(false);
      return;
    }
    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
      setCanRender3D(Boolean(gl));
    } catch {
      setCanRender3D(false);
    }
  }, [reducedMotion]);

  if (!canRender3D) {
    return <CyberGlobeFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<CyberGlobeFallback />}>
      <div className="h-full w-full cursor-grab active:cursor-grabbing">
        <Canvas
          camera={{ position: [0, 0, 5.1], fov: 42 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <GlobeScene mouseOffset={mouseOffset} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
