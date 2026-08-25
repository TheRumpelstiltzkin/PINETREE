import { NextResponse } from "next/server";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { ensureSeeded } from "@/db/ensure";
import { productTypes, stageGuides, stages } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET() {
  await ensureSeeded();

  const [products, stageRows, guideRows] = await Promise.all([
    db.select().from(productTypes).orderBy(asc(productTypes.sortOrder)),
    db.select().from(stages).orderBy(asc(stages.sortOrder)),
    db.select().from(stageGuides),
  ]);

  return NextResponse.json({
    products,
    stages: stageRows,
    guides: guideRows.map((g) => ({
      productSlug: g.productSlug,
      stageKey: g.stageKey,
      headline: g.headline,
      tools: g.tools,
      prompt: g.prompt,
      deliverable: g.deliverable,
      duration: g.duration,
      automation: g.automation,
      kpi: g.kpi,
    })),
  });
}
