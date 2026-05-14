"use client";

import Link from "next/link";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter, FaGithub, FaYoutube } from "react-icons/fa6";
import { LuArrowUpRight } from "react-icons/lu";
import { company, navLinks, offices } from "@/data/site";
import useClock from "@/hooks/useClock";

export default function Footer() {
  const t = useClock();
  return (
    <footer
      className="relative mt-24 border-t border-ink bg-ink text-paper"
      data-testid="footer"
    >
      <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
        {/* Top: massive wordmark */}
        <div className="border-b border-paper/15 py-12">
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-display text-[clamp(3rem,12vw,11rem)] leading-[0.85] tracking-tightest">
              Cloudium<span className="italic text-lime">.</span>
            </h2>
            <div className="hidden sm:block text-right">
              <div className="label-mono text-paper/60">SEDE CENTRAL</div>
              <div className="font-display text-2xl">Madrid</div>
              <div className="label-mono text-lime">{t}</div>
            </div>
          </div>
        </div>

        {/* Mid: columns */}
        <div className="grid gap-10 border-b border-paper/15 py-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="label-mono text-paper/60">— Manifiesto</div>
            <p className="mt-3 font-display text-2xl leading-snug text-paper">
              Creemos que la nube empresarial debe ser{" "}
              <em className="italic">comprensible</em>,
              <em className="italic"> auditable</em> y
              <em className="italic"> humana</em>. Por eso construimos software
              desde 2017.
            </p>
          </div>
          <div>
            <div className="label-mono text-paper/60">— Navegación</div>
            <ul className="mt-3 space-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link href={l.to} className="ed-link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label-mono text-paper/60">— Sedes</div>
            <ul className="mt-3 space-y-2 text-sm">
              {offices.map((o) => (
                <li key={o.id} className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5"
                    style={{ background: o.color }}
                  />
                  {o.city}
                  {o.id === "madrid" && (
                    <span className="label-mono text-paper/40">· HQ</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="flex flex-col items-start justify-between gap-6 py-8 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <a href={`mailto:${company.email}`} className="ed-link">
              {company.email}
            </a>
            <span className="text-paper/40">·</span>
            <span>{company.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            {[
              { Icon: FaLinkedin, href: company.social.linkedin },
              { Icon: FaXTwitter, href: company.social.twitter },
              { Icon: FaGithub, href: company.social.github },
              { Icon: FaYoutube, href: company.social.youtube },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                data-cursor="Visitar"
                className="flex h-9 w-9 items-center justify-center border border-paper/30 hover:bg-lime hover:text-ink hover:border-lime transition"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3 label-mono text-paper/50">
            <span>© {new Date().getFullYear()} · Cloudium Labs S.L.</span>
          </div>
        </div>
      </div>

      {/* Massive sign-off */}
      <div className="border-t border-paper/15 overflow-hidden">
        <div className="marquee-track marquee-track-fast gap-12 py-4 label-mono text-paper/40 whitespace-nowrap">
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} className="flex items-center gap-3">
              CONSTRUYENDO LA NUBE EMPRESARIAL ESPAÑOLA
              <LuArrowUpRight size={12} />
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
