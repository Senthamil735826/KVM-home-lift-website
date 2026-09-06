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

// ------------------------------------------------------------
// POST /api/admin/change-password
// ------------------------------------------------------------

export async function POST(request: NextRequest) {
  try {
    console.log("=================================");
    console.log("CHANGE ADMIN PASSWORD");

    // --------------------------------------------------------
    // READ BODY
    // --------------------------------------------------------

    let body: {
      currentPassword?: string;
      newPassword?: string;
    };

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid JSON request.",
        },
        { status: 400 }
      );
    }

    const currentPassword = String(
      body.currentPassword ?? ""
    ).trim();

    const newPassword = String(
      body.newPassword ?? ""
    );

    // --------------------------------------------------------
    // VALIDATION
    // --------------------------------------------------------

    if (!currentPassword) {
      return NextResponse.json(
        {
          success: false,
          message: "Current password is required.",
        },
        { status: 400 }
      );
    }

    if (!newPassword) {
      return NextResponse.json(
        {
          success: false,
          message: "New password is required.",
        },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        {
          success: false,
          message:
            "New password must be at least 6 characters.",
        },
        { status: 400 }
      );
    }

    if (currentPassword === newPassword) {
      return NextResponse.json(
        {
          success: false,
          message:
            "New password must be different from your current password.",
        },
        { status: 400 }
      );
    }

    // --------------------------------------------------------
    // GET ADMIN SESSION
    // --------------------------------------------------------

    const sessionCookie =
      request.cookies.get("kvm_admin_session");

    if (!sessionCookie?.value) {
      console.log("ADMIN SESSION NOT FOUND");

      return NextResponse.json(
        {
          success: false,
          message:
            "Admin session not found. Please login again.",
        },
        { status: 401 }
      );
    }

    const adminId = Number(
      sessionCookie.value
    );

    if (!Number.isInteger(adminId)) {
      console.log(
        "INVALID ADMIN SESSION:",
        sessionCookie.value
      );

      return NextResponse.json(
        {
          success: false,
          message: "Invalid admin session.",
        },
        { status: 401 }
      );
    }

    console.log("Admin ID:", adminId);

    // --------------------------------------------------------
    // FIND ADMIN
    // --------------------------------------------------------

    const admin =
      await prisma.admin.findUnique({
        where: {
          id: adminId,
        },
      });

    if (!admin) {
      console.log("ADMIN NOT FOUND");

      return NextResponse.json(
        {
          success: false,
          message:
            "Admin account not found.",
        },
        { status: 404 }
      );
    }

    console.log(
      "Admin found:",
      admin.email
    );

    // --------------------------------------------------------
    // CHECK CURRENT PASSWORD
    // --------------------------------------------------------

    const currentPasswordValid =
      await bcrypt.compare(
        currentPassword,
        admin.passwordHash
      );

    console.log(
      "Current password valid:",
      currentPasswordValid
    );

    if (!currentPasswordValid) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Current password is incorrect.",
        },
        { status: 400 }
      );
    }

    // --------------------------------------------------------
    // HASH NEW PASSWORD
    // --------------------------------------------------------

    const newPasswordHash =
      await bcrypt.hash(
        newPassword,
        12
      );

    // --------------------------------------------------------
    // UPDATE DATABASE
    // --------------------------------------------------------

    await prisma.admin.update({
      where: {
        id: admin.id,
      },
      data: {
        passwordHash:
          newPasswordHash,
      },
    });

    console.log(
      "ADMIN PASSWORD UPDATED SUCCESSFULLY"
    );

    console.log("=================================");

    return NextResponse.json(
      {
        success: true,
        message:
          "Password changed successfully.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "================================="
    );

    console.error(
      "CHANGE PASSWORD ERROR:",
      error
    );

    console.error(
      "================================="
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to change password. Please try again.",
      },
      { status: 500 }
    );
  }
}

// ------------------------------------------------------------
// GET - API TEST
// ------------------------------------------------------------

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      message:
        "Change-password API is working.",
      endpoint:
        "/api/admin/change-password",
      method:
        "POST",
    },
    { status: 200 }
  );
}