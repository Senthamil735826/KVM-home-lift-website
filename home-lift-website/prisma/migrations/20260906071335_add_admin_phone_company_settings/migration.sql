-- AlterTable
ALTER TABLE "Admin" ADD COLUMN     "phone" TEXT NOT NULL DEFAULT '';

-- CreateTable
CREATE TABLE "CompanySettings" (
    "id" INTEGER NOT NULL,
    "name" TEXT NOT NULL DEFAULT 'KVM Home Lift',
    "phone" TEXT NOT NULL DEFAULT '',
    "email" TEXT NOT NULL DEFAULT '',
    "address" TEXT NOT NULL DEFAULT '',
    "emailNewEnquiry" BOOLEAN NOT NULL DEFAULT true,
    "smsNewEnquiry" BOOLEAN NOT NULL DEFAULT true,
    "emailSiteVisit" BOOLEAN NOT NULL DEFAULT true,
    "smsSiteVisit" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CompanySettings_pkey" PRIMARY KEY ("id")
);
