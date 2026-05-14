"use client";

import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function EdCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 800, damping: 60, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 800, damping: 60, mass: 0.4 });
  const labelRef = useRef<HTMLSpanElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('[data-cursor]');
      if (!wrapperRef.current) return;
      if (target) {
        const text = target.getAttribute('data-cursor') || '';
        if (labelRef.current) labelRef.current.textContent = text;
        wrapperRef.current.dataset.state = 'hover';
      } else {
        if (labelRef.current) labelRef.current.textContent = '';
        wrapperRef.current.dataset.state = 'idle';
      }
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, [x, y]);

  return (
    <motion.div
      ref={wrapperRef}
      data-state="idle"
      style={{ x: sx, y: sy }}
      className="ed-cursor pointer-events-none fixed left-0 top-0 z-[60] -translate-x-1/2 -translate-y-1/2"
      aria-hidden
    >
      <div className="relative flex items-center justify-center">
        <div className="h-2 w-2 rounded-full bg-ink transition-all duration-200 [div[data-state=hover]_>_div_>_&]:h-8 [div[data-state=hover]_>_div_>_&]:w-auto [div[data-state=hover]_>_div_>_&]:rounded-full" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap px-3 text-[10px] uppercase tracking-[0.18em] text-paper opacity-0 [div[data-state=hover]_>_div_>_&]:opacity-100 transition-opacity">
          <span ref={labelRef} />
        </div>
      </div>
    </motion.div>
  );
}
