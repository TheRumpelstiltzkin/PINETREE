import { NextRequest, NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { ensureSeeded } from "@/db/ensure";
import { planSteps } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function PATCH(
  req: NextRequest,
  ctx: { params: Promise<{ id: string; stepId: string }> },
) {
  await ensureSeeded();
  const { id, stepId } = await ctx.params;

  const body = (await req.json().catch(() => null)) as {
    done?: boolean;
  } | null;
  if (!body || typeof body.done !== "boolean") {
    return NextResponse.json(
      { error: "Boolean 'done' is required." },
      { status: 400 },
    );
  }

  const [updated] = await db
    .update(planSteps)
    .set({ done: body.done })
    .where(and(eq(planSteps.id, stepId), eq(planSteps.planId, id)))
    .returning();

  if (!updated) {
    return NextResponse.json({ error: "Step not found." }, { status: 404 });
  }
  return NextResponse.json({ step: updated });
}
