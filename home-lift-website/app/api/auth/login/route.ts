import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@/src/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import bcrypt from "bcryptjs";

export const dynamic = "force-dynamic";

/* =========================================================
   PRISMA CLIENT
========================================================= */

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

/* =========================================================
   CORS
========================================================= */

function getCorsHeaders(request: NextRequest) {
  const origin = request.headers.get("origin");

  /*
   * Allow Expo Web development servers.
   *
   * Expo commonly uses:
   * http://localhost:8081
   * http://localhost:8082
   * etc.
   */

  const isExpoLocalhost =
    origin &&
    /^http:\/\/localhost:\d+$/.test(origin);

  /*
   * Allow your laptop IP during local development.
   */

  const isLaptopOrigin =
    origin &&
    /^http:\/\/192\.168\.29\.90:\d+$/.test(
      origin
    );

  const allowedOrigin =
    isExpoLocalhost || isLaptopOrigin
      ? origin
      : null;

  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods":
      "POST, OPTIONS",

    "Access-Control-Allow-Headers":
      "Content-Type",

    "Access-Control-Allow-Credentials":
      "true",
  };

  if (allowedOrigin) {
    headers[
      "Access-Control-Allow-Origin"
    ] = allowedOrigin;

    headers["Vary"] = "Origin";
  }

  return headers;
}

/* =========================================================
   OPTIONS
   Browser CORS preflight
========================================================= */

export async function OPTIONS(
  request: NextRequest
) {
  return new NextResponse(null, {
    status: 204,
    headers: getCorsHeaders(request),
  });
}

/* =========================================================
   POST
   /api/auth/login
========================================================= */

export async function POST(
  request: NextRequest
) {
  const corsHeaders =
    getCorsHeaders(request);

  try {
    console.log(
      "================================="
    );

    console.log(
      "ADMIN LOGIN REQUEST"
    );

    console.log(
      "Origin:",
      request.headers.get("origin")
    );

    /* =====================================================
       READ REQUEST BODY
    ===================================================== */

    const body = await request.json();

    const email = String(
      body.email || ""
    )
      .trim()
      .toLowerCase();

    const password = String(
      body.password || ""
    );

    console.log(
      "Email:",
      email
    );

    console.log(
      "Password received:",
      password
        ? "YES"
        : "NO"
    );

    /* =====================================================
       VALIDATION
    ===================================================== */

    if (!email || !password) {
      console.log(
        "Missing email or password"
      );

      return NextResponse.json(
        {
          success: false,
          message:
            "Email and password are required.",
        },
        {
          status: 400,
          headers: corsHeaders,
        }
      );
    }

    /* =====================================================
       FIND ADMIN
    ===================================================== */

    console.log(
      "Looking for admin..."
    );

    const admin =
      await prisma.admin.findUnique({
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
            hasPasswordHash:
              Boolean(
                admin.passwordHash
              ),
          }
        : null
    );

    if (!admin) {
      console.log(
        "ADMIN NOT FOUND"
      );

      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid email or password.",
        },
        {
          status: 401,
          headers: corsHeaders,
        }
      );
    }

    /* =====================================================
       CHECK PASSWORD
    ===================================================== */

    console.log(
      "Checking password with bcrypt..."
    );

    const passwordValid =
      await bcrypt.compare(
        password,
        admin.passwordHash
      );

    console.log(
      "Password valid:",
      passwordValid
    );

    if (!passwordValid) {
      console.log(
        "INVALID PASSWORD"
      );

      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid email or password.",
        },
        {
          status: 401,
          headers: corsHeaders,
        }
      );
    }

    /* =====================================================
       LOGIN SUCCESS
    ===================================================== */

    console.log(
      "LOGIN SUCCESS"
    );

    const response =
      NextResponse.json(
        {
          success: true,

          message:
            "Login successful.",

          admin: {
            id: admin.id,
            name: admin.name,
            email: admin.email,
          },
        },
        {
          status: 200,
          headers: corsHeaders,
        }
      );

    /* =====================================================
       SESSION COOKIE
    ===================================================== */

    response.cookies.set({
      name: "kvm_admin_session",

      value: String(
        admin.id
      ),

      httpOnly: true,

      /*
       * Local development:
       * HTTP is being used, so secure = false.
       *
       * Production:
       * HTTPS is used on Vercel, so secure = true.
       */

      secure:
        process.env.NODE_ENV ===
        "production",

      /*
       * Lax works for normal same-site
       * browser navigation.
       */

      sameSite: "lax",

      path: "/",

      /*
       * 24 hours
       */

      maxAge:
        60 * 60 * 24,
    });

    console.log(
      "Session cookie created."
    );

    console.log(
      "================================="
    );

    return response;
  } catch (error) {
    console.error(
      "================================="
    );

    console.error(
      "ADMIN LOGIN ERROR"
    );

    console.error(error);

    console.error(
      "================================="
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to login. Please try again.",
      },
      {
        status: 500,
        headers: corsHeaders,
      }
    );
  }
}