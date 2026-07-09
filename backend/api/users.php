<?php
/**
 * users.php
 * Admin-only user management.
 * GET    /api/users.php          -> list all staff accounts
 * POST   /api/users.php          -> create a new staff account
 * PUT    /api/users.php?id=1     -> update role/status
 * DELETE /api/users.php?id=1     -> remove an account
 */

require_once __DIR__ . '/../middleware/auth.php';
require_once __DIR__ . '/../config/database.php';

applyCorsHeaders();

$db = (new Database())->getConnection();
$method = $_SERVER['REQUEST_METHOD'];
$admin = requireRole(['admin']);

switch ($method) {
    case 'GET':
        $stmt = $db->query(
            'SELECT u.id, u.full_name, u.email, u.username, u.status, u.last_login, u.created_at, r.name AS role
             FROM users u JOIN roles r ON r.id = u.role_id
             ORDER BY u.created_at DESC'
        );
        sendResponse(true, $stmt->fetchAll());
        break;

    case 'POST':
        $body = getRequestBody();
        $missing = validateRequired($body, ['full_name', 'email', 'username', 'password', 'role_id']);
        if (!empty($missing)) {
            sendResponse(false, null, 'Missing fields: ' . implode(', ', $missing), 422);
        }

        $hashedPassword = password_hash($body['password'], PASSWORD_BCRYPT);

        $stmt = $db->prepare(
            'INSERT INTO users (full_name, email, username, password, role_id)
             VALUES (:full_name, :email, :username, :password, :role_id)'
        );
        $stmt->execute([
            ':full_name' => sanitize($body['full_name']),
            ':email'     => sanitize($body['email']),
            ':username'  => sanitize($body['username']),
            ':password'  => $hashedPassword,
            ':role_id'   => (int) $body['role_id'],
        ]);

        logActivity($db, (int) $admin['id'], 'created_user', "Created user '{$body['username']}'");
        sendResponse(true, ['id' => (int) $db->lastInsertId()], 'User created', 201);
        break;

    case 'PUT':
        $id = (int) ($_GET['id'] ?? 0);
        if (!$id) {
            sendResponse(false, null, 'Missing user id', 422);
        }
        $body = getRequestBody();
        $setClauses = [];
        $params = [':id' => $id];

        foreach (['full_name', 'email', 'role_id', 'status'] as $field) {
            if (array_key_exists($field, $body)) {
                $setClauses[] = "{$field} = :{$field}";
                $params[":{$field}"] = is_string($body[$field]) ? sanitize($body[$field]) : $body[$field];
            }
        }
        if (!empty($body['password'])) {
            $setClauses[] = 'password = :password';
            $params[':password'] = password_hash($body['password'], PASSWORD_BCRYPT);
        }
        if (empty($setClauses)) {
            sendResponse(false, null, 'No fields provided to update', 422);
        }

        $sql = 'UPDATE users SET ' . implode(', ', $setClauses) . ' WHERE id = :id';
        $db->prepare($sql)->execute($params);

        logActivity($db, (int) $admin['id'], 'updated_user', "Updated user #{$id}");
        sendResponse(true, null, 'User updated');
        break;

    case 'DELETE':
        $id = (int) ($_GET['id'] ?? 0);
        if (!$id) {
            sendResponse(false, null, 'Missing user id', 422);
        }
        if ($id === (int) $admin['id']) {
            sendResponse(false, null, 'You cannot delete your own account', 400);
        }

        $db->prepare('DELETE FROM users WHERE id = :id')->execute([':id' => $id]);
        logActivity($db, (int) $admin['id'], 'deleted_user', "Deleted user #{$id}");
        sendResponse(true, null, 'User deleted');
        break;

    default:
        sendResponse(false, null, 'Method not allowed', 405);
}
