// ============================================================
// CREATE / UPDATE ADMIN ACCOUNT
// ============================================================

// Load environment variables from .env.local
import dotenv from "dotenv";

dotenv.config({
  path: ".env.local",
});

// Prisma
import {
  PrismaClient,
} from "../src/generated/prisma/client";

// Neon adapter for Prisma
import {
  PrismaNeon,
} from "@prisma/adapter-neon";

// bcrypt for securely hashing the password
import bcrypt from "bcryptjs";

// ============================================================
// DATABASE CONNECTION
// ============================================================

const connectionString =
  process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    "DATABASE_URL is missing."
  );
}

// Create Neon adapter
const adapter = new PrismaNeon({
  connectionString,
});

// Create Prisma client
const prisma = new PrismaClient({
  adapter,
});

// ============================================================
// ADMIN DETAILS
// ============================================================

async function main() {

  // Admin email
  const email = "kvmhomelift@gmail.com";

  // Admin password
  // This password will be securely hashed
  // before being saved to the database.
  const password = "kvm123";

  // Admin display name
  const name =
    "Vicky";

  // Optional phone number
  const phone = "";

  // ==========================================================
  // HASH PASSWORD
  // ==========================================================

  const passwordHash =
    await bcrypt.hash(
      password,
      12
    );

  console.log(
    "Password hashed successfully."
  );

  // ==========================================================
  // CREATE OR UPDATE ADMIN
  // ==========================================================

  // If the admin already exists,
  // the password will be updated.
  //
  // If the admin doesn't exist,
  // a new admin will be created.

  const admin =
    await prisma.admin.upsert({
      where: {
        email,
      },

      // Update existing admin
      update: {
        passwordHash,
        name,
        phone,
      },

      // Create new admin
      create: {
        email,
        passwordHash,
        name,
        phone,
      },
    });

  // ==========================================================
  // SUCCESS MESSAGE
  // ==========================================================

  console.log(
    "================================="
  );

  console.log(
    "ADMIN CREATED / UPDATED"
  );

  console.log(
    "================================="
  );

  console.log(
    "ID:",
    admin.id
  );

  console.log(
    "Email:",
    admin.email
  );

  console.log(
    "Name:",
    admin.name
  );

  console.log(
    "================================="
  );

  console.log(
    "Admin password has been updated."
  );

  console.log(
    "================================="
  );
}

// ============================================================
// RUN SCRIPT
// ============================================================

main()
  .catch((error) => {

    console.error(
      "================================="
    );

    console.error(
      "CREATE ADMIN ERROR"
    );

    console.error(error);

    console.error(
      "================================="
    );

    process.exit(1);
  })
  .finally(async () => {

    // Close database connection
    await prisma.$disconnect();

  });