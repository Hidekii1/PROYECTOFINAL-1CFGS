"use client";

import { motion } from "framer-motion";

// Definimos las animaciones para cada columna (escalón)
// - initial: Estado inicial cuando la nueva página entra. Empieza cubriendo la pantalla (viniendo de la animación de exit).
// - animate: Anima la columna hacia abajo para revelar el contenido de la nueva página.
// - exit: Cuando la página actual sale, las columnas bajan desde arriba (-100%) a cubrir la pantalla (0%).
const stairAnimation = {
  initial: {
    top: "0%",
  },
  animate: {
    top: "100%",
  },
  exit: {
    top: ["-100%", "0%"],
  },
};

// Función para calcular el delay inverso
// Queremos que el efecto sea escalonado (staggered). 
const reverseIndex = (index: number) => {
  const totalSteps = 5;
  return totalSteps - index - 1; // Para que caigan en orden inverso o de izquierda a derecha
};

export default function Stairs() {
  return (
    <>
      {/* Renderizamos 5 columnas (20% de ancho cada una) */}
      {[...Array(5)].map((_, index) => (
        <motion.div
          key={index}
          variants={stairAnimation}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{
            duration: 0.4,
            ease: "easeInOut",
            delay: reverseIndex(index) * 0.1, // El retraso crea el efecto Staircase
          }}
          className="h-screen w-1/5 bg-zinc-950 fixed top-0 z-[9999]"
          style={{ left: `${index * 20}%` }}
        />
      ))}
    </>
  );
}
