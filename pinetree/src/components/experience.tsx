"use client";

import { useEffect, useMemo, useState } from "react";
import { Infinity as InfinityIcon } from "lucide-react";
import type { Catalog, Plan, StageGuide } from "@/lib/types";
import Hero from "./hero";
import MoneyLab, { type PlanInput } from "./money-lab";
import Nav from "./nav";
import Pipeline from "./pipeline";
import PlansBoard from "./plans-board";
import ProductPicker from "./product-picker";
import { Loader, SectionHead } from "./ui";

export default function Experience() {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [plans, setPlans] = useState<Plan[] | null>(null);
  const [productSlug, setProductSlug] = useState<string>("ebooks");
  const [stageKey, setStageKey] = useState<string>("ideate");
  const [highlightId, setHighlightId] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch("/api/catalog").then((r) => {
        if (!r.ok) throw new Error("catalog");
        return r.json();
      }),
      fetch("/api/plans").then((r) => {
        if (!r.ok) throw new Error("plans");
        return r.json();
      }),
    ])
      .then(([cat, pls]: [Catalog, { plans: Plan[] }]) => {
        if (cancelled) return;
        setCatalog(cat);
        setPlans(pls.plans);
        if (cat.products.length) {
          setProductSlug((cur) =>
            cat.products.some((p) => p.slug === cur) ? cur : cat.products[0].slug,
          );
        }
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, []);

  const product =
    catalog?.products.find((p) => p.slug === productSlug) ?? catalog?.products[0];

  const guidesByStage = useMemo(() => {
    const map: Record<string, StageGuide> = {};
    for (const g of catalog?.guides ?? []) {
      if (g.productSlug === product?.slug) map[g.stageKey] = g;
    }
    return map;
  }, [catalog, product]);

  async function refetchPlans() {
    const r = await fetch("/api/plans");
    if (r.ok) setPlans((await r.json()).plans);
  }

  async function createPlan(input: PlanInput): Promise<boolean> {
    if (!product) return false;
    try {
      const res = await fetch("/api/plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, productSlug: product.slug }),
      });
      if (!res.ok) return false;
      const { plan } = (await res.json()) as { plan: Plan };
      setPlans((prev) => [plan, ...(prev ?? [])]);
      setHighlightId(plan.id);
      setTimeout(() => {
        document.getElementById("plans")?.scrollIntoView({ behavior: "smooth" });
      }, 400);
      return true;
    } catch {
      return false;
    }
  }

  async function toggleStep(planId: string, stepId: string, done: boolean) {
    setPlans(
      (prev) =>
        prev?.map((p) =>
          p.id === planId
            ? {
                ...p,
                steps: p.steps.map((s) => (s.id === stepId ? { ...s, done } : s)),
              }
            : p,
        ) ?? null,
    );
    try {
      const res = await fetch(`/api/plans/${planId}/steps/${stepId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done }),
      });
      if (!res.ok) await refetchPlans();
    } catch {
      await refetchPlans();
    }
  }

  async function deletePlan(planId: string) {
    const snapshot = plans;
    setPlans((prev) => prev?.filter((p) => p.id !== planId) ?? null);
    try {
      const res = await fetch(`/api/plans/${planId}`, { method: "DELETE" });
      if (!res.ok) setPlans(snapshot);
    } catch {
      setPlans(snapshot);
    }
  }

  if (failed) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-ink px-6 text-center">
        <p className="font-mono text-[11px] tracking-[0.3em] text-[#ff7d6b] uppercase">
          Workflow offline
        </p>
        <p className="max-w-sm text-[13.5px] text-dime">
          The catalog API did not respond. Check that Postgres is running and
          reload the page.
        </p>
      </div>
    );
  }

  if (!catalog || !plans || !product) {
    return <Loader label="Compiling workflow" />;
  }

  return (
    <div className="relative">
      <Nav />
      <Hero />

      <main className="relative">
        {/* 01 — asset classes */}
        <section id="catalog" className="scroll-mt-20 pt-24 pb-8">
          <SectionHead
            index="01"
            kicker="Choose your asset class"
            title={
              <>
                Seven products.{" "}
                <span className="serif-i text-lime">Zero inventory.</span>
              </>
            }
            blurb="Each class below is create-once, sell-forever: the file lives on the platform, delivery is instant, and the margin is nearly pure. Pick one — the whole pipeline retunes around it."
          />
          <ProductPicker
            products={catalog.products}
            active={product.slug}
            onSelect={setProductSlug}
          />
        </section>

        {/* 02 — pipeline */}
        <section id="pipeline" className="scroll-mt-20 py-20">
          <SectionHead
            index="02"
            kicker="The pipeline"
            accent={product.accent}
            title={
              <>
                One asset.{" "}
                <span className="serif-i" style={{ color: product.accent }}>
                  Six moves.
                </span>
              </>
            }
            blurb="From niche-mining to the evergreen flywheel — every stage ships with its AI stack, a copy-ready prompt, a time budget and the automation that makes it run itself."
          />
          <Pipeline
            product={product}
            stages={catalog.stages}
            guides={guidesByStage}
            activeStage={stageKey}
            onStage={setStageKey}
          />
        </section>

        {/* 03 — money lab */}
        <section id="lab" className="scroll-mt-20 py-20">
          <SectionHead
            index="03"
            kicker="The money lab"
            accent={product.accent}
            title={
              <>
                Price it.{" "}
                <span className="serif-i" style={{ color: product.accent }}>
                  Project it.
                </span>
              </>
            }
            blurb="Set a price, a monthly sales goal and a storefront — watch platform fees melt off in real time — then commit the plan to your launch board."
          />
          <MoneyLab product={product} onCreate={createPlan} />
        </section>

        {/* 04 — launches */}
        <section id="plans" className="scroll-mt-20 pt-20 pb-32">
          <SectionHead
            index="04"
            kicker="Launch control"
            title={
              <>
                Shipped steps become{" "}
                <span className="serif-i text-lime">evergreen income.</span>
              </>
            }
            blurb="Every generated plan is six executable steps, persisted in Postgres. Check them off as you ship — the ring fills, the flywheel spins."
          />
          <PlansBoard
            plans={plans}
            products={catalog.products}
            onToggle={toggleStep}
            onDelete={deletePlan}
            highlightId={highlightId}
          />
        </section>
      </main>

      {/* footer */}
      <footer className="border-t border-white/6">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-lime text-ink">
              <InfinityIcon className="size-4.5" strokeWidth={2.4} />
            </span>
            <div>
              <p className="text-[14px] font-bold tracking-tight">
                EVERGREEN<span className="text-dime">/OS</span>
              </p>
              <p className="font-mono text-[9px] tracking-[0.22em] text-dime uppercase">
                AI Workflow N°07 · Digital &amp; Info Products
              </p>
            </div>
          </div>
          <p className="max-w-md font-mono text-[10px] leading-relaxed tracking-[0.08em] text-dime uppercase">
            Fees reference public Gumroad · Etsy · Creative Market · Udemy ·
            Teachable schedules. Sold via platforms — payments, delivery &amp;
            tax handled for you.
          </p>
          <p className="font-mono text-[10px] tracking-[0.22em] text-dime uppercase">
            Create once — <span className="text-lime">sell forever</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
