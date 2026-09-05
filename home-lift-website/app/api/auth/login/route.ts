import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@/src/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import bcrypt from "bcryptjs";

export const dynamic = "force-dynamic";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is missing.");
}

const adapter = new PrismaNeon({
  connectionString,
});

const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export async function POST(request: NextRequest) {
  try {
    console.log("=================================");
    console.log("ADMIN LOGIN REQUEST");

    const body = await request.json();

    const email = String(body.email || "")
      .trim()
      .toLowerCase();

    const password = String(body.password || "");

    console.log("Email:", email);
    console.log("Password received:", password ? "YES" : "NO");

    if (!email || !password) {
      console.log("Missing email or password");

      return NextResponse.json(
        {
          message: "Email and password are required.",
        },
        { status: 400 }
      );
    }

    console.log("Looking for admin...");

    const admin = await prisma.admin.findUnique({
      where: {
        email,
      },
    });

    console.log(
      "Admin found:",
      admin
        ? {
            id: admin.id,
            email: admin.email,
            name: admin.name,
            hasPasswordHash: !!admin.passwordHash,
          }
        : null
    );

    if (!admin) {
      console.log("ADMIN NOT FOUND");

      return NextResponse.json(
        {
          message: "Invalid email or password.",
        },
        { status: 401 }
      );
    }

    console.log("Checking password with bcrypt...");

    const passwordValid = await bcrypt.compare(
      password,
      admin.passwordHash
    );

    console.log("Password valid:", passwordValid);

    if (!passwordValid) {
      console.log("INVALID PASSWORD");

      return NextResponse.json(
        {
          message: "Invalid email or password.",
        },
        { status: 401 }
      );
    }

    console.log("LOGIN SUCCESS");

    const response = NextResponse.json(
      {
        success: true,
        message: "Login successful.",
        admin: {
          id: admin.id,
          name: admin.name,
          email: admin.email,
        },
      },
      { status: 200 }
    );

    response.cookies.set({
      name: "kvm_admin_session",
      value: String(admin.id),
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch (error) {
    console.error("=================================");
    console.error("ADMIN LOGIN ERROR");
    console.error(error);
    console.error("=================================");

    return NextResponse.json(
      {
        message: "Unable to login. Please try again.",
      },
      { status: 500 }
    );
  }
}