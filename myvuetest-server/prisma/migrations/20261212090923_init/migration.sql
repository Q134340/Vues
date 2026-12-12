-- CreateTable
CREATE TABLE `app_user` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `username` VARCHAR(50) NOT NULL,
    `password_hash` VARCHAR(100) NOT NULL,
    `nickname` VARCHAR(50) NULL,
    `theme` VARCHAR(10) NOT NULL DEFAULT 'light',
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `app_user_username_key`(`username`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `media_item` (
    `id` VARCHAR(32) NOT NULL,
    `user_id` INTEGER NOT NULL,
    `title` VARCHAR(200) NOT NULL,
    `type` ENUM('BOOK', 'MOVIE', 'MUSIC') NOT NULL,
    `creator` VARCHAR(120) NULL,
    `release_year` INTEGER NULL,
    `status` ENUM('WISH', 'DOING', 'DONE') NOT NULL DEFAULT 'WISH',
    `rating` TINYINT NOT NULL DEFAULT 0,
    `note` TEXT NULL,
    `cover_url` VARCHAR(500) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    INDEX `media_item_user_id_type_idx`(`user_id`, `type`),
    INDEX `media_item_user_id_status_idx`(`user_id`, `status`),
    INDEX `media_item_user_id_created_at_idx`(`user_id`, `created_at`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tag` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `user_id` INTEGER NOT NULL,
    `name` VARCHAR(50) NOT NULL,

    UNIQUE INDEX `tag_user_id_name_key`(`user_id`, `name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `media_item_tag` (
    `media_item_id` VARCHAR(32) NOT NULL,
    `tag_id` INTEGER NOT NULL,

    PRIMARY KEY (`media_item_id`, `tag_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `media_item` ADD CONSTRAINT `media_item_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `app_user`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `tag` ADD CONSTRAINT `tag_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `app_user`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `media_item_tag` ADD CONSTRAINT `media_item_tag_media_item_id_fkey` FOREIGN KEY (`media_item_id`) REFERENCES `media_item`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `media_item_tag` ADD CONSTRAINT `media_item_tag_tag_id_fkey` FOREIGN KEY (`tag_id`) REFERENCES `tag`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
