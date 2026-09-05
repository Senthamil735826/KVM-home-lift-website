import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@/src/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

export const dynamic = "force-dynamic";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const adapter = new PrismaNeon({
  connectionString: process.env.DATABASE_URL!,
});

const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

type ProductStatus = "Active" | "Inactive";

/* =========================================================
   GET
   /api/products
========================================================= */

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: {
        id: "asc",
      },
    });

    return NextResponse.json(products, {
      status: 200,
      headers: {
        "Cache-Control":
          "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  } catch (error) {
    console.error("GET products error:", error);

    return NextResponse.json(
      {
        message: "Failed to load products.",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================
   POST
   /api/products
========================================================= */

export async function POST(
  request: NextRequest
) {
  try {
    const body = await request.json();

    const name = String(
      body.name || ""
    ).trim();

    const description = String(
      body.description || ""
    ).trim();

    const status: ProductStatus =
      body.status === "Inactive"
        ? "Inactive"
        : "Active";

    const image = String(
      body.image || ""
    ).trim();

    if (!name) {
      return NextResponse.json(
        {
          message:
            "Product name is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!description) {
      return NextResponse.json(
        {
          message:
            "Product description is required.",
        },
        {
          status: 400,
        }
      );
    }

    const product =
      await prisma.product.create({
        data: {
          name,
          description,
          status,
          image,
        },
      });

    return NextResponse.json(
      {
        success: true,
        message:
          "Product created successfully.",
        product,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "POST products error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to create product.",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================
   PATCH
   /api/products
========================================================= */

export async function PATCH(
  request: NextRequest
) {
  try {
    const body = await request.json();

    const id = Number(body.id);

    if (!Number.isFinite(id)) {
      return NextResponse.json(
        {
          message:
            "Invalid product ID.",
        },
        {
          status: 400,
        }
      );
    }

    const name = String(
      body.name || ""
    ).trim();

    const description = String(
      body.description || ""
    ).trim();

    const status: ProductStatus =
      body.status === "Inactive"
        ? "Inactive"
        : "Active";

    const image = String(
      body.image || ""
    ).trim();

    if (!name) {
      return NextResponse.json(
        {
          message:
            "Product name is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!description) {
      return NextResponse.json(
        {
          message:
            "Product description is required.",
        },
        {
          status: 400,
        }
      );
    }

    const existingProduct =
      await prisma.product.findUnique({
        where: {
          id,
        },
      });

    if (!existingProduct) {
      return NextResponse.json(
        {
          message:
            "Product not found.",
        },
        {
          status: 404,
        }
      );
    }

    const product =
      await prisma.product.update({
        where: {
          id,
        },
        data: {
          name,
          description,
          status,
          image:
            image || existingProduct.image,
        },
      });

    return NextResponse.json(
      {
        success: true,
        message:
          "Product updated successfully.",
        product,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "PATCH products error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to update product.",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================
   DELETE
   /api/products?id=123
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

    if (!Number.isFinite(id)) {
      return NextResponse.json(
        {
          message:
            "Invalid product ID.",
        },
        {
          status: 400,
        }
      );
    }

    const existingProduct =
      await prisma.product.findUnique({
        where: {
          id,
        },
      });

    if (!existingProduct) {
      return NextResponse.json(
        {
          message:
            "Product not found.",
        },
        {
          status: 404,
        }
      );
    }

    await prisma.product.delete({
      where: {
        id,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Product deleted successfully.",
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "DELETE products error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to delete product.",
      },
      {
        status: 500,
      }
    );
  }
}