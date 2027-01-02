/*
  Warnings:

  - You are about to drop the column `img_data` on the `post` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "post" DROP COLUMN "img_data",
ADD COLUMN     "postMediaId" TEXT;

-- CreateTable
CREATE TABLE "postMedia" (
    "id" TEXT NOT NULL,
    "publicId" TEXT NOT NULL,
    "format" TEXT,
    "userId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "thumbnailUrl" TEXT,
    "duration" DOUBLE PRECISION,
    "version" INTEGER NOT NULL,

    CONSTRAINT "postMedia_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "postMedia_publicId_key" ON "postMedia"("publicId");

-- CreateIndex
CREATE UNIQUE INDEX "postMedia_userId_key" ON "postMedia"("userId");

-- AddForeignKey
ALTER TABLE "post" ADD CONSTRAINT "post_postMediaId_fkey" FOREIGN KEY ("postMediaId") REFERENCES "postMedia"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "postMedia" ADD CONSTRAINT "postMedia_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
