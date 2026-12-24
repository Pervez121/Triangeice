-- CreateEnum
CREATE TYPE "Section" AS ENUM ('PROJECT', 'INSIGHT', 'DATASET', 'CONTRIBUTOR', 'FOCUS', 'MEDIA', 'SETTINGS');

-- AlterEnum
ALTER TYPE "Role" ADD VALUE 'DISABLED';

-- AlterEnum
ALTER TYPE "SubmissionKind" ADD VALUE 'COLLABORATION';

-- AlterTable

-- AlterTable
ALTER TABLE "submissions" ADD COLUMN     "handled" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "entries" (
    "section" "Section" NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "fields" JSONB NOT NULL,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "entries_pkey" PRIMARY KEY ("section","slug")
);

-- CreateIndex
CREATE INDEX "entries_section_published_idx" ON "entries"("section", "published");
