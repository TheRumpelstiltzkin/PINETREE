import "dotenv/config";
import { seedAll } from "./seed-data";

seedAll()
  .then((counts) => {
    console.log(
      `Seeded ${counts.products} products, ${counts.stages} stages, ${counts.guides} guides.`,
    );
    process.exit(0);
  })
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
