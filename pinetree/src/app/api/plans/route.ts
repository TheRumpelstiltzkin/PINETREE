import { NextRequest, NextResponse } from "next/server";
import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { ensureSeeded } from "@/db/ensure";
import { plans, planSteps, productTypes, stageGuides, stages } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET() {
  await ensureSeeded();

  const planRows = await db
    .select()
    .from(plans)
    .orderBy(desc(plans.createdAt));
  const stepRows = await db
    .select()
    .from(planSteps)
    .orderBy(asc(planSteps.sortOrder));

  return NextResponse.json({
    plans: planRows.map((p) => ({
      ...p,
      createdAt: p.createdAt.toISOString(),
      steps: stepRows.filter((s) => s.planId === p.id),
    })),
  });
}

export async function POST(req: NextRequest) {
  await ensureSeeded();

  const body = (await req.json().catch(() => null)) as {
    productSlug?: string;
    title?: string;
    price?: number;
    monthlyGoal?: number;
  } | null;

  if (!body || typeof body.productSlug !== "string") {
    return NextResponse.json(
      { error: "productSlug is required." },
      { status: 400 },
    );
  }

  const [product] = await db
    .select()
    .from(productTypes)
    .where(eq(productTypes.slug, body.productSlug))
    .limit(1);

  if (!product) {
    return NextResponse.json(
      { error: `Unknown product type: ${body.productSlug}` },
      { status: 404 },
    );
  }

  const price = clamp(Math.round(Number(body.price) || product.priceLow), 1, 100_000);
  const monthlyGoal = clamp(
    Math.round(Number(body.monthlyGoal) || 25),
    1,
    1_000_000,
  );
  const title =
    typeof body.title === "string" && body.title.trim()
      ? body.title.trim().slice(0, 140)
      : `${product.name} launch`;

  const [stageRows, guideRows] = await Promise.all([
    db.select().from(stages).orderBy(asc(stages.sortOrder)),
    db
      .select()
      .from(stageGuides)
      .where(eq(stageGuides.productSlug, body.productSlug)),
  ]);
  const guideByKey = new Map(guideRows.map((g) => [g.stageKey, g]));

  const [plan] = await db
    .insert(plans)
    .values({ title, productSlug: body.productSlug, price, monthlyGoal })
    .returning();

  const inserted = await db
    .insert(planSteps)
    .values(
      stageRows.map((s, i) => {
        const g = guideByKey.get(s.key);
        return {
          planId: plan.id,
          stageKey: s.key,
          title: g ? g.headline : s.name,
          detail: g
            ? `${g.deliverable} · ${g.duration}`
            : s.tagline,
          done: false,
          sortOrder: i,
        };
      }),
    )
    .returning();

  return NextResponse.json(
    {
      plan: {
        ...plan,
        createdAt: plan.createdAt.toISOString(),
        steps: [...inserted].sort((a, b) => a.sortOrder - b.sortOrder),
      },
    },
    { status: 201 },
  );
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}
