-- AlterTable
ALTER TABLE "profiles" ADD COLUMN     "userName" TEXT,
ALTER COLUMN "bio" DROP NOT NULL;
