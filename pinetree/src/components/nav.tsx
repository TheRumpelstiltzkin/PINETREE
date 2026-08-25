"use client";

import { Infinity as InfinityIcon } from "lucide-react";

const LINKS = [
  { href: "#catalog", label: "Asset classes" },
  { href: "#pipeline", label: "Pipeline" },
  { href: "#lab", label: "Money lab" },
  { href: "#plans", label: "Launches" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-lime text-ink transition-transform duration-300 group-hover:rotate-180">
            <InfinityIcon className="size-4.5" strokeWidth={2.4} />
          </span>
          <span className="text-[15px] font-bold tracking-tight">
            EVERGREEN<span className="text-dime">/OS</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[10.5px] tracking-[0.22em] text-dime uppercase transition-colors hover:text-bone"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden rounded-full border border-white/10 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-dime uppercase sm:block">
            AI Workflow · N°07
          </span>
          <a
            href="#lab"
            className="rounded-full bg-bone px-4 py-2 text-[12px] font-semibold text-ink transition-colors duration-300 hover:bg-lime"
          >
            Generate plan
          </a>
        </div>
      </div>
    </header>
  );
}
