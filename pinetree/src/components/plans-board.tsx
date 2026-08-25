"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Inbox, Trash2 } from "lucide-react";
import type { Plan, ProductType } from "@/lib/types";
import { DynIcon } from "./icon-map";
import { cn, usd } from "./ui";

export default function PlansBoard({
  plans,
  products,
  onToggle,
  onDelete,
  highlightId,
}: {
  plans: Plan[];
  products: ProductType[];
  onToggle: (planId: string, stepId: string, done: boolean) => void;
  onDelete: (planId: string) => void;
  highlightId: string | null;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (highlightId) setExpandedId(highlightId);
  }, [highlightId]);

  const productOf = (slug: string) => products.find((p) => p.slug === slug);

  return (
    <div className="mx-auto mt-14 w-full max-w-6xl px-6">
      {plans.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-white/12 px-6 py-16 text-center">
          <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] text-dime">
            <Inbox className="size-5" />
          </span>
          <p className="max-w-sm text-[13.5px] leading-relaxed text-dime">
            No active launches. Configure a drop in the money lab above and
            generate your first executable workflow.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          <AnimatePresence initial={false}>
            {plans.map((plan) => {
              const product = productOf(plan.productSlug);
              const accent = product?.accent ?? "#c9f24e";
              const done = plan.steps.filter((s) => s.done).length;
              const pct = plan.steps.length ? done / plan.steps.length : 0;
              const expanded = expandedId === plan.id;

              return (
                <motion.div
                  key={plan.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden rounded-2xl border bg-coal/70"
                  style={{
                    borderColor: expanded ? `${accent}55` : "rgba(255,255,255,0.08)",
                    boxShadow:
                      highlightId === plan.id
                        ? `0 0 0 1px ${accent}44, 0 20px 60px -30px ${accent}55`
                        : undefined,
                  }}
                >
                  {/* header */}
                  <div className="flex flex-wrap items-center gap-4 px-5 py-4 sm:px-6">
                    <span
                      className="grid size-11 shrink-0 place-items-center rounded-xl"
                      style={{ background: `${accent}1a`, color: accent }}
                    >
                      <DynIcon name={product?.icon ?? "sparkles"} className="size-5" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[15px] font-semibold tracking-tight">
                        {plan.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[9.5px] tracking-[0.16em] text-dime uppercase">
                        {product?.name ?? plan.productSlug} ·{" "}
                        {new Date(plan.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}{" "}
                        · {usd(plan.price)} × {plan.monthlyGoal.toLocaleString()}
                        /mo
                      </p>
                    </div>

                    <span
                      className="hidden rounded-full border px-3 py-1.5 font-mono text-[10px] sm:block"
                      style={{ borderColor: `${accent}44`, color: accent }}
                    >
                      {usd(plan.price * plan.monthlyGoal)} gross/mo
                    </span>

                    <span className="hidden font-mono text-[11px] text-dime sm:block">
                      {done}/{plan.steps.length} shipped
                    </span>

                    <ProgressRing pct={pct} accent={accent} />

                    <button
                      onClick={() => onDelete(plan.id)}
                      className="grid size-9 cursor-pointer place-items-center rounded-full border border-white/10 text-dime transition-colors duration-200 hover:border-[#ff7d6b]/60 hover:text-[#ff7d6b]"
                      aria-label="Delete plan"
                    >
                      <Trash2 className="size-4" />
                    </button>

                    <button
                      onClick={() => setExpandedId(expanded ? null : plan.id)}
                      className="flex cursor-pointer items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-2 font-mono text-[10px] tracking-[0.14em] text-bone/80 uppercase transition-colors duration-200 hover:border-white/30 hover:text-bone"
                    >
                      Steps
                      <ChevronDown
                        className={cn(
                          "size-3.5 transition-transform duration-300",
                          expanded && "rotate-180",
                        )}
                      />
                    </button>
                  </div>

                  {/* steps */}
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/6 px-5 py-4 sm:px-6">
                          <div className="space-y-1">
                            {plan.steps.map((step, i) => (
                              <button
                                key={step.id}
                                onClick={() => onToggle(plan.id, step.id, !step.done)}
                                className="group flex w-full cursor-pointer items-start gap-3.5 rounded-xl px-3 py-2.5 text-left transition-colors duration-200 hover:bg-white/[0.035]"
                              >
                                <span
                                  className="mt-0.5 grid size-5.5 shrink-0 place-items-center rounded-md border transition-all duration-300"
                                  style={{
                                    background: step.done ? accent : "transparent",
                                    borderColor: step.done
                                      ? accent
                                      : "rgba(255,255,255,0.22)",
                                  }}
                                >
                                  {step.done && (
                                    <Check className="size-3.5 text-ink" strokeWidth={3} />
                                  )}
                                </span>
                                <span className="min-w-0">
                                  <span
                                    className={cn(
                                      "block text-[13px] font-medium transition-colors",
                                      step.done
                                        ? "text-dime line-through decoration-white/30"
                                        : "text-bone/90",
                                    )}
                                  >
                                    <span
                                      className="mr-2 font-mono text-[9px] tracking-[0.14em] uppercase"
                                      style={{ color: step.done ? undefined : accent }}
                                    >
                                      {String(i + 1).padStart(2, "0")} · {step.stageKey}
                                    </span>
                                    {step.title}
                                  </span>
                                  <span className="mt-0.5 block text-[11.5px] text-dime">
                                    {step.detail}
                                  </span>
                                </span>
                              </button>
                            ))}
                          </div>
                          {pct === 1 && (
                            <p
                              className="mt-3 rounded-xl px-4 py-3 font-mono text-[11px] tracking-[0.12em] uppercase"
                              style={{ background: `${accent}14`, color: accent }}
                            >
                              Workflow complete — this asset sells itself now.
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

function ProgressRing({ pct, accent }: { pct: number; accent: string }) {
  const r = 17;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid size-11 place-items-center">
      <svg className="size-11 -rotate-90">
        <circle
          cx="22"
          cy="22"
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth="3.5"
        />
        <motion.circle
          cx="22"
          cy="22"
          r={r}
          fill="none"
          stroke={accent}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={c}
          animate={{ strokeDashoffset: c * (1 - pct) }}
          transition={{ type: "spring", stiffness: 70, damping: 18 }}
        />
      </svg>
      <span className="absolute font-mono text-[9px] text-bone/90">
        {Math.round(pct * 100)}%
      </span>
    </div>
  );
}
