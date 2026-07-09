<?php
/**
 * logout.php
 * POST /api/logout.php
 * Destroys the current session and clears the session cookie.
 */

require_once __DIR__ . '/../middleware/auth.php';

applyCorsHeaders();

$_SESSION = [];

if (ini_get('session.use_cookies')) {
    $params = session_get_cookie_params();
    setcookie(session_name(), '', time() - 42000, $params['path'], $params['domain'], $params['secure'], $params['httponly']);
}

session_destroy();

sendResponse(true, null, 'Logged out successfully');
