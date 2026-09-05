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

type ProjectStatus =
  | "Completed"
  | "Ongoing"
  | "Inactive";

const validStatuses: ProjectStatus[] = [
  "Completed",
  "Ongoing",
  "Inactive",
];

/* =========================================================
   ADMIN AUTHENTICATION
========================================================= */

async function authenticateAdmin(
  request: NextRequest
) {
  try {
    const session = request.cookies.get(
      "kvm_admin_session"
    );

    if (!session?.value) {
      return null;
    }

    const adminId = Number(session.value);

    if (
      !Number.isInteger(adminId) ||
      adminId <= 0
    ) {
      return null;
    }

    const admin =
      await prisma.admin.findUnique({
        where: {
          id: adminId,
        },
        select: {
          id: true,
          email: true,
          name: true,
        },
      });

    return admin ?? null;
  } catch (error) {
    console.error(
      "Admin authentication error:",
      error
    );

    return null;
  }
}

/* =========================================================
   UNAUTHORIZED RESPONSE
========================================================= */

function unauthorizedResponse() {
  return NextResponse.json(
    {
      success: false,
      message:
        "Unauthorized. Please login.",
    },
    {
      status: 401,
    }
  );
}

/* =========================================================
   GET
   /api/projects

   Get all projects
========================================================= */

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: {
        id: "asc",
      },
    });

    return NextResponse.json(projects, {
      status: 200,
      headers: {
        "Cache-Control":
          "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  } catch (error) {
    console.error("GET projects error:", error);

    return NextResponse.json(
      {
        message: "Failed to load projects.",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================
   POST
   /api/projects

   Create a project
========================================================= */

export async function POST(
  request: NextRequest
) {
  try {
    const admin =
      await authenticateAdmin(request);

    if (!admin) {
      return unauthorizedResponse();
    }

    const body =
      await request.json();

    const title = String(
      body.title || ""
    ).trim();

    const location = String(
      body.location || ""
    ).trim();

    const type = String(
      body.type || ""
    ).trim();

    const description = String(
      body.description || ""
    ).trim();

    const image = String(
      body.image || ""
    ).trim();

    const status: ProjectStatus =
      validStatuses.includes(body.status)
        ? body.status
        : "Completed";

    /* -------------------------
       Validation
    ------------------------- */

    if (!title) {
      return NextResponse.json(
        {
          message:
            "Project title is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!location) {
      return NextResponse.json(
        {
          message:
            "Project location is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!type) {
      return NextResponse.json(
        {
          message:
            "Project type is required.",
        },
        {
          status: 400,
        }
      );
    }

    /* -------------------------
       Create project
    ------------------------- */

    const project =
      await prisma.project.create({
        data: {
          title,
          location,
          type,
          description,
          status,
          image,
        },
      });

    return NextResponse.json(
      {
        success: true,
        message:
          "Project created successfully.",
        project,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "POST projects error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to create project.",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================
   PATCH
   /api/projects

   Update a project
========================================================= */

export async function PATCH(
  request: NextRequest
) {
  try {
    const admin =
      await authenticateAdmin(request);

    if (!admin) {
      return unauthorizedResponse();
    }

    const body =
      await request.json();

    const id = Number(body.id);

    /* -------------------------
       Validate ID
    ------------------------- */

    if (!Number.isFinite(id)) {
      return NextResponse.json(
        {
          message:
            "Invalid project ID.",
        },
        {
          status: 400,
        }
      );
    }

    /* -------------------------
       Find project
    ------------------------- */

    const existingProject =
      await prisma.project.findUnique({
        where: {
          id,
        },
      });

    if (!existingProject) {
      return NextResponse.json(
        {
          message:
            "Project not found.",
        },
        {
          status: 404,
        }
      );
    }

    /* -------------------------
       Prepare values
    ------------------------- */

    const title =
      body.title !== undefined
        ? String(body.title).trim()
        : existingProject.title;

    const location =
      body.location !== undefined
        ? String(body.location).trim()
        : existingProject.location;

    const type =
      body.type !== undefined
        ? String(body.type).trim()
        : existingProject.type;

    const description =
      body.description !== undefined
        ? String(body.description).trim()
        : existingProject.description;

    const image =
      body.image !== undefined
        ? String(body.image).trim()
        : existingProject.image;

    const status: ProjectStatus =
      body.status !== undefined
        ? validStatuses.includes(
            body.status
          )
          ? body.status
          : (existingProject.status as ProjectStatus)
        : (existingProject.status as ProjectStatus);

    /* -------------------------
       Validation
    ------------------------- */

    if (!title) {
      return NextResponse.json(
        {
          message:
            "Project title is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!location) {
      return NextResponse.json(
        {
          message:
            "Project location is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!type) {
      return NextResponse.json(
        {
          message:
            "Project type is required.",
        },
        {
          status: 400,
        }
      );
    }

    /* -------------------------
       Update project
    ------------------------- */

    const project =
      await prisma.project.update({
        where: {
          id,
        },
        data: {
          title,
          location,
          type,
          description,
          status,
          image,
        },
      });

    return NextResponse.json(
      {
        success: true,
        message:
          "Project updated successfully.",
        project,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "PATCH projects error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to update project.",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================
   DELETE
   /api/projects?id=123

   Delete a project
========================================================= */

export async function DELETE(
  request: NextRequest
) {
  try {
    const admin =
      await authenticateAdmin(request);

    if (!admin) {
      return unauthorizedResponse();
    }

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
            "Invalid project ID.",
        },
        {
          status: 400,
        }
      );
    }

    /* -------------------------
       Find project
    ------------------------- */

    const existingProject =
      await prisma.project.findUnique({
        where: {
          id,
        },
      });

    if (!existingProject) {
      return NextResponse.json(
        {
          message:
            "Project not found.",
        },
        {
          status: 404,
        }
      );
    }

    /* -------------------------
       Delete project
    ------------------------- */

    await prisma.project.delete({
      where: {
        id,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Project deleted successfully.",
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "DELETE projects error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to delete project.",
      },
      {
        status: 500,
      }
    );
  }
}