import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../../..", ".env") });

console.log("DATABASE_URL:", process.env.DATABASE_URL);

export let prisma;
try {
  const adapter = new PrismaPg(process.env.DATABASE_URL);
  prisma = new PrismaClient({ adapter });
  console.log("Prisma initialized successfully");
} catch (error) {
  console.error("Prisma init failed:", error);
  process.exit(1);
}