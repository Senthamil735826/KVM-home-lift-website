import dotenv from "dotenv";

dotenv.config({
  path: ".env.local",
});

console.log(
  "DATABASE_URL loaded:",
  !!process.env.DATABASE_URL
);

import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    "DATABASE_URL is missing. Check .env.local"
  );
}

const adapter = new PrismaNeon({
  connectionString,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  console.log("Adding products...");

  await prisma.product.createMany({
    data: [
      {
        name: "Home Lift",
        description:
          "Elegant and compact lift solutions designed to bring everyday comfort to your home.",
        status: "Active",
        image: "/images/home3.jpeg",
      },
      {
        name: "Villa Lift",
        description:
          "Premium residential lift solutions that blend seamlessly with modern villa interiors.",
        status: "Active",
        image: "/images/villa2.jpeg",
      },
      {
        name: "Residential Lift",
        description:
          "Practical vertical mobility solutions for residential buildings and low-rise spaces.",
        status: "Active",
        image: "/images/residential.jpeg",
      },
    ],
  });

  console.log("Products added successfully!");
}

main()
  .catch((error) => {
    console.error("Seed error:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });