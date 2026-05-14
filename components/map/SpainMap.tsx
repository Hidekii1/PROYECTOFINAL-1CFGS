"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { offices } from "@/data/site";
import { FiArrowUpRight } from "react-icons/fi";

// Stylized blueprint of Spain in 0 0 1000 800 viewBox.
const SPAIN_PATH =
  "M 220 320 Q 200 280 240 250 Q 270 220 320 215 Q 360 200 410 195 Q 470 170 520 175 Q 580 175 620 200 Q 680 210 720 235 Q 770 248 810 270 Q 860 295 870 340 Q 880 380 855 415 Q 855 460 820 495 Q 790 530 740 555 Q 690 590 620 605 Q 550 625 470 620 Q 400 615 340 595 Q 280 575 240 540 Q 210 500 215 460 Q 205 420 210 380 Q 215 350 220 320 Z";
const BALEARES =
  "M 850 450 Q 858 442 868 448 Q 878 452 875 462 Q 872 470 862 470 Q 850 470 850 450 Z M 890 470 Q 898 462 906 468 Q 912 476 904 482 Q 894 484 890 470 Z";

export default function SpainMap({
  height = "h-[560px]",
}: {
  height?: string;
}) {
  const [active, setActive] = useState("madrid");
  const activeOffice = offices.find((o) => o.id === active)!;
  const madrid = offices.find((m) => m.id === "madrid")!;

  return (
    <div
      className={`relative w-full ${height} border border-ink bg-cream overflow-hidden`}
      data-testid="spain-map"
    >
      {/* Blueprint grid */}
      <div className="absolute inset-0 bp-grid opacity-90" />

      {/* Corner registration marks */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        <g stroke="#0B0B10" strokeWidth="0.4" fill="none">
          <path d="M0 4 L4 4 L4 0" />
          <path d="M100 4 L96 4 L96 0" />
          <path d="M0 96 L4 96 L4 100" />
          <path d="M100 96 L96 96 L96 100" />
        </g>
      </svg>

      {/* Title & legend strip */}
      <div className="absolute left-4 top-4 right-4 flex items-start justify-between">
        <div>
          <div className="label-mono text-ink/60">FIG. 02</div>
          <div className="mt-1 font-display text-2xl">
            Mapa operativo · España
          </div>
        </div>
        <div className="text-right">
          <div className="label-mono text-ink/60">ESCALA</div>
          <div className="label-mono">1:850 000</div>
        </div>
      </div>

      <svg
        viewBox="0 0 1000 800"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <pattern
            id="hatch"
            patternUnits="userSpaceOnUse"
            width="6"
            height="6"
            patternTransform="rotate(45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="6"
              stroke="#1F2BF7"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>

        {/* Spain outline */}
        <motion.path
          d={SPAIN_PATH}
          fill="url(#hatch)"
          stroke="#0B0B10"
          strokeWidth="2.2"
          fillOpacity="0.35"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />
        <motion.path
          d={BALEARES}
          fill="url(#hatch)"
          stroke="#0B0B10"
          strokeWidth="2"
          fillOpacity="0.35"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        />

        {/* Connection lines from Madrid */}
        {offices
          .filter((o) => o.id !== "madrid")
          .map((o, i) => (
            <motion.line
              key={o.id}
              x1={madrid.pos.x}
              y1={madrid.pos.y}
              x2={o.pos.x}
              y2={o.pos.y}
              stroke="#0B0B10"
              strokeWidth="1"
              strokeDasharray="5 5"
              strokeOpacity={active === o.id ? 1 : 0.35}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.6 + i * 0.12, duration: 0.9 }}
            />
          ))}

        {/* Markers */}
        {offices.map((o) => {
          const isActive = active === o.id;
          return (
            <g
              key={o.id}
              transform={`translate(${o.pos.x}, ${o.pos.y})`}
              onMouseEnter={() => setActive(o.id)}
              onClick={() => setActive(o.id)}
              onKeyDown={(e) =>
                (e.key === "Enter" || e.key === " ") && setActive(o.id)
              }
              tabIndex={0}
              role="button"
              aria-label={`Ver oficina de ${o.city}`}
              data-cursor={o.city}
              style={{ cursor: "pointer" }}
              data-testid={`marker-${o.id}`}
            >
              {/* Crosshair */}
              <line
                x1="-16"
                y1="0"
                x2="-7"
                y2="0"
                stroke="#0B0B10"
                strokeWidth="1"
              />
              <line
                x1="7"
                y1="0"
                x2="16"
                y2="0"
                stroke="#0B0B10"
                strokeWidth="1"
              />
              <line
                x1="0"
                y1="-16"
                x2="0"
                y2="-7"
                stroke="#0B0B10"
                strokeWidth="1"
              />
              <line
                x1="0"
                y1="7"
                x2="0"
                y2="16"
                stroke="#0B0B10"
                strokeWidth="1"
              />
              {/* Pulse */}
              {isActive && (
                <circle r="6" fill="none" stroke="#1F2BF7" strokeWidth="1">
                  <animate
                    attributeName="r"
                    values="6;26;6"
                    dur="2.2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.9;0;0.9"
                    dur="2.2s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}
              <circle
                r={isActive ? 8 : 6}
                fill={isActive ? "#1F2BF7" : "#0B0B10"}
                style={{ transition: "r 0.2s ease, fill 0.2s ease" }}
              />
              <circle r="2.5" fill="#F1ECE0" />
              {/* Label */}
              <g
                transform={`translate(${o.id === "sevilla" ? -10 : 16}, ${o.id === "bilbao" ? -10 : 6})`}
              >
                <text
                  textAnchor={o.id === "sevilla" ? "end" : "start"}
                  className="fill-ink font-display"
                  style={{ fontSize: 18, fontWeight: 400, letterSpacing: -0.4 }}
                >
                  {o.city}
                </text>
                {o.id === "madrid" && (
                  <text
                    y={18}
                    className="fill-cobalt"
                    style={{
                      fontSize: 9,
                      letterSpacing: "0.2em",
                      fontFamily: "JetBrains Mono",
                    }}
                  >
                    SEDE CENTRAL
                  </text>
                )}
              </g>
            </g>
          );
        })}
      </svg>

      {/* City chips */}
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {offices.map((o) => (
            <button
              key={o.id}
              onClick={() => setActive(o.id)}
              onMouseEnter={() => setActive(o.id)}
              className={`label-mono border border-ink px-2.5 py-1 transition ${
                active === o.id ? "bg-ink text-paper" : "bg-paper hover:bg-lime"
              }`}
              data-testid={`chip-${o.id}`}
              data-cursor={o.city}
            >
              {o.city}
            </button>
          ))}
        </div>
        {/* Detail card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeOffice.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="w-full max-w-md border border-ink bg-paper p-5"
            data-testid={`office-card-${activeOffice.id}`}
          >
            <div className="flex items-baseline justify-between">
              <div>
                <div className="label-mono text-ink/60">
                  {activeOffice.role}
                </div>
                <div className="font-display text-3xl leading-tight">
                  {activeOffice.city}
                </div>
              </div>
              <div className="label-mono text-cobalt">
                {activeOffice.headcount} pers.
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink/80">
              {activeOffice.highlight}
            </p>
            <div className="mt-3 flex items-center justify-between text-xs text-ink/70">
              <span>{activeOffice.address}</span>
              <a
                href={`https://www.google.com/maps/search/${encodeURIComponent(activeOffice.address)}`}
                target="_blank"
                rel="noreferrer"
                className="ed-link inline-flex items-center gap-1"
              >
                Cómo llegar <FiArrowUpRight size={11} />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
