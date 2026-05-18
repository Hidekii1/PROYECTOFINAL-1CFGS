"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { jobs } from '@/data/site';

export default function CareersPreview() {
  const featured = jobs.slice(0, 5);
  return (
    <section className="relative border-b border-ink bg-ink py-20 lg:py-32 text-paper" data-testid="careers-preview-section">
      <div className="mx-auto max-w-[1500px] px-4 lg:px-8 text-center flex flex-col items-center">
        <h2 className="display-xxl text-[clamp(2.6rem,6.5vw,5.5rem)] mb-6 max-w-4xl">
          ¿Quieres desarrollar el software que gestiona la nube?
        </h2>
        <p className="text-lg text-paper/80 mb-10 leading-relaxed max-w-2xl">
          Buscamos mentes inquietas para unirse a nuestros equipos. Si te apasiona la arquitectura cloud y buscas un entorno donde tus ideas tengan impacto real, este es tu sitio.
        </p>
        <Link href="/carreras" data-cursor="Ver ofertas" className="btn-ed btn-ed--lime">
          [ Ver ofertas abiertas ]
        </Link>
      </div>
    </section>
  );
}
