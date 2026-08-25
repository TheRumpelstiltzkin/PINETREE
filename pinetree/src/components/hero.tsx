"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkle } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  initial: { opacity: 0, y: 34 },
  animate: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "76px 76px",
            maskImage:
              "radial-gradient(ellipse 90% 70% at 50% 30%, black 25%, transparent 78%)",
          }}
        />
        <div className="absolute -top-40 right-[-10%] size-[640px] rounded-full bg-[radial-gradient(circle,rgba(201,242,78,0.13),transparent_62%)] blur-2xl" />
        <div className="absolute bottom-[-20%] left-[-12%] size-[560px] rounded-full bg-[radial-gradient(circle,rgba(165,140,255,0.11),transparent_62%)] blur-2xl" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-6 pt-40 pb-24 lg:grid-cols-12 lg:gap-6 lg:pt-48">
        {/* left — copy */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.8, ease }}
            className="font-mono text-[11px] tracking-[0.34em] text-lime uppercase"
          >
            AI Workflow · Digital &amp; Info Products
          </motion.p>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.9, ease, delay: 0.08 }}
            className="mt-7 text-[clamp(3.4rem,9vw,7.5rem)] leading-[0.92] font-medium tracking-[-0.03em]"
          >
            Create once.
            <br />
            <span className="serif-i bg-gradient-to-r from-lime via-[#e4ff9a] to-viol bg-clip-text pr-3 text-transparent">
              Sell forever.
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.9, ease, delay: 0.18 }}
            className="mt-8 max-w-xl text-[15.5px] leading-relaxed text-dime"
          >
            A six-stage operating system for AI-built digital products —
            ebooks, planners, Notion dashboards, stock media, loops and
            courses. Zero inventory. Platforms run payments, delivery and
            support. AI drafts; you direct;{" "}
            <span className="text-bone">the catalog compounds.</span>
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.9, ease, delay: 0.28 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#pipeline"
              className="group inline-flex items-center gap-2.5 rounded-full bg-lime px-6 py-3.5 text-[13.5px] font-semibold text-ink transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              Run the pipeline
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#catalog"
              className="group inline-flex items-center gap-2 rounded-full border border-white/12 px-6 py-3.5 text-[13.5px] font-medium text-bone/80 transition-colors duration-300 hover:border-white/35 hover:text-bone"
            >
              Pick an asset class
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.9, ease, delay: 0.4 }}
            className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 sm:grid-cols-4"
          >
            {[
              ["06", "stages"],
              ["07", "asset classes"],
              ["00", "inventory"],
              ["∞", "shelf life"],
            ].map(([n, l]) => (
              <div key={l} className="bg-coal/90 px-5 py-4">
                <div className="font-mono text-2xl text-bone">{n}</div>
                <div className="mt-1 font-mono text-[9.5px] tracking-[0.24em] text-dime uppercase">
                  {l}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* right — floating product stack (pure CSS art) */}
        <div className="relative hidden lg:col-span-5 lg:block">
          <div className="absolute top-1/2 left-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2">
            <div className="spin-slow absolute inset-0 rounded-full border border-dashed border-white/10" />
            <div className="absolute inset-16 rounded-full border border-white/5" />
            <div className="absolute inset-32 rounded-full border border-white/[0.035]" />
          </div>

          {/* ebook */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: -8 }}
            animate={{ opacity: 1, y: 0, rotate: -6 }}
            transition={{ duration: 1.1, ease, delay: 0.35 }}
            className="float-a absolute top-2 left-2 w-56"
            style={{ "--tilt": "-6deg" } as React.CSSProperties}
          >
            <div className="rounded-2xl border border-white/10 bg-panel/90 p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur">
              <div className="rounded-xl bg-gradient-to-br from-[#f5b45c] to-[#8a5426] p-4">
                <p className="font-mono text-[8.5px] tracking-[0.28em] text-ink/70 uppercase">
                  Evergreen · Vol. I
                </p>
                <p className="serif-i mt-8 text-[26px] leading-[1.05] text-ink">
                  The Quiet
                  <br />
                  Catalog
                </p>
                <p className="mt-6 text-[10.5px] font-medium text-ink/80">
                  an evergreen playbook
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-mono text-[9px] tracking-[0.2em] text-dime uppercase">
                  PDF · EPUB
                </span>
                <span className="font-mono text-[11px] text-lime">$19</span>
              </div>
            </div>
          </motion.div>

          {/* planner */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: 8 }}
            animate={{ opacity: 1, y: 0, rotate: 5 }}
            transition={{ duration: 1.1, ease, delay: 0.5 }}
            className="float-b absolute top-40 right-0 w-60"
            style={{ "--tilt": "5deg" } as React.CSSProperties}
          >
            <div className="rounded-2xl border border-white/10 bg-panel/90 p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold">May — Budget</span>
                <span className="rounded-full bg-[#f07fa4]/15 px-2 py-0.5 font-mono text-[9px] text-[#f07fa4]">
                  PRINTABLE
                </span>
              </div>
              <div className="mt-4 grid grid-cols-7 gap-1.5">
                {Array.from({ length: 28 }).map((_, i) => (
                  <span
                    key={i}
                    className={
                      i % 5 === 2
                        ? "aspect-square rounded-[4px] bg-[#f07fa4]/70"
                        : i % 3 === 0
                          ? "aspect-square rounded-[4px] border border-[#f07fa4]/40"
                          : "aspect-square rounded-[4px] bg-white/6"
                    }
                  />
                ))}
              </div>
              <p className="mt-3 font-mono text-[9px] tracking-[0.16em] text-dime">
                $8 · AUTO-DELIVERED BY ETSY
              </p>
            </div>
          </motion.div>

          {/* waveform */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 1.1, ease, delay: 0.65 }}
            className="float-c absolute bottom-0 left-16 w-64"
            style={{ "--tilt": "-3deg" } as React.CSSProperties}
          >
            <div className="rounded-2xl border border-white/10 bg-panel/90 p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-bone/80">
                  lofi_pack_03.wav
                </span>
                <span className="font-mono text-[9px] text-[#a58cff]">82 BPM</span>
              </div>
              <div className="mt-4 flex h-12 items-end gap-1">
                {Array.from({ length: 26 }).map((_, i) => (
                  <span
                    key={i}
                    className="wave-bar w-full rounded-full bg-gradient-to-t from-[#a58cff] to-lime"
                    style={{
                      height: `${22 + Math.abs(Math.sin(i * 1.7)) * 78}%`,
                      animationDelay: `${(i % 9) * 0.14}s`,
                    }}
                  />
                ))}
              </div>
              <p className="mt-3 font-mono text-[9px] tracking-[0.16em] text-dime">
                LICENSED 214× THIS MONTH
              </p>
            </div>
          </motion.div>

          {/* notion toggles */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: 6 }}
            animate={{ opacity: 1, y: 0, rotate: 4 }}
            transition={{ duration: 1.1, ease, delay: 0.8 }}
            className="float-a absolute -bottom-10 right-10 w-48"
            style={{ "--tilt": "4deg" } as React.CSSProperties}
          >
            <div className="rounded-2xl border border-white/10 bg-panel/90 p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur">
              <p className="font-mono text-[9px] tracking-[0.2em] text-dime uppercase">
                Life_OS v3
              </p>
              {["Delivery", "Upsells", "Email seq."].map((t, i) => (
                <div
                  key={t}
                  className="mt-2.5 flex items-center justify-between rounded-lg bg-white/4 px-3 py-2"
                >
                  <span className="text-[11px] text-bone/80">{t}</span>
                  <span
                    className="flex h-4 w-7 items-center rounded-full px-0.5"
                    style={{
                      background: i === 2 ? "rgba(255,255,255,0.14)" : "#c9f24e",
                      justifyContent: i === 2 ? "flex-start" : "flex-end",
                    }}
                  >
                    <span className="size-3 rounded-full bg-ink" />
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <Marquee />
    </section>
  );
}

export function Marquee() {
  const items = [
    "Ebooks",
    "Planners",
    "Notion dashboards",
    "Templates",
    "Stock media",
    "Music loops",
    "Mini courses",
    "Zero inventory",
    "Auto delivery",
    "Evergreen SEO",
  ];
  const row = [...items, ...items];
  return (
    <div className="marquee-mask relative border-y border-white/6 py-4">
      <div className="marquee-track flex w-max items-center gap-8">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-mono text-[11.5px] tracking-[0.3em] whitespace-nowrap text-dime uppercase">
              {t}
            </span>
            <Sparkle className="size-3 text-lime/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
