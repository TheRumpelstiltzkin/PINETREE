import { db } from "./index";
import { productTypes } from "./schema";
import { seedAll } from "./seed-data";

let seedPromise: Promise<void> | null = null;

/**
 * Idempotently guarantees the catalog tables are populated. Safe to call from
 * any server route — runs at most once per process, and only seeds when the
 * product_types table is empty.
 */
export function ensureSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = (async () => {
      const rows = await db
        .select({ slug: productTypes.slug })
        .from(productTypes)
        .limit(1);
      if (rows.length === 0) {
        await seedAll();
      }
    })().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  return seedPromise;
}
