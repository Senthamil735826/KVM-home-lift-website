import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { PrismaClient } from "@/src/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

export const dynamic = "force-dynamic";

/* =========================================================
   PRISMA CLIENT
========================================================= */

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const connectionString =
  process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    "DATABASE_URL is missing."
  );
}

const adapter =
  new PrismaNeon({
    connectionString,
  });

const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
  });

if (
  process.env.NODE_ENV !==
  "production"
) {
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
   EMAIL CONFIGURATION
========================================================= */

const smtpHost =
  process.env.SMTP_HOST;

const smtpPort = Number(
  process.env.SMTP_PORT || "465"
);

const smtpUser =
  process.env.SMTP_USER;

const smtpPass =
  process.env.SMTP_PASS;

const adminEmail =
  process.env.ADMIN_EMAIL ||
  smtpUser;

/* =========================================================
   SEND NEW ENQUIRY EMAIL

   When a customer submits a new enquiry, the system
   automatically sends an email notification to the
   admin Gmail account.

   The email contains:
     - Customer name
     - Phone number
     - Email
     - Address
     - Requirement
     - Message

   This helps the admin instantly know when a new enquiry
   is received without manually checking the dashboard.
========================================================= */

async function sendNewEnquiryEmail(
  enquiry: {
    id: number;
    name: string;
    phone: string;
    email: string;
    address: string;
    requirement: string;
    message: string;
    status: string;
  }
) {
  /*
   * Email configuration is optional during development.
   *
   * If SMTP variables are not configured,
   * the enquiry will still be saved.
   */

  if (
    !smtpHost ||
    !smtpUser ||
    !smtpPass ||
    !adminEmail
  ) {
    console.warn(
      "Email notification skipped: SMTP environment variables are not configured."
    );

    return;
  }

  const transporter =
    nodemailer.createTransport({
      host: smtpHost,

      port: smtpPort,

      secure: smtpPort === 465,

      auth: {
        user: smtpUser,

        pass: smtpPass,
      },
    });

  const enquiryDate =
    new Date()
      .toLocaleDateString(
        "en-IN",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      );

  await transporter.sendMail({
    from: `"KVM Home Lift" <${smtpUser}>`,

    to: adminEmail,

    replyTo:
      enquiry.email || undefined,

    subject:
      `New Enquiry Received - ${enquiry.name}`,

    text: `
KVM HOME LIFT
New Customer Enquiry

Customer Name:
${enquiry.name}

Phone:
${enquiry.phone}

Email:
${enquiry.email || "Not provided"}

Requirement:
${enquiry.requirement}

Address:
${enquiry.address || "Not provided"}

Message:
${enquiry.message || "Not provided"}

Date:
${enquiryDate}

Status:
${enquiry.status}

Enquiry ID:
${enquiry.id}
    `.trim(),

    html: `
      <!DOCTYPE html>

      <html>
        <body
          style="
            margin:0;
            padding:0;
            background:#f1f5f9;
            font-family:Arial,Helvetica,sans-serif;
          "
        >

          <div
            style="
              max-width:650px;
              margin:30px auto;
              background:#ffffff;
              border-radius:16px;
              overflow:hidden;
              border:1px solid #e2e8f0;
            "
          >

            <div
              style="
                background:#020617;
                padding:28px;
                color:#ffffff;
              "
            >

              <div
                style="
                  color:#f59e0b;
                  font-size:13px;
                  font-weight:bold;
                  letter-spacing:1px;
                "
              >
                KVM HOME LIFT
              </div>

              <h1
                style="
                  margin:8px 0 0;
                  font-size:24px;
                "
              >
                New Customer Enquiry
              </h1>

            </div>

            <div
              style="
                padding:28px;
              "
            >

              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                style="
                  border-collapse:collapse;
                "
              >

                <tr>
                  <td
                    style="
                      padding:10px 0;
                      font-weight:bold;
                      width:150px;
                      color:#475569;
                    "
                  >
                    Customer
                  </td>

                  <td
                    style="
                      padding:10px 0;
                      color:#0f172a;
                    "
                  >
                    ${escapeHtml(
                      enquiry.name
                    )}
                  </td>
                </tr>

                <tr>
                  <td
                    style="
                      padding:10px 0;
                      font-weight:bold;
                      color:#475569;
                    "
                  >
                    Phone
                  </td>

                  <td
                    style="
                      padding:10px 0;
                      color:#0f172a;
                    "
                  >
                    ${escapeHtml(
                      enquiry.phone
                    )}
                  </td>
                </tr>

                <tr>
                  <td
                    style="
                      padding:10px 0;
                      font-weight:bold;
                      color:#475569;
                    "
                  >
                    Email
                  </td>

                  <td
                    style="
                      padding:10px 0;
                      color:#0f172a;
                    "
                  >
                    ${escapeHtml(
                      enquiry.email ||
                        "Not provided"
                    )}
                  </td>
                </tr>

                <tr>
                  <td
                    style="
                      padding:10px 0;
                      font-weight:bold;
                      color:#475569;
                    "
                  >
                    Requirement
                  </td>

                  <td
                    style="
                      padding:10px 0;
                      color:#0f172a;
                    "
                  >
                    ${escapeHtml(
                      enquiry.requirement
                    )}
                  </td>
                </tr>

                <tr>
                  <td
                    style="
                      padding:10px 0;
                      font-weight:bold;
                      color:#475569;
                    "
                  >
                    Address
                  </td>

                  <td
                    style="
                      padding:10px 0;
                      color:#0f172a;
                    "
                  >
                    ${escapeHtml(
                      enquiry.address ||
                        "Not provided"
                    )}
                  </td>
                </tr>

                <tr>
                  <td
                    style="
                      padding:10px 0;
                      font-weight:bold;
                      color:#475569;
                    "
                  >
                    Date
                  </td>

                  <td
                    style="
                      padding:10px 0;
                      color:#0f172a;
                    "
                  >
                    ${enquiryDate}
                  </td>
                </tr>

                <tr>
                  <td
                    style="
                      padding:10px 0;
                      font-weight:bold;
                      color:#475569;
                    "
                  >
                    Status
                  </td>

                  <td
                    style="
                      padding:10px 0;
                      color:#0f172a;
                    "
                  >
                    New
                  </td>
                </tr>

              </table>

              <div
                style="
                  margin-top:24px;
                  padding:18px;
                  background:#f8fafc;
                  border-radius:12px;
                "
              >

                <div
                  style="
                    font-weight:bold;
                    color:#475569;
                    margin-bottom:8px;
                  "
                >
                  Message
                </div>

                <div
                  style="
                    color:#334155;
                    white-space:pre-wrap;
                    line-height:1.6;
                  "
                >
                  ${escapeHtml(
                    enquiry.message ||
                      "Not provided"
                  )}
                </div>

              </div>

            </div>

          </div>

        </body>
      </html>
    `,
  });
}

/* =========================================================
   HTML ESCAPE
========================================================= */

function escapeHtml(
  value: string
) {
  return value
    .replace(
      /&/g,
      "&amp;"
    )
    .replace(
      /</g,
      "&lt;"
    )
    .replace(
      />/g,
      "&gt;"
    )
    .replace(
      /"/g,
      "&quot;"
    )
    .replace(
      /'/g,
      "&#039;"
    );
}

/* =========================================================
   GET
   /api/enquiries
========================================================= */

export async function GET() {
  try {
    const enquiries =
      await prisma.enquiry.findMany({
        orderBy: {
          createdAt: "desc",
        },
      });

    return NextResponse.json(
      enquiries,
      {
        status: 200,

        headers: {
          "Cache-Control":
            "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (error) {
    console.error(
      "GET enquiries error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to load enquiries.",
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

   Create new enquiry
========================================================= */

export async function POST(
  request: NextRequest
) {
  try {
    const body =
      await request.json();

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

    /* =====================================================
       VALIDATION
    ===================================================== */

    if (!name) {
      return NextResponse.json(
        {
          message:
            "Name is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!phone) {
      return NextResponse.json(
        {
          message:
            "Phone number is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!requirement) {
      return NextResponse.json(
        {
          message:
            "Requirement is required.",
        },
        {
          status: 400,
        }
      );
    }

    /* =====================================================
       CREATE ENQUIRY
    ===================================================== */

    const enquiry =
      await prisma.$queryRaw<
        Array<{
          id: number;
          name: string;
          phone: string;
          email: string;
          address: string;
          requirement: string;
          message: string;
          status: string;
          createdAt: Date;
          updatedAt: Date;
        }>
      >`
        INSERT INTO "Enquiry" (
          "name",
          "phone",
          "email",
          "address",
          "requirement",
          "message",
          "status",
          "createdAt",
          "updatedAt"
        )
        VALUES (
          ${name},
          ${phone},
          ${email},
          ${address},
          ${requirement},
          ${message},
          ${"New"},
          CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Kolkata',
          CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Kolkata'
        )
        RETURNING
          "id",
          "name",
          "phone",
          "email",
          "address",
          "requirement",
          "message",
          "status",
          "createdAt",
          "updatedAt"
      `;

    const createdEnquiry =
      enquiry[0];

    /* =====================================================
       SEND EMAIL

       IMPORTANT:
       Email failure will NOT delete or
       invalidate the enquiry.

       The enquiry is already safely
       saved in PostgreSQL.
    ===================================================== */

    try {
      await sendNewEnquiryEmail(
        createdEnquiry
      );
    } catch (emailError) {
      console.error(
        "New enquiry email failed:",
        emailError
      );
    }

    /* =====================================================
       RESPONSE
    ===================================================== */

    return NextResponse.json(
      {
        success: true,

        message:
          "Enquiry submitted successfully.",

        enquiry:
          createdEnquiry,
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
    const body =
      await request.json();

    const id =
      Number(body.id);

    const status =
      body.status as EnquiryStatus;

    /* =====================================================
       VALIDATE ID
    ===================================================== */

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

    /* =====================================================
       VALIDATE STATUS
    ===================================================== */

    const validStatuses:
      EnquiryStatus[] = [
        "New",
        "Contacted",
        "Site Visit",
        "Completed",
      ];

    if (
      !validStatuses.includes(
        status
      )
    ) {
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

    /* =====================================================
       CHECK ENQUIRY
    ===================================================== */

    const existingEnquiry =
      await prisma.enquiry.findUnique(
        {
          where: {
            id,
          },
        }
      );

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

    /* =====================================================
       UPDATE STATUS
    ===================================================== */

    const enquiry =
      await prisma.$queryRaw<
        Array<{
          id: number;
          name: string;
          phone: string;
          email: string;
          address: string;
          requirement: string;
          message: string;
          status: string;
          createdAt: Date;
          updatedAt: Date;
        }>
      >`
        UPDATE "Enquiry"
        SET
          "status" = ${status},
          "updatedAt" =
            CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Kolkata'
        WHERE "id" = ${id}
        RETURNING
          "id",
          "name",
          "phone",
          "email",
          "address",
          "requirement",
          "message",
          "status",
          "createdAt",
          "updatedAt"
      `;

    return NextResponse.json(
      {
        success: true,

        message:
          "Status updated successfully.",

        enquiry:
          enquiry[0],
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
========================================================= */

export async function DELETE(
  request: NextRequest
) {
  try {
    const id =
      Number(
        request.nextUrl.searchParams.get(
          "id"
        )
      );

    /* =====================================================
       VALIDATE ID
    ===================================================== */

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

    /* =====================================================
       CHECK ENQUIRY
    ===================================================== */

    const existingEnquiry =
      await prisma.enquiry.findUnique(
        {
          where: {
            id,
          },
        }
      );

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

    /* =====================================================
       DELETE ENQUIRY
    ===================================================== */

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