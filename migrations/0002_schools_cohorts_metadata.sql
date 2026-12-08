ALTER TABLE `institutions` ADD COLUMN `username_pattern` text;
--> statement-breakpoint
ALTER TABLE `cohorts` ADD COLUMN `level_year` integer;
--> statement-breakpoint
ALTER TABLE `cohorts` ADD COLUMN `tags_json` text NOT NULL DEFAULT '[]';
--> statement-breakpoint
ALTER TABLE `cohorts` ADD COLUMN `academic_year_start` integer;
--> statement-breakpoint
ALTER TABLE `cohorts` ADD COLUMN `academic_year_end` integer;
--> statement-breakpoint
CREATE INDEX `idx_cohorts_institution_year` ON `cohorts` (`institution_id`, `academic_year_start`);
