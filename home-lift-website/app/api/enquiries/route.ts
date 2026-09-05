import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@/src/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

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
   TYPES
========================================================= */

type EnquiryStatus =
  | "New"
  | "Contacted"
  | "Site Visit"
  | "Completed";

/* =========================================================
   GET
   /api/enquiries

   Get all enquiries
========================================================= */

export async function GET() {
  try {
    const enquiries = await prisma.enquiry.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(enquiries, {
      status: 200,
      headers: {
        "Cache-Control":
          "no-store, no-cache, must-revalidate",
      },
    });
  } catch (error) {
    console.error("GET enquiries error:", error);

    return NextResponse.json(
      {
        message: "Failed to load enquiries.",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================
   POST
   /api/enquiries

   Create a new enquiry
========================================================= */

export async function POST(
  request: NextRequest
) {
  try {
    const body = await request.json();

    const name = String(
      body.name || ""
    ).trim();

    const phone = String(
      body.phone || ""
    ).trim();

    const email = String(
      body.email || ""
    ).trim();

    const address = String(
      body.address || ""
    ).trim();

    const requirement = String(
      body.requirement || ""
    ).trim();

    const message = String(
      body.message || ""
    ).trim();

    /* -------------------------
       Validation
    ------------------------- */

    if (!name) {
      return NextResponse.json(
        {
          message: "Name is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!phone) {
      return NextResponse.json(
        {
          message: "Phone number is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!requirement) {
      return NextResponse.json(
        {
          message: "Requirement is required.",
        },
        {
          status: 400,
        }
      );
    }

    /* -------------------------
       Create enquiry
    ------------------------- */

    const enquiry =
      await prisma.enquiry.create({
        data: {
          name,
          phone,
          email,
          address,
          requirement,
          message,
          status: "New",
        },
      });

    return NextResponse.json(
      {
        success: true,
        message:
          "Enquiry submitted successfully.",
        enquiry,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "POST enquiry error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to submit enquiry.",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================
   PATCH
   /api/enquiries

   Update enquiry status
========================================================= */

export async function PATCH(
  request: NextRequest
) {
  try {
    const body = await request.json();

    const id = Number(body.id);

    const status =
      body.status as EnquiryStatus;

    /* -------------------------
       Validate ID
    ------------------------- */

    if (!Number.isFinite(id)) {
      return NextResponse.json(
        {
          message:
            "Invalid enquiry ID.",
        },
        {
          status: 400,
        }
      );
    }

    /* -------------------------
       Validate status
    ------------------------- */

    const validStatuses: EnquiryStatus[] = [
      "New",
      "Contacted",
      "Site Visit",
      "Completed",
    ];

    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        {
          message:
            "Invalid enquiry status.",
        },
        {
          status: 400,
        }
      );
    }

    /* -------------------------
       Check enquiry
    ------------------------- */

    const existingEnquiry =
      await prisma.enquiry.findUnique({
        where: {
          id,
        },
      });

    if (!existingEnquiry) {
      return NextResponse.json(
        {
          message:
            "Enquiry not found.",
        },
        {
          status: 404,
        }
      );
    }

    /* -------------------------
       Update status
    ------------------------- */

    const enquiry =
      await prisma.enquiry.update({
        where: {
          id,
        },
        data: {
          status,
        },
      });

    return NextResponse.json(
      {
        success: true,
        message:
          "Status updated successfully.",
        enquiry,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "PATCH enquiry error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to update status.",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================
   DELETE
   /api/enquiries?id=123

   Delete an enquiry
========================================================= */

export async function DELETE(
  request: NextRequest
) {
  try {
    const id = Number(
      request.nextUrl.searchParams.get(
        "id"
      )
    );

    /* -------------------------
       Validate ID
    ------------------------- */

    if (!Number.isFinite(id)) {
      return NextResponse.json(
        {
          message:
            "Invalid enquiry ID.",
        },
        {
          status: 400,
        }
      );
    }

    /* -------------------------
       Check enquiry
    ------------------------- */

    const existingEnquiry =
      await prisma.enquiry.findUnique({
        where: {
          id,
        },
      });

    if (!existingEnquiry) {
      return NextResponse.json(
        {
          message:
            "Enquiry not found.",
        },
        {
          status: 404,
        }
      );
    }

    /* -------------------------
       Delete enquiry
    ------------------------- */

    await prisma.enquiry.delete({
      where: {
        id,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Enquiry deleted successfully.",
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "DELETE enquiry error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to delete enquiry.",
      },
      {
        status: 500,
      }
    );
  }
}