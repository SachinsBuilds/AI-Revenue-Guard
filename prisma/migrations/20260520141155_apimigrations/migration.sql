/*
  Warnings:

  - You are about to drop the column `apikey` on the `Project` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[apiKey]` on the table `Project` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `apiKey` to the `Project` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Project_apikey_key";

-- AlterTable
ALTER TABLE "Project" DROP COLUMN "apikey",
ADD COLUMN     "apiKey" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Project_apiKey_key" ON "Project"("apiKey");
