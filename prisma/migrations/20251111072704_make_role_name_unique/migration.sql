/*
  Warnings:

  - You are about to drop the `_refreshtokentouser` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[roleName]` on the table `Role` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE `_refreshtokentouser` DROP FOREIGN KEY `_RefreshTokenToUser_A_fkey`;

-- DropForeignKey
ALTER TABLE `_refreshtokentouser` DROP FOREIGN KEY `_RefreshTokenToUser_B_fkey`;

-- DropTable
DROP TABLE `_refreshtokentouser`;

-- CreateIndex
CREATE UNIQUE INDEX `Role_roleName_key` ON `Role`(`roleName`);

-- AddForeignKey
ALTER TABLE `RefreshToken` ADD CONSTRAINT `RefreshToken_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
