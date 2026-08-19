CREATE TABLE `practice_logs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`subject` text NOT NULL,
	`component` text NOT NULL,
	`attempted` integer NOT NULL,
	`correct` integer NOT NULL,
	`minutes` integer NOT NULL,
	`error_type` text DEFAULT '' NOT NULL,
	`created_at` text NOT NULL
);
