"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Children, ReactNode, useRef } from "react";

export default function ParallaxWrapper({ children }: { children: ReactNode }) {
  const target = useRef<HTMLDivElement>(null);
  
  // Asumimos que el primer hijo es la capa del fondo (Hero) y el segundo es el contenido que pasa por encima
  const childArray = Children.toArray(children);
  const hero = childArray[0];
  const restOfContent = childArray.slice(1);

  // Configuramos el scroll.
  // "start start" = El progreso inicia cuando el top del contenedor toca el top de la ventana.
  // "end start" = El progreso termina cuando el bottom del contenedor toca el top de la ventana.
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start start", "end start"],
  });

  // Transformaciones de la primera capa (Hero)
  // Desciende un poco (efecto parallax), se reduce la escala y desaparece.
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  // Transformación para la segunda capa.
  // El uso de useSpring suaviza el efecto de escala.
  const scale2 = useSpring(useTransform(scrollYProgress, [0, 1], [0.95, 1]), {
    stiffness: 100,
    damping: 30,
  });

  return (
    <div ref={target} className="relative w-full bg-paper">
      {/* Capa 1: Hero */}
      <motion.div
        className="sticky top-0 z-0 origin-top w-full h-screen flex flex-col bg-paper"
        style={{
          y,
          scale,
          opacity,
        }}
      >
        {hero}
      </motion.div>

      {/* Capa 2: Resto de la página */}
      <motion.div
        className="relative z-10 w-full bg-paper rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.05)] overflow-hidden"
        style={{ 
          scale: scale2, 
          y: -1 // Previene líneas invisibles en algunos navegadores
        }}
      >
        {restOfContent}
      </motion.div>
    </div>
  );
}
