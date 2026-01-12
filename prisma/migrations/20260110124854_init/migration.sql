-- AlterTable
ALTER TABLE "Booking" ALTER COLUMN "status" SET DEFAULT 'confirmed';

-- AlterTable
ALTER TABLE "Customers" ALTER COLUMN "telephone" SET DATA TYPE VARCHAR(20);

-- AlterTable
ALTER TABLE "Payment" ALTER COLUMN "payment_date" SET DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "Room" ALTER COLUMN "room_name" DROP NOT NULL,
ALTER COLUMN "rating" DROP NOT NULL;
