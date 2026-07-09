<?php
/**
 * auth.php
 * Session-based authentication + role-based access control middleware.
 * Any endpoint that requires a logged-in user includes this file and
 * calls requireAuth() or requireRole([...]) at the top of the script.
 */

require_once __DIR__ . '/../helpers/functions.php';

if (session_status() === PHP_SESSION_NONE) {
    session_start([
        'cookie_httponly' => true,
        'cookie_samesite' => 'Lax',
    ]);
}

/**
 * Ensures a valid session exists. Halts the request with 401 otherwise.
 */
function requireAuth(): array
{
    if (empty($_SESSION['user_id'])) {
        sendResponse(false, null, 'Unauthorized: please log in', 401);
    }

    return [
        'id'    => $_SESSION['user_id'],
        'role'  => $_SESSION['role'] ?? 'viewer',
        'name'  => $_SESSION['full_name'] ?? '',
    ];
}

/**
 * Ensures the logged-in user has one of the allowed roles.
 * Example: requireRole(['admin', 'editor']);
 */
function requireRole(array $allowedRoles): array
{
    $user = requireAuth();

    if (!in_array($user['role'], $allowedRoles, true)) {
        sendResponse(false, null, 'Forbidden: insufficient permissions', 403);
    }

    return $user;
}

/**
 * Applies permissive CORS headers for the React dev/build frontend.
 * In production, replace '*' with the exact deployed frontend origin.
 */
function applyCorsHeaders(): void
{
    $allowedOrigin = getenv('FRONTEND_ORIGIN') ?: '*';
    header("Access-Control-Allow-Origin: {$allowedOrigin}");
    header('Access-Control-Allow-Credentials: true');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');

    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}
