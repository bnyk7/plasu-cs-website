<?php
/**
 * contact.php
 * POST /api/contact.php  -> public: store a message from the Contact page
 * GET  /api/contact.php  -> admin only: list submitted messages
 */

require_once __DIR__ . '/../middleware/auth.php';
require_once __DIR__ . '/../config/database.php';

applyCorsHeaders();

$db = (new Database())->getConnection();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'POST') {
    $body = getRequestBody();
    $missing = validateRequired($body, ['name', 'email', 'message']);
    if (!empty($missing)) {
        sendResponse(false, null, 'Missing fields: ' . implode(', ', $missing), 422);
    }

    if (!filter_var($body['email'], FILTER_VALIDATE_EMAIL)) {
        sendResponse(false, null, 'Please provide a valid email address', 422);
    }

    $stmt = $db->prepare(
        'INSERT INTO contact_messages (name, email, subject, message) VALUES (:name, :email, :subject, :message)'
    );
    $stmt->execute([
        ':name'    => sanitize($body['name']),
        ':email'   => sanitize($body['email']),
        ':subject' => sanitize($body['subject'] ?? 'General Inquiry'),
        ':message' => sanitize($body['message']),
    ]);

    sendResponse(true, null, 'Message sent successfully', 201);
}

if ($method === 'GET') {
    requireRole(['admin']);
    $stmt = $db->query('SELECT * FROM contact_messages ORDER BY created_at DESC');
    sendResponse(true, $stmt->fetchAll());
}

sendResponse(false, null, 'Method not allowed', 405);
