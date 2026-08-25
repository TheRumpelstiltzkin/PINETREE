"use client";

import { type CSSProperties, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Loader2, PiggyBank, Receipt } from "lucide-react";
import type { ProductType } from "@/lib/types";
import { AnimatedNumber, cn, usd } from "./ui";
import { DynIcon } from "./icon-map";

export interface PlanInput {
  title: string;
  price: number;
  monthlyGoal: number;
}

export default function MoneyLab({
  product,
  onCreate,
}: {
  product: ProductType;
  onCreate: (input: PlanInput) => Promise<boolean>;
}) {
  const accent = product.accent;
  const priceMin = product.priceLow;
  const priceMax = product.priceHigh * 2;
  const goalMax = product.priceLow <= 5 ? 2000 : 500;

  const [price, setPrice] = useState(0);
  const [goal, setGoal] = useState(40);
  const [platformIdx, setPlatformIdx] = useState(0);
  const [title, setTitle] = useState("");
  const [state, setState] = useState<"idle" | "creating" | "done">("idle");

  useEffect(() => {
    setPrice(Math.round((product.priceLow + product.priceHigh) / 2));
    setPlatformIdx(0);
    setTitle(`${product.name} launch`);
    setState("idle");
  }, [product]);

  const platform = product.platforms[Math.min(platformIdx, product.platforms.length - 1)];
  const gross = price * goal;
  const fees = gross * platform.feePct;
  const net = gross - fees;

  const priceFill = useMemo(
    () => ((price - priceMin) / Math.max(1, priceMax - priceMin)) * 100,
    [price, priceMin, priceMax],
  );
  const goalFill = (goal / goalMax) * 100;

  async function generate() {
    if (state !== "idle") return;
    setState("creating");
    const ok = await onCreate({ title: title.trim() || `${product.name} launch`, price, monthlyGoal: goal });
    setState(ok ? "done" : "idle");
    if (ok) setTimeout(() => setState("idle"), 2600);
  }

  return (
    <div
      className="mx-auto mt-14 w-full max-w-6xl px-6"
      style={{ "--accent": accent } as CSSProperties}
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {/* ------------------------------- config ------------------------------ */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-white/8 bg-coal/70 p-7"
        >
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] tracking-[0.28em] text-dime uppercase">
              Configure the drop
            </p>
            <span
              className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 font-mono text-[9.5px] tracking-[0.14em] uppercase"
              style={{ color: accent }}
            >
              <DynIcon name={product.icon} className="size-3" />
              {product.name}
            </span>
          </div>

          <label className="mt-6 block">
            <span className="font-mono text-[9.5px] tracking-[0.2em] text-dime uppercase">
              Plan codename
            </span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={120}
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-[14px] text-bone transition-colors outline-none placeholder:text-dime/60 focus:border-white/35"
              placeholder="e.g. ADHD Planner drop — March"
            />
          </label>

          <div className="mt-7">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[9.5px] tracking-[0.2em] text-dime uppercase">
                Unit price
              </span>
              <span className="font-mono text-xl" style={{ color: accent }}>
                {usd(price)}
              </span>
            </div>
            <input
              type="range"
              min={priceMin}
              max={priceMax}
              value={price || priceMin}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="mt-3"
              style={{ "--fill": `${priceFill}%` } as CSSProperties}
            />
            <div className="mt-1.5 flex justify-between font-mono text-[9px] text-dime">
              <span>{usd(priceMin)}</span>
              <span>sweet spot {usd(product.priceLow)}–{usd(product.priceHigh)}</span>
              <span>{usd(priceMax)}</span>
            </div>
          </div>

          <div className="mt-7">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[9.5px] tracking-[0.2em] text-dime uppercase">
                Sales / month goal
              </span>
              <span className="font-mono text-xl" style={{ color: accent }}>
                {goal.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={goalMax}
              value={goal}
              onChange={(e) => setGoal(Number(e.target.value))}
              className="mt-3"
              style={{ "--fill": `${goalFill}%` } as CSSProperties}
            />
            <div className="mt-1.5 flex justify-between font-mono text-[9px] text-dime">
              <span>1</span>
              <span>{goalMax.toLocaleString()}</span>
            </div>
          </div>

          <div className="mt-7">
            <p className="font-mono text-[9.5px] tracking-[0.2em] text-dime uppercase">
              Primary storefront
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.platforms.map((p, i) => {
                const active = i === platformIdx;
                return (
                  <button
                    key={p.name}
                    onClick={() => setPlatformIdx(i)}
                    className={cn(
                      "cursor-pointer rounded-full border px-3.5 py-2 text-left transition-all duration-200",
                      active
                        ? "border-transparent"
                        : "border-white/10 text-bone/70 hover:border-white/30 hover:text-bone",
                    )}
                    style={active ? { background: accent, color: "#070709" } : undefined}
                  >
                    <span className="block text-[11.5px] font-semibold">{p.name}</span>
                    <span className="block font-mono text-[8.5px] opacity-70">{p.fee}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-[11.5px] text-dime">{platform.note}</p>
          </div>
        </motion.div>

        {/* ----------------------------- projection ---------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="relative overflow-hidden rounded-3xl border bg-gradient-to-b from-panel to-coal p-7"
          style={{ borderColor: `${accent}44` }}
        >
          <div
            className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full blur-3xl"
            style={{ background: `${accent}1c` }}
          />

          <div className="relative flex items-center justify-between">
            <p className="font-mono text-[10px] tracking-[0.28em] text-dime uppercase">
              Projected net / month
            </p>
            <PiggyBank className="size-4 text-dime" />
          </div>

          <AnimatedNumber
            value={net}
            format={(n) => usd(n)}
            className="relative mt-3 block font-mono text-[52px] leading-none font-medium tracking-tight sm:text-[64px]"
          />

          <div className="relative mt-6 space-y-2.5 border-t border-white/8 pt-5 font-mono text-[12px]">
            <Row label={`Gross · ${usd(price)} × ${goal.toLocaleString()}`} value={usd(gross)} />
            <Row
              label={`Platform cut · ${platform.name} ${Math.round(platform.feePct * 100)}%`}
              value={`−${usd(fees)}`}
              tone="neg"
            />
            <div>
              <div className="mt-1 flex justify-between">
                <span className="text-dime">Net share of gross</span>
                <span style={{ color: accent }}>
                  {gross > 0 ? Math.round((net / gross) * 100) : 0}%
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/8">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: accent }}
                  animate={{ width: `${gross > 0 ? (net / gross) * 100 : 0}%` }}
                  transition={{ type: "spring", stiffness: 90, damping: 20 }}
                />
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/8 pt-3.5">
              <span className="flex items-center gap-2 text-dime">
                <Receipt className="size-3.5" /> Evergreen 12-month run
              </span>
              <AnimatedNumber
                value={net * 12}
                format={(n) => usd(n)}
                className="text-[15px] text-bone"
              />
            </div>
          </div>

          <button
            onClick={generate}
            disabled={state !== "idle"}
            className={cn(
              "relative mt-7 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl px-6 py-4 text-[14px] font-semibold transition-all duration-300",
              state === "idle" && "hover:scale-[1.015] active:scale-[0.985]",
              state !== "idle" && "cursor-default",
            )}
            style={{
              background: state === "done" ? "#3ddc84" : accent,
              color: "#070709",
              boxShadow: `0 18px 50px -18px ${accent}88`,
            }}
          >
            {state === "creating" ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Wiring automations…
              </>
            ) : state === "done" ? (
              <>
                <Check className="size-4" />
                Plan committed — see launches
              </>
            ) : (
              <>
                Generate workflow plan
                <ArrowRight className="size-4" />
              </>
            )}
          </button>
          <p className="relative mt-3 text-center font-mono text-[9px] tracking-[0.14em] text-dime uppercase">
            Saved to Postgres · 6 executable steps
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "neg";
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-dime">{label}</span>
      <span className={tone === "neg" ? "text-[#ff7d6b]" : "text-bone"}>
        {value}
      </span>
    </div>
  );
}
