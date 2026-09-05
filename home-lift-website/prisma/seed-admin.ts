import dotenv from "dotenv";

dotenv.config({
  path: ".env.local",
});

import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is missing.");
}

const adapter = new PrismaNeon({
  connectionString,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  const admin = await prisma.admin.findUnique({
    where: {
      email: "admin@kvmhomelift.com",
    },
  });

  console.log("Admin found:");
  console.log(admin);
}

main()
  .catch((error) => {
    console.error("Check admin error:", error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });