/*
  Warnings:

  - A unique constraint covering the columns `[userName]` on the table `profiles` will be added. If there are existing duplicate values, this will fail.
  - Made the column `userName` on table `profiles` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "profiles" ALTER COLUMN "userName" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "profiles_userName_key" ON "profiles"("userName");
