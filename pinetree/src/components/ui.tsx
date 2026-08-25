"use client";

import { type CSSProperties, type ReactNode, useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { Check, Copy } from "lucide-react";

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export const usd = (n: number, decimals = 0) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

/* --------------------------- section heading ------------------------------ */

export function SectionHead({
  index,
  kicker,
  title,
  accent,
  blurb,
}: {
  index: string;
  kicker: string;
  title: ReactNode;
  accent?: string;
  blurb?: string;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.3em] uppercase">
          <span
            className="inline-block size-1.5 rounded-full"
            style={{ background: accent ?? "var(--color-lime)" }}
          />
          <span className="text-dime">
            {index} — {kicker}
          </span>
        </div>
        <h2 className="mt-5 max-w-3xl text-4xl leading-[1.02] font-medium tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h2>
        {blurb ? (
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-dime">
            {blurb}
          </p>
        ) : null}
      </motion.div>
    </div>
  );
}

/* ---------------------------- animated number ----------------------------- */

export function AnimatedNumber({
  value,
  format,
  className,
}: {
  value: number;
  format?: (n: number) => string;
  className?: string;
}) {
  const spring = useSpring(value, { stiffness: 90, damping: 24, mass: 0.8 });
  const [display, setDisplay] = useState(() =>
    format ? format(value) : String(Math.round(value)),
  );

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  useEffect(() => {
    const unsub = spring.on("change", (v) => {
      setDisplay(format ? format(v) : String(Math.round(v)));
    });
    return unsub;
  }, [spring, format]);

  return (
    <motion.span className={className} style={{ display: "inline-block" }}>
      {display}
    </motion.span>
  );
}

/* ------------------------------ copy button ------------------------------- */

export function CopyButton({
  text,
  accent,
  label = "Copy prompt",
}: {
  text: string;
  accent: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      onClick={copy}
      className={cn(
        "group inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase transition-all duration-300",
        copied
          ? "border-transparent"
          : "border-white/12 text-bone/70 hover:border-white/30 hover:text-bone",
      )}
      style={
        copied
          ? ({ background: accent, color: "#070709" } as CSSProperties)
          : undefined
      }
    >
      {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
      {copied ? "Copied" : label}
    </button>
  );
}

/* -------------------------------- loader ---------------------------------- */

export function Loader({ label }: { label: string }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-ink">
      <div className="flex items-end gap-1.5">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <span
            key={i}
            className="wave-bar w-1.5 rounded-full bg-lime"
            style={{ height: 34, animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </div>
      <p className="font-mono text-[11px] tracking-[0.35em] text-dime uppercase">
        {label}
        <span className="blink">_</span>
      </p>
    </div>
  );
}
