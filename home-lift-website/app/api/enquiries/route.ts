import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export const dynamic = "force-dynamic";

type EnquiryStatus =
  | "New"
  | "Contacted"
  | "Site Visit"
  | "Completed";

type Enquiry = {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  requirement: string;
  message: string;
  date: string;
  status: EnquiryStatus;
};

const dataDirectory = path.join(process.cwd(), "data");
const dataFile = path.join(dataDirectory, "enquiries.json");

async function ensureDataFile() {
  try {
    await fs.mkdir(dataDirectory, { recursive: true });

    try {
      await fs.access(dataFile);
    } catch {
      await fs.writeFile(dataFile, "[]", "utf8");
    }
  } catch (error) {
    console.error("Failed to prepare enquiry storage:", error);
    throw error;
  }
}

async function readEnquiries(): Promise<Enquiry[]> {
  await ensureDataFile();

  try {
    const file = await fs.readFile(dataFile, "utf8");

    if (!file.trim()) {
      return [];
    }

    const parsed = JSON.parse(file);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Failed to read enquiries:", error);
    return [];
  }
}

async function writeEnquiries(enquiries: Enquiry[]) {
  await ensureDataFile();

  await fs.writeFile(
    dataFile,
    JSON.stringify(enquiries, null, 2),
    "utf8"
  );
}

/*
=========================================================
GET
/api/enquiries

Returns all enquiries
=========================================================
*/

export async function GET() {
  try {
    const enquiries = await readEnquiries();

    return NextResponse.json(enquiries, {
      status: 200,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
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

/*
=========================================================
POST
/api/enquiries

Creates a new enquiry
=========================================================
*/

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();
    const address = String(body.address || "").trim();
    const requirement = String(body.requirement || "").trim();
    const message = String(body.message || "").trim();

    if (!name) {
      return NextResponse.json(
        { message: "Name is required." },
        { status: 400 }
      );
    }

    if (!phone) {
      return NextResponse.json(
        { message: "Phone number is required." },
        { status: 400 }
      );
    }

    if (!requirement) {
      return NextResponse.json(
        { message: "Requirement is required." },
        { status: 400 }
      );
    }

    const enquiries = await readEnquiries();

    const newEnquiry: Enquiry = {
      id: Date.now(),
      name,
      phone,
      email,
      address,
      requirement,
      message,
      date: new Date().toISOString(),
      status: "New",
    };

    enquiries.push(newEnquiry);

    await writeEnquiries(enquiries);

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry submitted successfully.",
        enquiry: newEnquiry,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error("POST enquiry error:", error);

    return NextResponse.json(
      {
        message: "Failed to submit enquiry.",
      },
      {
        status: 500,
      }
    );
  }
}

/*
=========================================================
PATCH
/api/enquiries

Updates enquiry status
=========================================================
*/

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();

    const id = Number(body.id);
    const status = body.status as EnquiryStatus;

    if (!Number.isFinite(id)) {
      return NextResponse.json(
        {
          message: "Invalid enquiry ID.",
        },
        {
          status: 400,
        }
      );
    }

    const validStatuses: EnquiryStatus[] = [
      "New",
      "Contacted",
      "Site Visit",
      "Completed",
    ];

    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        {
          message: "Invalid enquiry status.",
        },
        {
          status: 400,
        }
      );
    }

    const enquiries = await readEnquiries();

    const index = enquiries.findIndex(
      (enquiry) => Number(enquiry.id) === id
    );

    if (index === -1) {
      return NextResponse.json(
        {
          message: "Enquiry not found.",
        },
        {
          status: 404,
        }
      );
    }

    enquiries[index] = {
      ...enquiries[index],
      status,
    };

    await writeEnquiries(enquiries);

    return NextResponse.json(
      {
        success: true,
        message: "Status updated successfully.",
        enquiry: enquiries[index],
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error("PATCH enquiry error:", error);

    return NextResponse.json(
      {
        message: "Failed to update status.",
      },
      {
        status: 500,
      }
    );
  }
}

/*
=========================================================
DELETE
/api/enquiries?id=123

Deletes an enquiry
=========================================================
*/

export async function DELETE(request: NextRequest) {
  try {
    const id = Number(
      request.nextUrl.searchParams.get("id")
    );

    if (!Number.isFinite(id)) {
      return NextResponse.json(
        {
          message: "Invalid enquiry ID.",
        },
        {
          status: 400,
        }
      );
    }

    const enquiries = await readEnquiries();

    const exists = enquiries.some(
      (enquiry) => Number(enquiry.id) === id
    );

    if (!exists) {
      return NextResponse.json(
        {
          message: "Enquiry not found.",
        },
        {
          status: 404,
        }
      );
    }

    const updated = enquiries.filter(
      (enquiry) => Number(enquiry.id) !== id
    );

    await writeEnquiries(updated);

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry deleted successfully.",
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error("DELETE enquiry error:", error);

    return NextResponse.json(
      {
        message: "Failed to delete enquiry.",
      },
      {
        status: 500,
      }
    );
  }
}