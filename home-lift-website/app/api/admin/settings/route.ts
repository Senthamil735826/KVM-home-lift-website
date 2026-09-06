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

/* =========================================================
   AUTHENTICATION
========================================================= */

async function getAdmin(request: NextRequest) {
  const session = request.cookies.get(
    "kvm_admin_session"
  );

  if (!session?.value) {
    return null;
  }

  const adminId = Number(session.value);

  if (!Number.isInteger(adminId) || adminId <= 0) {
    return null;
  }

  return prisma.admin.findUnique({
    where: {
      id: adminId,
    },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
    },
  });
}

/* =========================================================
   UNAUTHORIZED
========================================================= */

function unauthorizedResponse() {
  return NextResponse.json(
    {
      success: false,
      message: "Unauthorized. Please login.",
    },
    {
      status: 401,
    }
  );
}

/* =========================================================
   GET SETTINGS
========================================================= */

export async function GET(request: NextRequest) {
  try {
    const admin = await getAdmin(request);

    if (!admin) {
      return unauthorizedResponse();
    }

    const company = await prisma.companySettings.upsert({
      where: {
        id: 1,
      },
      update: {},
      create: {
        id: 1,
        name: "KVM Home Lift",
        emailNewEnquiry: true,
        smsNewEnquiry: true,
        emailSiteVisit: true,
        smsSiteVisit: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        profile: admin,
        company,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error(
      "GET admin settings error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load settings.",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================
   UPDATE PROFILE + COMPANY + NOTIFICATIONS
========================================================= */

export async function PUT(
  request: NextRequest
) {
  try {
    const admin = await getAdmin(request);

    if (!admin) {
      return unauthorizedResponse();
    }

    const body = await request.json();

    const profile = body.profile ?? {};
    const company = body.company ?? {};

    const name = String(
      profile.name ?? ""
    ).trim();

    const email = String(
      profile.email ?? ""
    )
      .trim()
      .toLowerCase();

    const phone = String(
      profile.phone ?? ""
    ).trim();

    if (!name) {
      return NextResponse.json(
        {
          success: false,
          message: "Admin name is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!email) {
      return NextResponse.json(
        {
          success: false,
          message: "Admin email is required.",
        },
        {
          status: 400,
        }
      );
    }

    const existingEmail =
      await prisma.admin.findFirst({
        where: {
          email,
          NOT: {
            id: admin.id,
          },
        },
      });

    if (existingEmail) {
      return NextResponse.json(
        {
          success: false,
          message:
            "This email is already used by another admin.",
        },
        {
          status: 409,
        }
      );
    }

    const updatedAdmin =
      await prisma.admin.update({
        where: {
          id: admin.id,
        },
        data: {
          name,
          email,
          phone,
        },
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
        },
      });

    const companyName = String(
      company.name ?? "KVM Home Lift"
    ).trim();

    const companyPhone = String(
      company.phone ?? ""
    ).trim();

    const companyEmail = String(
      company.email ?? ""
    )
      .trim()
      .toLowerCase();

    const companyAddress = String(
      company.address ?? ""
    ).trim();

    const updatedCompany =
      await prisma.companySettings.upsert({
        where: {
          id: 1,
        },
        update: {
          name: companyName,
          phone: companyPhone,
          email: companyEmail,
          address: companyAddress,

          emailNewEnquiry:
            company.emailNewEnquiry !== false,

          smsNewEnquiry:
            company.smsNewEnquiry !== false,

          emailSiteVisit:
            company.emailSiteVisit !== false,

          smsSiteVisit:
            company.smsSiteVisit !== false,
        },
        create: {
          id: 1,
          name: companyName,
          phone: companyPhone,
          email: companyEmail,
          address: companyAddress,

          emailNewEnquiry:
            company.emailNewEnquiry !== false,

          smsNewEnquiry:
            company.smsNewEnquiry !== false,

          emailSiteVisit:
            company.emailSiteVisit !== false,

          smsSiteVisit:
            company.smsSiteVisit !== false,
        },
      });

    return NextResponse.json(
      {
        success: true,
        message: "Settings updated successfully.",
        profile: updatedAdmin,
        company: updatedCompany,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "PUT admin settings error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update settings.",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================
   CHANGE PASSWORD
========================================================= */

export async function PATCH(
  request: NextRequest
) {
  try {
    const adminSession =
      await getAdmin(request);

    if (!adminSession) {
      return unauthorizedResponse();
    }

    const body = await request.json();

    const currentPassword = String(
      body.currentPassword ?? ""
    );

    const newPassword = String(
      body.newPassword ?? ""
    );

    const confirmPassword = String(
      body.confirmPassword ?? ""
    );

    if (
      !currentPassword ||
      !newPassword ||
      !confirmPassword
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "All password fields are required.",
        },
        {
          status: 400,
        }
      );
    }

    if (newPassword.length < 8) {
      return NextResponse.json(
        {
          success: false,
          message:
            "New password must contain at least 8 characters.",
        },
        {
          status: 400,
        }
      );
    }

    if (newPassword !== confirmPassword) {
      return NextResponse.json(
        {
          success: false,
          message:
            "New password and confirmation do not match.",
        },
        {
          status: 400,
        }
      );
    }

    const admin =
      await prisma.admin.findUnique({
        where: {
          id: adminSession.id,
        },
      });

    if (!admin) {
      return NextResponse.json(
        {
          success: false,
          message: "Admin account not found.",
        },
        {
          status: 404,
        }
      );
    }

    const passwordValid =
      await bcrypt.compare(
        currentPassword,
        admin.passwordHash
      );

    if (!passwordValid) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Current password is incorrect.",
        },
        {
          status: 401,
        }
      );
    }

    const passwordHash =
      await bcrypt.hash(
        newPassword,
        12
      );

    await prisma.admin.update({
      where: {
        id: admin.id,
      },
      data: {
        passwordHash,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Password changed successfully.",
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "PATCH admin password error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to change password.",
      },
      {
        status: 500,
      }
    );
  }
}