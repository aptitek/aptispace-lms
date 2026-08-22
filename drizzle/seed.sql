-- AptiSpace LMS Development Database Seed Data
-- Standard dev mock fixtures: Schools, Cohorts, Admin & Student Personas, Catalog, and Modules

-- 1. Schools
INSERT OR IGNORE INTO `schools` (`id`, `name`, `slug`, `logo_url`, `created_at`, `updated_at`)
VALUES 
  ('sch-aptispace', 'AptiSpace Academy', 'aptispace-academy', '/favicon.svg', unixepoch(), unixepoch()),
  ('sch-epitech', 'Epitech Digital', 'epitech-digital', 'https://cdn.worldvectorlogo.com/logos/epitech.svg', unixepoch(), unixepoch()),
  ('sch-polytechnique', 'École Polytechnique', 'ecole-polytechnique', NULL, unixepoch(), unixepoch());

-- 2. Cohorts
INSERT OR IGNORE INTO `cohorts` (`id`, `school_id`, `name`, `academic_year`, `created_at`, `updated_at`)
VALUES
  ('coh-2026-a', 'sch-aptispace', 'Cohort 2026-A', '2025-2026', unixepoch(), unixepoch()),
  ('coh-2026-b', 'sch-aptispace', 'Cohort 2026-B', '2025-2026', unixepoch(), unixepoch()),
  ('coh-masters', 'sch-aptispace', 'Edge Architect Track', '2026-2027', unixepoch(), unixepoch()),
  ('coh-research', 'sch-aptispace', 'Quantum Core Lab', '2026-2027', unixepoch(), unixepoch()),
  ('coh-promo-2026', 'sch-epitech', 'Promo 2026', '2025-2026', unixepoch(), unixepoch()),
  ('coh-promo-2027', 'sch-epitech', 'Promo 2027', '2026-2027', unixepoch(), unixepoch()),
  ('coh-msc', 'sch-epitech', 'MSc Master', '2026-2027', unixepoch(), unixepoch()),
  ('coh-x2026', 'sch-polytechnique', 'Promo X2026', '2025-2026', unixepoch(), unixepoch()),
  ('coh-x2025', 'sch-polytechnique', 'Promo X2025', '2024-2025', unixepoch(), unixepoch()),
  ('coh-inf', 'sch-polytechnique', 'Master Info', '2025-2026', unixepoch(), unixepoch());

-- 3. Users (Admin & Student)
INSERT OR IGNORE INTO `users` (`id`, `email`, `name`, `role`, `github_id`, `legacy_password_hash`, `created_at`, `updated_at`)
VALUES
  ('usr-admin-aptitek', 'admin@aptispace.edu', 'Aptitek (Administrator)', 'admin', 'aptitek', NULL, unixepoch(), unixepoch()),
  ('usr-student-elena', 'elena.rostova@aptispace.edu', 'Elena Rostova', 'student', 'elena-rostova', NULL, unixepoch(), unixepoch());

-- 4. Students profile for Elena Rostova
INSERT OR IGNORE INTO `students` (`id`, `user_id`, `first_name`, `last_name`, `photo_url`, `created_at`, `updated_at`)
VALUES
  ('stu-elena-rostova', 'usr-student-elena', 'Elena', 'ROSTOVA', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80', unixepoch(), unixepoch());

-- 5. Enrollments
INSERT OR IGNORE INTO `enrollments` (`student_id`, `cohort_id`, `enrolled_at`)
VALUES
  ('stu-elena-rostova', 'coh-masters', unixepoch());

-- 6. Catalogs & Modules
INSERT OR IGNORE INTO `catalogs` (`id`, `name`, `description`, `created_at`, `updated_at`)
VALUES
  ('cat-core-2026', 'Edge & Cloud Architecture 2026', 'Mastery curriculum for Cloudflare Edge computing, D1, KV, and distributed web frameworks.', unixepoch(), unixepoch());

INSERT OR IGNORE INTO `modules` (`id`, `catalog_id`, `title`, `code`, `created_at`, `updated_at`)
VALUES
  ('mod-edge-101', 'cat-core-2026', 'Cloudflare Edge & Serverless Architecture', 'EDGE-101', unixepoch(), unixepoch());
