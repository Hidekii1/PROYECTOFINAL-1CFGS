"use client";

import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import useReducedMotion from '@/hooks/useReducedMotion';
import SceneContent from './SceneContent';

export default function HeroCanvas() {
  const pointer = useRef({ x: 0, y: 0 });
  const reduced = useReducedMotion();

  const handlePointer = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointer.current = {
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    };
  };

  if (reduced) {
    return (
      <div className="absolute inset-0 overflow-hidden bp-grid" />
    );
  }

  return (
    <div
      className="absolute inset-0"
      onMouseMove={handlePointer}
      data-testid="hero-3d-canvas"
      data-cursor="Muéveme"
    >
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0.4, 11], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <SceneContent pointer={pointer} />
      </Canvas>
    </div>
  );
}
