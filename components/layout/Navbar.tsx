"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { LuMenu, LuX } from "react-icons/lu";
import { navLinks } from "@/data/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-7 z-30 w-full border-b border-ink transition-colors ${
        scrolled ? "bg-paper/90 backdrop-blur-md" : "bg-paper"
      }`}
      data-testid="navbar"
    >
      <div className="mx-auto flex max-w-[1500px] items-stretch justify-between px-4 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 border-r border-ink/15 pr-5"
          data-cursor="Inicio"
          data-testid="logo-link"
        >
          <div className="relative flex h-7 w-7 items-center justify-center bg-ink text-lime">
            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17 19h-9a4 4 0 1 1 .6-7.96A6 6 0 0 1 20 13a4 4 0 0 1-3 6Z" />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-[1.35rem] tracking-tight">
              Cloudium
            </span>
            <span className="label-mono mt-0.5 text-ink/60">
              LABS · EST. 2017
            </span>
          </div>
        </Link>

        {/* Nav */}
        <nav className="hidden items-stretch md:flex">
          {navLinks.map((l, i) => {
            const isActive =
              l.to === "/" ? pathname === "/" : pathname.startsWith(l.to);
            return (
              <Link
                key={l.to}
                href={l.to}
                data-cursor={l.label}
                data-testid={`nav-${l.to.replace("/", "") || "home"}`}
                className={`group relative flex items-center gap-2 border-l border-ink/15 px-5 text-sm transition-colors ${
                  isActive ? "bg-ink text-paper" : "text-ink hover:bg-lime"
                }`}
              >
                <span className="label-mono opacity-60">0{i + 1}</span>
                <span className="text-[0.95rem]">{l.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-stretch border-l border-ink/15">
          <Link
            href="/login"
            data-cursor="Acceso Intranet"
            className="flex items-center gap-2 bg-cobalt px-5 text-sm font-medium text-white transition hover:bg-ink"
            data-testid="cta-nav-login"
          >
            [ Acceso Intranet ]
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex items-center justify-center border-l border-ink/15 px-4"
          aria-label="Menú"
          data-testid="nav-toggle"
        >
          {open ? <LuX size={20} /> : <LuMenu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-ink bg-paper"
            data-testid="mobile-menu"
          >
            <div className="flex flex-col">
              {navLinks.map((l, i) => {
                const isActive =
                  l.to === "/" ? pathname === "/" : pathname.startsWith(l.to);
                return (
                  <Link
                    key={l.to}
                    href={l.to}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 border-b border-ink/15 px-5 py-4 ${
                      isActive ? "bg-ink text-paper" : ""
                    }`}
                    data-testid={`mobile-nav-${l.to.replace("/", "") || "home"}`}
                  >
                    <span className="label-mono opacity-60">0{i + 1}</span>
                    <span className="text-base">{l.label}</span>
                  </Link>
                );
              })}
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 bg-cobalt px-5 py-4 text-white"
              >
                [ Acceso Intranet ]
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
