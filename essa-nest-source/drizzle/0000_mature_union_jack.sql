CREATE TABLE `activities` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text NOT NULL,
	`category` text NOT NULL,
	`role` text NOT NULL,
	`impact` text NOT NULL,
	`evidence` text NOT NULL,
	`hours` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `checkins` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`mood` integer NOT NULL,
	`sleep` real NOT NULL,
	`note` text NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `study_sessions` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`subject` text NOT NULL,
	`method` text NOT NULL,
	`minutes` integer NOT NULL,
	`score` integer NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `subjects` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`code` text NOT NULL,
	`color` text NOT NULL,
	`target` text NOT NULL,
	`forecast` text NOT NULL,
	`mastery` integer NOT NULL,
	`next_review` text NOT NULL,
	`focus` text NOT NULL
);
