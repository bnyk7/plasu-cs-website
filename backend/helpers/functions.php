<?php
/**
 * functions.php
 * Shared helpers used across every API endpoint: consistent JSON
 * responses, input sanitization, slug generation, and activity logging.
 */

/**
 * Sends a JSON response and terminates the script.
 */
function sendResponse(bool $success, $data = null, string $message = '', int $statusCode = 200): void
{
    http_response_code($statusCode);
    header('Content-Type: application/json');
    echo json_encode([
        'success' => $success,
        'message' => $message,
        'data'    => $data,
    ]);
    exit;
}

/**
 * Strips tags and trims whitespace to reduce XSS risk on free-text input.
 * Prepared statements (see database.php) handle SQL injection separately.
 */
function sanitize($value)
{
    if (is_array($value)) {
        return array_map('sanitize', $value);
    }
    return trim(htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8'));
}

/**
 * Reads and decodes the JSON request body sent by the React frontend.
 */
function getRequestBody(): array
{
    $raw = file_get_contents('php://input');
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

/**
 * Generates a URL-safe slug from a title, e.g. for announcements.
 */
function generateSlug(string $title): string
{
    $slug = strtolower(trim($title));
    $slug = preg_replace('/[^a-z0-9]+/', '-', $slug);
    return trim($slug, '-');
}

/**
 * Records an admin action into activity_logs for auditing.
 */
function logActivity(PDO $db, int $userId, string $action, string $description = ''): void
{
    $stmt = $db->prepare(
        'INSERT INTO activity_logs (user_id, action, description, ip_address) VALUES (:user_id, :action, :description, :ip)'
    );
    $stmt->execute([
        ':user_id'     => $userId,
        ':action'      => $action,
        ':description' => $description,
        ':ip'          => $_SERVER['REMOTE_ADDR'] ?? null,
    ]);
}

/**
 * Validates that required fields are present and non-empty in a payload.
 * Returns an array of missing field names (empty array = valid).
 */
function validateRequired(array $payload, array $required): array
{
    $missing = [];
    foreach ($required as $field) {
        if (!isset($payload[$field]) || $payload[$field] === '') {
            $missing[] = $field;
        }
    }
    return $missing;
}
