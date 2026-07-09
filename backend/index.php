<?php
/**
 * index.php
 * Backend entry point. Serves as a lightweight API index for developers
 * hitting the backend root directly; actual routes are the individual
 * files under /api (matching a simple "one file per resource" pattern
 * that's straightforward to deploy on shared PHP/XAMPP hosting).
 */

header('Content-Type: application/json');

echo json_encode([
    'project'   => 'PLASU Computer Science Department API',
    'version'   => '1.0.0',
    'endpoints' => [
        'POST   /api/login.php'          => 'Authenticate a staff account',
        'POST   /api/logout.php'         => 'End the current session',
        'GET    /api/announcements.php'  => 'List published announcements (filters: category, priority, search, page)',
        'GET    /api/announcements.php?slug=' => 'Fetch a single announcement',
        'POST   /api/announcements.php'  => 'Create an announcement (admin, editor)',
        'PUT    /api/announcements.php?id=' => 'Update an announcement (admin, editor)',
        'DELETE /api/announcements.php?id=' => 'Delete an announcement (admin)',
        'GET    /api/categories.php'     => 'List categories',
        'POST   /api/categories.php'     => 'Create a category (admin)',
        'GET    /api/users.php'          => 'List staff accounts (admin)',
        'POST   /api/users.php'          => 'Create a staff account (admin)',
        'PUT    /api/users.php?id='      => 'Update a staff account (admin)',
        'DELETE /api/users.php?id='      => 'Delete a staff account (admin)',
    ],
]);
