"use client";

import type { CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  PackageCheck,
  Target,
  Timer,
  Zap,
} from "lucide-react";
import type { ProductType, Stage, StageGuide } from "@/lib/types";
import { DynIcon } from "./icon-map";
import { cn, CopyButton } from "./ui";

export default function Pipeline({
  product,
  stages,
  guides,
  activeStage,
  onStage,
}: {
  product: ProductType;
  stages: Stage[];
  guides: Record<string, StageGuide>;
  activeStage: string;
  onStage: (key: string) => void;
}) {
  const activeIdx = Math.max(
    0,
    stages.findIndex((s) => s.key === activeStage),
  );
  const stage = stages[activeIdx];
  const guide = guides[activeStage];
  const accent = product.accent;

  return (
    <div
      className="mx-auto mt-14 w-full max-w-6xl px-6"
      style={{ "--accent": accent } as CSSProperties}
    >
      {/* product context bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/8 bg-coal/60 px-5 py-4">
        <div className="flex items-center gap-3">
          <span
            className="grid size-9 place-items-center rounded-lg"
            style={{ background: `${accent}1a`, color: accent }}
          >
            <DynIcon name={product.icon} className="size-4.5" />
          </span>
          <div>
            <p className="text-[13.5px] font-semibold">{product.name}</p>
            <p className="font-mono text-[9.5px] tracking-[0.2em] text-dime uppercase">
              Flowing through the pipeline
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase">
          <span className="text-dime">Stage</span>
          <span style={{ color: accent }}>
            {String(activeIdx + 1).padStart(2, "0")}
          </span>
          <span className="text-dime">/ 06</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* ------------------------------- rail ------------------------------- */}
        <div className="lg:col-span-5">
          <div className="relative pl-2">
            {/* track */}
            <div className="absolute top-3 bottom-3 left-10 w-px -translate-x-1/2 overflow-hidden bg-white/8">
              <div
                className="absolute inset-x-0 top-0 transition-all duration-700"
                style={{
                  height: `${(activeIdx / Math.max(1, stages.length - 1)) * 100}%`,
                  background: accent,
                  boxShadow: `0 0 12px ${accent}`,
                }}
              />
              <span
                className="pulse-dot absolute left-1/2 size-[5px] -translate-x-1/2 rounded-full"
                style={{ background: accent, boxShadow: `0 0 10px 2px ${accent}` }}
              />
            </div>

            <div className="space-y-1.5">
              {stages.map((s, i) => {
                const isActive = s.key === activeStage;
                const isDone = i < activeIdx;
                return (
                  <button
                    key={s.key}
                    onClick={() => onStage(s.key)}
                    className={cn(
                      "group relative flex w-full cursor-pointer items-center gap-4 rounded-xl px-2 py-3 text-left transition-colors duration-300",
                      isActive ? "bg-white/[0.045]" : "hover:bg-white/[0.03]",
                    )}
                  >
                    <span
                      className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full border transition-all duration-300"
                      style={{
                        background: isActive ? accent : "#0c0c10",
                        color: isActive ? "#070709" : isDone ? accent : "#6d7078",
                        borderColor: isActive
                          ? accent
                          : isDone
                            ? `${accent}55`
                            : "rgba(255,255,255,0.12)",
                        boxShadow: isActive ? `0 0 24px ${accent}55` : undefined,
                      }}
                    >
                      <DynIcon name={s.icon} className="size-4.5" />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={cn(
                          "block truncate text-[14.5px] font-semibold tracking-tight transition-colors",
                          isActive ? "text-bone" : "text-bone/70",
                        )}
                      >
                        <span className="mr-2 font-mono text-[10px] text-dime">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {s.name}
                      </span>
                      <span className="block truncate text-[12px] text-dime">
                        {s.tagline}
                      </span>
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="stage-active"
                        className="absolute inset-x-0 bottom-0 h-px"
                        style={{
                          background: `linear-gradient(90deg, transparent, ${accent}88, transparent)`,
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ------------------------------ detail ------------------------------ */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${product.slug}:${activeStage}`}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-3xl border border-white/8 bg-gradient-to-b from-panel to-coal"
            >
              {/* head */}
              <div
                className="relative border-b border-white/6 px-7 py-6"
                style={{
                  background: `radial-gradient(120% 160% at 8% 0%, ${accent}14, transparent 55%)`,
                }}
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-[10px] tracking-[0.28em] text-dime uppercase">
                    Stage {String(activeIdx + 1).padStart(2, "0")} —{" "}
                    {stage?.name}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <NavBtn
                      disabled={activeIdx === 0}
                      onClick={() => onStage(stages[activeIdx - 1].key)}
                    >
                      <ArrowLeft className="size-3.5" />
                    </NavBtn>
                    <NavBtn
                      disabled={activeIdx === stages.length - 1}
                      onClick={() => onStage(stages[activeIdx + 1].key)}
                    >
                      <ArrowRight className="size-3.5" />
                    </NavBtn>
                  </div>
                </div>
                <h3 className="mt-4 text-[27px] leading-tight font-semibold tracking-tight text-balance sm:text-[31px]">
                  {guide?.headline ?? stage?.name}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-dime">
                  {stage?.description}
                </p>
              </div>

              {guide && (
                <div className="space-y-7 px-7 py-7">
                  {/* AI stack */}
                  <div>
                    <p className="font-mono text-[9.5px] tracking-[0.28em] text-dime uppercase">
                      AI Stack
                    </p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-3">
                      {guide.tools.map((t) => (
                        <div
                          key={t.name}
                          className="rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-3 transition-colors duration-300 hover:border-white/20"
                        >
                          <p className="text-[12.5px] font-semibold" style={{ color: accent }}>
                            {t.name}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-snug text-dime">
                            {t.task}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* prompt console */}
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-mono text-[9.5px] tracking-[0.28em] text-dime uppercase">
                        Copy-ready prompt
                      </p>
                      <CopyButton text={guide.prompt} accent={accent} />
                    </div>
                    <div className="relative mt-3 overflow-hidden rounded-xl border border-white/10 bg-black/45">
                      <div
                        className="absolute inset-x-0 top-0 h-px"
                        style={{
                          background: `linear-gradient(90deg, transparent, ${accent}99, transparent)`,
                        }}
                      />
                      <div className="flex items-center gap-1.5 border-b border-white/6 px-4 py-2.5">
                        <span className="size-2 rounded-full bg-white/12" />
                        <span className="size-2 rounded-full bg-white/12" />
                        <span
                          className="size-2 rounded-full"
                          style={{ background: `${accent}88` }}
                        />
                        <span className="ml-2 font-mono text-[9px] tracking-[0.18em] text-dime uppercase">
                          prompt.txt — {guide.prompt.length} chars
                        </span>
                      </div>
                      <p className="px-5 py-4 font-mono text-[12.5px] leading-[1.75] text-bone/85">
                        {guide.prompt}
                      </p>
                    </div>
                  </div>

                  {/* stats */}
                  <div className="grid gap-2 sm:grid-cols-3">
                    <Stat
                      icon={<PackageCheck className="size-4" />}
                      label="Ship it"
                      value={guide.deliverable}
                      accent={accent}
                    />
                    <Stat
                      icon={<Timer className="size-4" />}
                      label="Time budget"
                      value={guide.duration}
                      accent={accent}
                    />
                    <Stat
                      icon={<Target className="size-4" />}
                      label="Done when"
                      value={guide.kpi}
                      accent={accent}
                    />
                  </div>

                  {/* automation */}
                  <div
                    className="flex items-start gap-3.5 rounded-xl border p-4"
                    style={{
                      borderColor: `${accent}33`,
                      background: `${accent}0a`,
                    }}
                  >
                    <span
                      className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg"
                      style={{ background: `${accent}1f`, color: accent }}
                    >
                      <Zap className="size-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[9px] tracking-[0.24em] uppercase" style={{ color: accent }}>
                        Then it runs itself
                      </p>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-bone/85">
                        {guide.automation}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function NavBtn({
  children,
  disabled,
  onClick,
}: {
  children: React.ReactNode;
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className="grid size-8 cursor-pointer place-items-center rounded-full border border-white/12 text-bone/80 transition-all duration-200 hover:border-white/35 hover:text-bone disabled:cursor-not-allowed disabled:opacity-30"
    >
      {children}
    </button>
  );
}

function Stat({
  icon,
  label,
  value,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-3">
      <div className="flex items-center gap-1.5" style={{ color: accent }}>
        {icon}
        <p className="font-mono text-[9px] tracking-[0.2em] uppercase">
          {label}
        </p>
      </div>
      <p className="mt-1.5 text-[11.5px] leading-snug text-bone/85">{value}</p>
    </div>
  );
}
