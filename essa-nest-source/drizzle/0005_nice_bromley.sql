CREATE TABLE `component_settings` (
	`component_id` text PRIMARY KEY NOT NULL,
	`custom_title` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `habit_checkins` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`habit_id` text NOT NULL,
	`checkin_date` text NOT NULL,
	`completed` integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_habit_checkins_habit_date` ON `habit_checkins` (`habit_id`,`checkin_date`);--> statement-breakpoint
CREATE TABLE `recall_cards` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`subject` text NOT NULL,
	`question` text NOT NULL,
	`answer` text NOT NULL,
	`next_review` text NOT NULL,
	`interval_days` integer DEFAULT 0 NOT NULL,
	`last_rating` integer DEFAULT 0 NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_recall_cards_next_review` ON `recall_cards` (`next_review`,`id`);--> statement-breakpoint
CREATE TABLE `recall_reviews` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`card_id` integer NOT NULL,
	`rating` integer NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_recall_reviews_card_id` ON `recall_reviews` (`card_id`,`id`);