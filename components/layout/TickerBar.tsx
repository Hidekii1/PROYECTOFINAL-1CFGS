"use client";

import { useState, useEffect } from "react";
import useClock from "@/hooks/useClock";

const items = [
  { k: "ESTADO", v: "SISTEMAS 100% OPERATIVOS" },
  { k: "PLATAFORMA", v: "AWS · GCP · AZURE · EDGE" },
  { k: "EQUIPO", v: "400+ CLOUDIERS" },
  { k: "MODALIDAD", v: "REMOTO · HÍBRIDO" },
  { k: "HIRING", v: "SRE · BACKEND · CLOUD ARCHITECTS" },
  { k: "SEGURIDAD", v: "CERTIFICACIÓN ISO 27001" }
];

export default function TickerBar() {
  const time = useClock();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div
      className="sticky top-0 z-40 w-full border-b border-ink bg-ink text-paper"
      data-testid="ticker-bar"
    >
      <div className="flex h-7 items-center overflow-hidden">
        {/* Left badge */}
        <div className="flex shrink-0 items-center gap-2 border-r border-paper/30 px-3 py-1">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
          </span>
          <span className="label-mono text-[10px] text-paper">LIVE</span>
        </div>
        {/* Marquee */}
        <div className="flex flex-1 overflow-hidden">
          <div className="marquee-track gap-10 px-6 py-1 whitespace-nowrap">
            {[...items, ...items, ...items].map((it, i) => (
              <span
                key={i}
                className="label-mono text-[10px] flex items-center gap-2"
              >
                <span className="opacity-60">{it.k}</span>
                <span>{it.v}</span>
                <span className="opacity-40">•</span>
              </span>
            ))}
          </div>
        </div>
        {/* Clock */}
        <div className="hidden sm:flex shrink-0 items-center gap-2 border-l border-paper/30 px-3 py-1">
          <span className="label-mono text-[10px] opacity-60">MADRID</span>
          <span className="label-mono text-[10px] text-lime tabular-nums">
            {/* Solo mostramos la hora cuando el componente está montado */}
            {isMounted ? time : "--:--:--"}
          </span>
        </div>
      </div>
    </div>
  );
}
