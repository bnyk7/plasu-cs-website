<?php
/**
 * gallery.php
 * GET  /api/gallery.php  -> public list of gallery images
 * POST /api/gallery.php  -> upload a gallery entry (admin, editor)
 */

require_once __DIR__ . '/../middleware/auth.php';
require_once __DIR__ . '/../config/database.php';

applyCorsHeaders();

$db = (new Database())->getConnection();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $db->query(
        'SELECT g.id, g.title, g.image, g.caption, g.created_at, u.full_name AS uploaded_by
         FROM gallery g JOIN users u ON u.id = g.uploaded_by
         ORDER BY g.created_at DESC'
    );
    sendResponse(true, $stmt->fetchAll());
}

if ($method === 'POST') {
    $user = requireRole(['admin', 'editor']);
    $body = getRequestBody();

    $missing = validateRequired($body, ['title', 'image']);
    if (!empty($missing)) {
        sendResponse(false, null, 'Missing fields: ' . implode(', ', $missing), 422);
    }

    $stmt = $db->prepare(
        'INSERT INTO gallery (title, image, caption, uploaded_by) VALUES (:title, :image, :caption, :uploaded_by)'
    );
    $stmt->execute([
        ':title'       => sanitize($body['title']),
        ':image'       => $body['image'],
        ':caption'     => sanitize($body['caption'] ?? ''),
        ':uploaded_by' => $user['id'],
    ]);

    logActivity($db, (int) $user['id'], 'uploaded_gallery_image', "Uploaded gallery image '{$body['title']}'");
    sendResponse(true, ['id' => (int) $db->lastInsertId()], 'Image added to gallery', 201);
}

sendResponse(false, null, 'Method not allowed', 405);
