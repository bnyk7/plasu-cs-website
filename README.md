# PLASU Department of Computer Science Website

Final Year Project — Design and Implementation of a School Departmental Website
with Announcement System (Case Study: Computer Science Department, Plateau
State University).

## Tech Stack

- **Frontend:** React 18, React Router v6, Tailwind CSS v3, Axios, Framer Motion, Lucide Icons (via Vite)
- **Backend:** PHP 8 (no framework), PDO with prepared statements
- **Database:** MySQL / MariaDB

## Project Structure

```
department-website/
├── frontend/       React + Tailwind SPA
├── backend/        PHP REST API
└── database/       departmental_website.sql — schema + seed data
```

## Getting Started

### 1. Database

1. Start MySQL (e.g. via XAMPP).
2. Import the schema:
   ```bash
   mysql -u root -p < database/departmental_website.sql
   ```
   This creates the `departmental_website` database with all tables and
   sample data (roles, seeded staff accounts, categories, and announcements).

### 2. Backend

1. Copy the `backend/` folder into your PHP server's document root
   (e.g. `htdocs/department-website/backend` for XAMPP).
2. Set environment variables if your DB credentials differ from defaults
   (`DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS`, `DB_PORT`), or edit
   `backend/config/database.php` directly.
3. Confirm it's reachable at `http://localhost/department-website/backend/index.php`
   — it should return a JSON list of available endpoints.

### 3. Frontend

```bash
cd frontend
npm install
cp .env.example .env   # adjust VITE_API_BASE_URL if needed
npm run dev
```

The app runs at `http://localhost:5173`. Build for production with `npm run build`.

## Default Staff Logins (seeded)

| Username  | Password       | Role   |
|-----------|----------------|--------|
| admin     | Password123!   | Admin  |
| dpwajok   | Password123!   | Editor |
| gbot      | Password123!   | Viewer |

**Change these before deploying anywhere public.**

## Roles & Permissions

| Action                     | Admin | Editor | Viewer |
|----------------------------|:-----:|:------:|:------:|
| View dashboard analytics   | ✅    | ✅     | ✅     |
| Create/edit announcements  | ✅    | ✅     | ❌     |
| Delete announcements       | ✅    | ❌     | ❌     |
| Manage categories          | ✅    | ✅ (create) | ❌ |
| Manage staff users         | ✅    | ❌     | ❌     |

## Security Notes

- Passwords are hashed with `password_hash()` (bcrypt) and verified with `password_verify()`.
- All SQL queries use PDO prepared statements — no string-concatenated SQL.
- Session-based auth with `session_regenerate_id()` on login to prevent fixation.
- Input is sanitized with `htmlspecialchars()` before storage; CORS is restricted
  via the `FRONTEND_ORIGIN` environment variable in production.
- Unauthorized users are blocked at both the API layer (`requireAuth`/`requireRole`
  in `backend/middleware/auth.php`) and the frontend route layer (`DashboardLayout`,
  `AdminRoute` in `frontend/src/App.jsx`).

## API Endpoints

See `backend/index.php` for a live list, or:

| Method | Endpoint                          | Access          |
|--------|------------------------------------|-----------------|
| POST   | /api/login.php                    | Public          |
| POST   | /api/logout.php                   | Authenticated   |
| GET    | /api/announcements.php            | Public          |
| GET    | /api/announcements.php?slug=      | Public          |
| POST   | /api/announcements.php            | Admin, Editor   |
| PUT    | /api/announcements.php?id=        | Admin, Editor   |
| DELETE | /api/announcements.php?id=        | Admin           |
| GET/POST | /api/categories.php              | Public / Admin |
| GET/POST/PUT/DELETE | /api/users.php        | Admin           |
| GET/POST | /api/gallery.php                 | Public / Admin, Editor |
| GET/POST | /api/contact.php                 | Public / Admin |

## Notes on Scope

This scaffold implements the full architecture end to end — auth, RBAC,
database schema, and every listed frontend page and dashboard feature.
Two intentional simplifications for a student project of this size:

- Image uploads (announcements/gallery) accept an image **URL** rather than
  a multipart file-upload pipeline. Wiring in `move_uploaded_file()` +
  a `/backend/uploads` handler is a natural next step if required by your
  supervisor.
- The Staff Directory page uses static sample data; promoting it to a real
  `staff` table + `staff.php` endpoint follows the exact same pattern as
  `categories.php`.
