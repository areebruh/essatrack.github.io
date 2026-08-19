CREATE TABLE `focus_feedback` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`note` text NOT NULL,
	`rating` integer NOT NULL,
	`task` text NOT NULL,
	`minutes` integer NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `focus_media` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`type` text NOT NULL,
	`content` text DEFAULT '' NOT NULL,
	`label` text DEFAULT '' NOT NULL,
	`storage_key` text,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `time_blocks` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`start_time` text NOT NULL,
	`end_time` text NOT NULL,
	`label` text NOT NULL,
	`subject` text NOT NULL,
	`color` text NOT NULL,
	`planned_minutes` integer NOT NULL,
	`done_minutes` integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_time_blocks_start` ON `time_blocks` (`start_time`);