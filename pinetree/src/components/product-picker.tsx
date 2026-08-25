"use client";

import { motion } from "framer-motion";
import type { ProductType } from "@/lib/types";
import { DynIcon } from "./icon-map";
import { cn, usd } from "./ui";

export default function ProductPicker({
  products,
  active,
  onSelect,
}: {
  products: ProductType[];
  active: string;
  onSelect: (slug: string) => void;
}) {
  return (
    <div className="mx-auto mt-14 w-full max-w-6xl px-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p, i) => {
          const isActive = p.slug === active;
          return (
            <motion.button
              key={p.slug}
              onClick={() => onSelect(p.slug)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
                delay: (i % 3) * 0.08,
              }}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.985 }}
              className={cn(
                "group relative cursor-pointer overflow-hidden rounded-2xl border p-6 text-left transition-colors duration-300",
                isActive
                  ? "border-transparent bg-panel"
                  : "border-white/8 bg-coal/60 hover:border-white/20",
              )}
              style={
                isActive
                  ? {
                      border: `1px solid ${p.accent}66`,
                      boxShadow: `0 0 0 1px ${p.accent}33, 0 24px 70px -30px ${p.accent}40`,
                    }
                  : undefined
              }
            >
              {/* corner glow */}
              <div
                className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: `${p.accent}1f` }}
              />

              <div className="relative flex items-start justify-between">
                <span
                  className="grid size-11 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${p.accent}1a`, color: p.accent }}
                >
                  <DynIcon name={p.icon} className="size-5" />
                </span>
                <span className="font-mono text-[10px] tracking-[0.2em] text-dime">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="relative mt-5 text-[19px] font-semibold tracking-tight">
                {p.name}
              </h3>
              <p
                className="serif-i relative mt-1 text-[15px]"
                style={{ color: isActive ? p.accent : "#b9bcc4" }}
              >
                {p.tagline}
              </p>
              <p className="relative mt-3 min-h-10 text-[12.5px] leading-relaxed text-dime">
                {p.description}
              </p>

              <div className="relative mt-5 flex flex-wrap gap-1.5 font-mono text-[9.5px] tracking-[0.08em]">
                <span className="rounded-full border border-white/10 px-2.5 py-1 text-bone/70">
                  {usd(p.priceLow)}–{usd(p.priceHigh)}
                </span>
                <span className="rounded-full border border-white/10 px-2.5 py-1 text-bone/70">
                  {p.effort}
                </span>
                <span className="rounded-full border border-white/10 px-2.5 py-1 text-bone/70">
                  {Math.round(p.margin * 100)}% margin
                </span>
              </div>

              <div className="relative mt-4 flex items-center justify-between border-t border-white/6 pt-3.5">
                <span className="font-mono text-[9px] tracking-[0.14em] text-dime uppercase">
                  {p.platforms.map((pl) => pl.name).join(" · ")}
                </span>
                {isActive && (
                  <span
                    className="rounded-full px-2 py-0.5 font-mono text-[8.5px] tracking-[0.18em] uppercase"
                    style={{ background: p.accent, color: "#070709" }}
                  >
                    Active
                  </span>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
