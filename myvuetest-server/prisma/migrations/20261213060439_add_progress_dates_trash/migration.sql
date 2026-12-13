-- AlterTable
ALTER TABLE `media_item` ADD COLUMN `deleted_at` DATETIME(3) NULL,
    ADD COLUMN `finished_at` DATETIME(3) NULL,
    ADD COLUMN `progress_current` INTEGER NULL,
    ADD COLUMN `progress_total` INTEGER NULL,
    ADD COLUMN `started_at` DATETIME(3) NULL;

-- CreateIndex
CREATE INDEX `media_item_user_id_deleted_at_idx` ON `media_item`(`user_id`, `deleted_at`);
