-- ============================================================================
-- Plateau State University (PLASU) — Computer Science Department Website
-- Database: departmental_website
-- Engine: MySQL 8.0+ / MariaDB 10.4+
-- ============================================================================

SET FOREIGN_KEY_CHECKS = 0;
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";

CREATE DATABASE IF NOT EXISTS departmental_website
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE departmental_website;

-- ----------------------------------------------------------------------------
-- Table: roles
-- Defines the three access levels used across the admin dashboard.
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS roles;
CREATE TABLE roles (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,          -- admin | editor | viewer
  description VARCHAR(255) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

INSERT INTO roles (name, description) VALUES
('admin',  'Full access: manage users, categories, announcements, and settings'),
('editor', 'Can create, edit, and publish announcements but cannot manage users'),
('viewer', 'Read-only access to the admin dashboard analytics');

-- ----------------------------------------------------------------------------
-- Table: users
-- Departmental staff accounts with hashed passwords and a role reference.
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS users;
CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,            -- bcrypt hash via PHP password_hash()
  role_id INT UNSIGNED NOT NULL,
  avatar VARCHAR(255) DEFAULT NULL,
  status ENUM('active','suspended') DEFAULT 'active',
  last_login TIMESTAMP NULL DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;

-- Default password for all seeded accounts is: Password123!
-- Hash generated with PHP password_hash('Password123!', PASSWORD_BCRYPT)
INSERT INTO users (full_name, email, username, password, role_id, status) VALUES
('Dr. Amina Yusuf', 'amina.yusuf@plasu.edu.ng', 'admin', '$2y$10$UbumuJK5H4.Zuk4e6/.ShOEQwGQ/YS3o.WJKN5psFSmN75nXtOFCG', 1, 'active'),
('Mr. Daniel Pwajok', 'daniel.pwajok@plasu.edu.ng', 'dpwajok', '$2y$10$UbumuJK5H4.Zuk4e6/.ShOEQwGQ/YS3o.WJKN5psFSmN75nXtOFCG', 2, 'active'),
('Miss Grace Bot', 'grace.bot@plasu.edu.ng', 'gbot', '$2y$10$UbumuJK5H4.Zuk4e6/.ShOEQwGQ/YS3o.WJKN5psFSmN75nXtOFCG', 3, 'active');

-- ----------------------------------------------------------------------------
-- Table: categories
-- Announcement categories referenced by the frontend filter bar.
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS categories;
CREATE TABLE categories (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  slug VARCHAR(60) NOT NULL UNIQUE,
  color VARCHAR(20) DEFAULT '#0B6E4F',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

INSERT INTO categories (name, slug, color) VALUES
('General',      'general',      '#0B6E4F'),
('Academic',     'academic',     '#1D4ED8'),
('Examination',  'examination',  '#B91C1C'),
('Admission',    'admission',    '#7C3AED'),
('Seminar',      'seminar',      '#0891B2'),
('Conference',   'conference',   '#C2410C'),
('SIWES',        'siwes',        '#059669'),
('Scholarship',  'scholarship',  '#CA8A04'),
('Internship',   'internship',   '#4338CA'),
('Urgent',       'urgent',       '#DC2626');

-- ----------------------------------------------------------------------------
-- Table: announcements
-- Core content table. Status controls visibility; publish/expiry gate timing.
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS announcements;
CREATE TABLE announcements (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  slug VARCHAR(220) NOT NULL UNIQUE,
  description VARCHAR(500) NOT NULL,         -- short summary shown on cards
  content TEXT NOT NULL,                     -- full body (HTML/markdown)
  category_id INT UNSIGNED NOT NULL,
  priority ENUM('low','medium','high','critical') DEFAULT 'medium',
  status ENUM('draft','published','archived') DEFAULT 'draft',
  image VARCHAR(255) DEFAULT NULL,
  author_id INT UNSIGNED NOT NULL,
  publish_date DATETIME DEFAULT NULL,
  expiry_date DATETIME DEFAULT NULL,
  views INT UNSIGNED DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT ON UPDATE CASCADE,
  FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE RESTRICT ON UPDATE CASCADE,
  INDEX idx_status_publish (status, publish_date),
  INDEX idx_category (category_id),
  INDEX idx_priority (priority)
) ENGINE=InnoDB;

INSERT INTO announcements (title, slug, description, content, category_id, priority, status, author_id, publish_date, expiry_date) VALUES
('Second Semester Examination Timetable Released',
 'second-semester-exam-timetable-released',
 'The examination timetable for the 2025/2026 second semester has been released. All students are advised to check their respective levels.',
 '<p>The Department of Computer Science wishes to inform all students that the examination timetable for the 2025/2026 second semester is now available on the notice board and departmental portal. Students should confirm their exam venues and seat numbers before the first paper.</p>',
 3, 'high', 'published', 1, '2026-06-20 09:00:00', '2026-08-01 23:59:59'),

('SIWES Placement Orientation for 300 Level Students',
 'siwes-placement-orientation-300-level',
 'All 300 Level students are required to attend the mandatory SIWES orientation ahead of industrial attachment placement.',
 '<p>The SIWES unit will hold a mandatory orientation for all 300 Level students on industrial attachment guidelines, logbook requirements, and placement procedures. Attendance is compulsory.</p>',
 7, 'medium', 'published', 2, '2026-06-25 10:00:00', NULL),

('Call for Papers: 5th PLASU Computing and Innovation Conference',
 'call-for-papers-5th-plasu-computing-conference',
 'The department invites staff and postgraduate students to submit papers for the upcoming Computing and Innovation Conference.',
 '<p>Authors are invited to submit original research in the areas of artificial intelligence, cybersecurity, software engineering, and computing education. Submission deadline and formatting guidelines are attached.</p>',
 6, 'medium', 'published', 1, '2026-07-01 08:00:00', '2026-09-15 23:59:59'),

('Postgraduate Scholarship Applications Now Open',
 'postgraduate-scholarship-applications-open',
 'Outstanding final year students are encouraged to apply for the departmental postgraduate scholarship scheme.',
 '<p>The scholarship covers tuition support for the MSc programme in Computer Science. Interested candidates should have a minimum CGPA of 4.00 and submit their applications through the department office.</p>',
 8, 'medium', 'published', 2, '2026-06-28 12:00:00', '2026-08-30 23:59:59'),

('URGENT: Change of Venue for CSC 401 Lecture',
 'urgent-change-venue-csc-401-lecture',
 'The CSC 401 lecture scheduled for this week has been moved to the New Auditorium due to renovation works.',
 '<p>Students offering CSC 401 should note that all lectures this week hold at the New Auditorium instead of LT2. This is a temporary arrangement while LT2 undergoes electrical rewiring.</p>',
 10, 'critical', 'published', 1, '2026-07-05 07:30:00', '2026-07-12 23:59:59'),

('2026/2027 Admission Screening Exercise Schedule',
 'admission-screening-schedule-2026-2027',
 'Newly admitted students into the Computer Science programme are to participate in the department screening exercise.',
 '<p>All candidates offered provisional admission should come along with their O-Level results, JAMB documents, and payment receipts for departmental screening and course registration guidance.</p>',
 4, 'high', 'published', 1, '2026-07-03 09:00:00', '2026-07-20 23:59:59');

-- ----------------------------------------------------------------------------
-- Table: activity_logs
-- Audit trail for admin dashboard actions (create/update/delete/login).
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS activity_logs;
CREATE TABLE activity_logs (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  action VARCHAR(100) NOT NULL,              -- e.g. 'created_announcement'
  description VARCHAR(255) DEFAULT NULL,
  ip_address VARCHAR(45) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- Table: settings
-- Single-row key-value style config for site-wide details.
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS settings;
CREATE TABLE settings (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  setting_key VARCHAR(100) NOT NULL UNIQUE,
  setting_value TEXT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

INSERT INTO settings (setting_key, setting_value) VALUES
('department_name', 'Department of Computer Science'),
('university_name', 'Plateau State University, Bokkos'),
('contact_email', 'cs-dept@plasu.edu.ng'),
('contact_phone', '+234 800 000 0000'),
('address', 'PLASU Main Campus, Bokkos, Plateau State, Nigeria');

-- ----------------------------------------------------------------------------
-- Table: gallery
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS gallery;
CREATE TABLE gallery (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  image VARCHAR(255) NOT NULL,
  caption VARCHAR(255) DEFAULT NULL,
  uploaded_by INT UNSIGNED NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

INSERT INTO gallery (title, image, caption, uploaded_by) VALUES
('Departmental Orientation 2025', 'gallery/orientation-2025.jpg', 'Fresh students during the 2025 orientation programme', 1),
('Computing Conference 2025', 'gallery/conference-2025.jpg', 'Cross-section of participants at the 4th Computing Conference', 1),
('SIWES Send-Forth', 'gallery/siwes-sendforth.jpg', '300 Level students before industrial attachment', 2);

-- ----------------------------------------------------------------------------
-- Table: contact_messages
-- Messages submitted via the public Contact page.
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS contact_messages;
CREATE TABLE contact_messages (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  subject VARCHAR(200) DEFAULT NULL,
  message TEXT NOT NULL,
  is_read TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

SET FOREIGN_KEY_CHECKS = 1;
