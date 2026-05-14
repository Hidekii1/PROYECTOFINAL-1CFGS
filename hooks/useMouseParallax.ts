"use client";

import { useEffect, useRef, useState } from 'react';

// Returns a smoothed mouse position normalized to [-1, 1] within the viewport.
export default function useMouseParallax(strength = 1) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const raf = useRef(0);

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      target.current = { x: x * strength, y: y * strength };
    };
    const loop = () => {
      setPos((p) => ({
        x: p.x + (target.current.x - p.x) * 0.06,
        y: p.y + (target.current.y - p.y) * 0.06,
      }));
      raf.current = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', handle);
    raf.current = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('mousemove', handle);
      cancelAnimationFrame(raf.current);
    };
  }, [strength]);

  return pos;
}
