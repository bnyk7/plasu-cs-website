<?php
/**
 * categories.php
 * GET  /api/categories.php            -> public list of all categories
 * POST /api/categories.php            -> create category (admin only)
 */

require_once __DIR__ . '/../middleware/auth.php';
require_once __DIR__ . '/../config/database.php';

applyCorsHeaders();

$db = (new Database())->getConnection();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $db->query(
        'SELECT c.id, c.name, c.slug, c.color, COUNT(a.id) AS announcement_count
         FROM categories c
         LEFT JOIN announcements a ON a.category_id = c.id AND a.status = "published"
         GROUP BY c.id
         ORDER BY c.name ASC'
    );
    sendResponse(true, $stmt->fetchAll());
}

if ($method === 'POST') {
    $user = requireRole(['admin']);
    $body = getRequestBody();

    $missing = validateRequired($body, ['name']);
    if (!empty($missing)) {
        sendResponse(false, null, 'Missing fields: ' . implode(', ', $missing), 422);
    }

    $slug = generateSlug($body['name']);

    $stmt = $db->prepare('INSERT INTO categories (name, slug, color) VALUES (:name, :slug, :color)');
    $stmt->execute([
        ':name'  => sanitize($body['name']),
        ':slug'  => $slug,
        ':color' => sanitize($body['color'] ?? '#0B6E4F'),
    ]);

    logActivity($db, (int) $user['id'], 'created_category', "Created category '{$body['name']}'");

    sendResponse(true, ['id' => (int) $db->lastInsertId(), 'slug' => $slug], 'Category created', 201);
}

sendResponse(false, null, 'Method not allowed', 405);
