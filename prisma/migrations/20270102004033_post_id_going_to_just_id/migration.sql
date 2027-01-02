/*
  Warnings:

  - You are about to drop the column `postMediaId` on the `post` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "post" DROP CONSTRAINT "post_postMediaId_fkey";

-- AlterTable
ALTER TABLE "post" DROP COLUMN "postMediaId",
ADD COLUMN     "img_dataId" TEXT;

-- AddForeignKey
ALTER TABLE "post" ADD CONSTRAINT "post_img_dataId_fkey" FOREIGN KEY ("img_dataId") REFERENCES "postMedia"("id") ON DELETE SET NULL ON UPDATE CASCADE;
