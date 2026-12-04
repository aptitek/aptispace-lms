CREATE TABLE `affiliations` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`institution_id` text NOT NULL,
	`cohort_id` text,
	`institutional_email` text NOT NULL,
	`role` text DEFAULT 'student' NOT NULL,
	`state` text DEFAULT 'active' NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`institution_id`) REFERENCES `institutions`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`cohort_id`) REFERENCES `cohorts`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `idx_affiliations_user_id` ON `affiliations` (`user_id`);--> statement-breakpoint
CREATE INDEX `idx_affiliations_institution_id` ON `affiliations` (`institution_id`);--> statement-breakpoint
CREATE INDEX `idx_affiliations_cohort_id` ON `affiliations` (`cohort_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `idx_affiliations_user_institution` ON `affiliations` (`user_id`,`institution_id`);--> statement-breakpoint
CREATE TABLE `app_items` (
	`id` integer PRIMARY KEY NOT NULL,
	`title` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `auth_sessions` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`session_token_hash` text NOT NULL,
	`user_agent` text,
	`ip_hash` text,
	`device_label` text NOT NULL,
	`issued_at` integer NOT NULL,
	`expires_at` integer NOT NULL,
	`last_extended_at` integer NOT NULL,
	`revoked_at` integer,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_auth_sessions_token_hash` ON `auth_sessions` (`session_token_hash`);--> statement-breakpoint
CREATE INDEX `idx_auth_sessions_user_id` ON `auth_sessions` (`user_id`);--> statement-breakpoint
CREATE INDEX `idx_auth_sessions_user_expires` ON `auth_sessions` (`user_id`,`expires_at`);--> statement-breakpoint
CREATE INDEX `idx_auth_sessions_expires_at` ON `auth_sessions` (`expires_at`);--> statement-breakpoint
CREATE TABLE `cohorts` (
	`id` text PRIMARY KEY NOT NULL,
	`institution_id` text NOT NULL,
	`name` text NOT NULL,
	`diploma` text,
	`academic_year` integer,
	`start_at` integer,
	`end_at` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`institution_id`) REFERENCES `institutions`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_cohorts_institution_id` ON `cohorts` (`institution_id`);--> statement-breakpoint
CREATE TABLE `error_groups` (
	`id` text PRIMARY KEY NOT NULL,
	`fingerprint` text NOT NULL,
	`code` text NOT NULL,
	`severity` text NOT NULL,
	`route` text NOT NULL,
	`normalized_message` text NOT NULL,
	`occurrences` integer DEFAULT 1 NOT NULL,
	`first_seen_at` integer NOT NULL,
	`last_seen_at` integer NOT NULL,
	`last_trace_id` text NOT NULL,
	`sample_r2_key` text,
	`last_user_id` text,
	`status` text DEFAULT 'open' NOT NULL,
	FOREIGN KEY (`last_user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_error_groups_fingerprint` ON `error_groups` (`fingerprint`);--> statement-breakpoint
CREATE INDEX `idx_error_groups_severity_last_seen` ON `error_groups` (`severity`,`last_seen_at`);--> statement-breakpoint
CREATE INDEX `idx_error_groups_last_user_id` ON `error_groups` (`last_user_id`);--> statement-breakpoint
CREATE TABLE `institutions` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`slug` text NOT NULL,
	`type` text DEFAULT 'academic' NOT NULL,
	`logo_key` text,
	`email_domain` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_institutions_slug` ON `institutions` (`slug`);--> statement-breakpoint
CREATE TABLE `login_rate_limits` (
	`scope_key` text PRIMARY KEY NOT NULL,
	`attempts` integer DEFAULT 0 NOT NULL,
	`window_started_at` integer NOT NULL,
	`locked_until` integer,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_login_rate_limits_locked_until` ON `login_rate_limits` (`locked_until`);--> statement-breakpoint
CREATE TABLE `user_settings` (
	`user_id` text PRIMARY KEY NOT NULL,
	`locale` text DEFAULT 'fr' NOT NULL,
	`theme_name` text DEFAULT 'solarized' NOT NULL,
	`theme_mode` text DEFAULT 'system' NOT NULL,
	`motion_preference` text DEFAULT 'full' NOT NULL,
	`contrast_preference` text DEFAULT 'standard' NOT NULL,
	`etag` text NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_user_settings_user_id` ON `user_settings` (`user_id`);--> statement-breakpoint
CREATE INDEX `idx_user_settings_updated_at` ON `user_settings` (`updated_at`);--> statement-breakpoint
CREATE TABLE `users` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`password_hash` text,
	`first_name` text NOT NULL,
	`last_name` text NOT NULL,
	`display_name` text,
	`avatar_key` text,
	`global_role` text DEFAULT 'student' NOT NULL,
	`account_status` text DEFAULT 'active' NOT NULL,
	`last_seen_at` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_users_email` ON `users` (`email`);--> statement-breakpoint
CREATE INDEX `idx_users_role_status` ON `users` (`global_role`,`account_status`);