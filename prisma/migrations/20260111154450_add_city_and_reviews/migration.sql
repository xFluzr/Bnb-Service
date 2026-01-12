/*
  Warnings:

  - A unique constraint covering the columns `[room_number]` on the table `Room` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Room" ADD COLUMN     "city" TEXT NOT NULL DEFAULT 'Rzeszów',
ADD COLUMN     "reviews_count" INTEGER NOT NULL DEFAULT 0,
ALTER COLUMN "room_name" SET DATA TYPE TEXT,
ALTER COLUMN "type" SET DATA TYPE TEXT,
ALTER COLUMN "rating" SET DATA TYPE DOUBLE PRECISION;

-- CreateIndex
CREATE UNIQUE INDEX "Room_room_number_key" ON "Room"("room_number");
