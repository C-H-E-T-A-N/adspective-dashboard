import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import app from "./app.js";
import { connectMongo } from "./db.js";
import { seedIfEmpty } from "./seed.js";

dotenv.config({ path: path.join(path.dirname(fileURLToPath(import.meta.url)), ".env") });

const port = Number(process.env.PORT || 4000);

connectMongo({ allowMemory: true })
  .then(async () => {
    const seeded = await seedIfEmpty();
    app.listen(port, () => {
      console.log(`Adspective API on http://localhost:${port}`);
      console.log(`Demo login: ${seeded.demoEmail} / ${seeded.demoPassword}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
