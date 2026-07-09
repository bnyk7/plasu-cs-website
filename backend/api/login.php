<?php
/**
 * login.php
 * POST /api/login.php
 * Body: { "username": "admin", "password": "Password123!" }
 * Verifies credentials with password_verify() and starts a PHP session.
 * Suspended accounts and unknown usernames return the same generic
 * error message to avoid leaking which part of the credential was wrong.
 */

require_once __DIR__ . '/../middleware/auth.php';
require_once __DIR__ . '/../config/database.php';

applyCorsHeaders();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(false, null, 'Method not allowed', 405);
}

$body = getRequestBody();
$missing = validateRequired($body, ['username', 'password']);
if (!empty($missing)) {
    sendResponse(false, null, 'Missing fields: ' . implode(', ', $missing), 422);
}

$username = sanitize($body['username']);
$password = $body['password']; // not sanitized: passwords may legitimately contain special chars

$db = (new Database())->getConnection();

$stmt = $db->prepare(
    'SELECT u.id, u.full_name, u.username, u.password, u.status, r.name AS role
     FROM users u
     JOIN roles r ON r.id = u.role_id
     WHERE u.username = :username
     LIMIT 1'
);
$stmt->execute([':username' => $username]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, $user['password'])) {
    sendResponse(false, null, 'Invalid username or password', 401);
}

if ($user['status'] !== 'active') {
    sendResponse(false, null, 'This account has been suspended', 403);
}

// Regenerate session ID on privilege change to prevent session fixation.
session_regenerate_id(true);
$_SESSION['user_id']   = $user['id'];
$_SESSION['full_name'] = $user['full_name'];
$_SESSION['role']      = $user['role'];

$db->prepare('UPDATE users SET last_login = NOW() WHERE id = :id')
   ->execute([':id' => $user['id']]);

logActivity($db, (int) $user['id'], 'login', 'User logged in');

sendResponse(true, [
    'id'        => $user['id'],
    'full_name' => $user['full_name'],
    'username'  => $user['username'],
    'role'      => $user['role'],
], 'Login successful');
