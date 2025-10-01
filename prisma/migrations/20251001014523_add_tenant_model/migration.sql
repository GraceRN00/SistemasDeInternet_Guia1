/*
  Warnings:

  - Added the required column `tenatID` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "tenatID" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "public"."Tenat" (
    "ID" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Tenat_pkey" PRIMARY KEY ("ID")
);

-- AddForeignKey
ALTER TABLE "public"."User" ADD CONSTRAINT "User_tenatID_fkey" FOREIGN KEY ("tenatID") REFERENCES "public"."Tenat"("ID") ON DELETE RESTRICT ON UPDATE CASCADE;
