import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { ensureSeeded } from "@/db/ensure";
import { plans } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function DELETE(
  _req: NextRequest,
  ctx: { params: Promise<{ id: string }> },
) {
  await ensureSeeded();
  const { id } = await ctx.params;

  const deleted = await db
    .delete(plans)
    .where(eq(plans.id, id))
    .returning({ id: plans.id });

  if (deleted.length === 0) {
    return NextResponse.json({ error: "Plan not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
