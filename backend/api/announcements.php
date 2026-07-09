<?php
/**
 * announcements.php
 * Public:  GET  /api/announcements.php            -> list published announcements (filters: category, priority, search, page)
 *          GET  /api/announcements.php?slug=xyz    -> single announcement by slug, increments view count
 * Protected (admin, editor):
 *          POST   /api/announcements.php           -> create
 *          PUT    /api/announcements.php?id=1      -> update
 *          DELETE /api/announcements.php?id=1      -> delete
 */

require_once __DIR__ . '/../middleware/auth.php';
require_once __DIR__ . '/../config/database.php';

applyCorsHeaders();

$db = (new Database())->getConnection();
$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        handleGet($db);
        break;
    case 'POST':
        requireRole(['admin', 'editor']);
        handleCreate($db);
        break;
    case 'PUT':
        requireRole(['admin', 'editor']);
        handleUpdate($db);
        break;
    case 'DELETE':
        requireRole(['admin']);
        handleDelete($db);
        break;
    default:
        sendResponse(false, null, 'Method not allowed', 405);
}

/**
 * Public listing with optional filters, and single-record fetch by slug.
 */
function handleGet(PDO $db): void
{
    if (!empty($_GET['slug'])) {
        $stmt = $db->prepare(
            'SELECT a.*, c.name AS category_name, c.slug AS category_slug, c.color AS category_color, u.full_name AS author_name
             FROM announcements a
             JOIN categories c ON c.id = a.category_id
             JOIN users u ON u.id = a.author_id
             WHERE a.slug = :slug AND a.status = "published"
             LIMIT 1'
        );
        $stmt->execute([':slug' => sanitize($_GET['slug'])]);
        $announcement = $stmt->fetch();

        if (!$announcement) {
            sendResponse(false, null, 'Announcement not found', 404);
        }

        $db->prepare('UPDATE announcements SET views = views + 1 WHERE id = :id')
           ->execute([':id' => $announcement['id']]);

        sendResponse(true, $announcement);
    }

    $page     = max(1, (int) ($_GET['page'] ?? 1));
    $perPage  = min(50, max(1, (int) ($_GET['per_page'] ?? 9)));
    $offset   = ($page - 1) * $perPage;

    $conditions = ['a.status = "published"'];
    $params = [];

    if (!empty($_GET['category'])) {
        $conditions[] = 'c.slug = :category';
        $params[':category'] = sanitize($_GET['category']);
    }
    if (!empty($_GET['priority'])) {
        $conditions[] = 'a.priority = :priority';
        $params[':priority'] = sanitize($_GET['priority']);
    }
    if (!empty($_GET['search'])) {
        $conditions[] = '(a.title LIKE :search OR a.description LIKE :search)';
        $params[':search'] = '%' . sanitize($_GET['search']) . '%';
    }

    $whereClause = implode(' AND ', $conditions);

    $countStmt = $db->prepare("SELECT COUNT(*) AS total FROM announcements a JOIN categories c ON c.id = a.category_id WHERE {$whereClause}");
    $countStmt->execute($params);
    $total = (int) $countStmt->fetch()['total'];

    $sql = "SELECT a.id, a.title, a.slug, a.description, a.priority, a.image, a.publish_date, a.views,
                   c.name AS category_name, c.slug AS category_slug, c.color AS category_color,
                   u.full_name AS author_name
            FROM announcements a
            JOIN categories c ON c.id = a.category_id
            JOIN users u ON u.id = a.author_id
            WHERE {$whereClause}
            ORDER BY a.publish_date DESC
            LIMIT :limit OFFSET :offset";

    $stmt = $db->prepare($sql);
    foreach ($params as $key => $value) {
        $stmt->bindValue($key, $value);
    }
    $stmt->bindValue(':limit', $perPage, PDO::PARAM_INT);
    $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
    $stmt->execute();

    sendResponse(true, [
        'items' => $stmt->fetchAll(),
        'pagination' => [
            'page'        => $page,
            'per_page'    => $perPage,
            'total'       => $total,
            'total_pages' => (int) ceil($total / $perPage),
        ],
    ]);
}

function handleCreate(PDO $db): void
{
    $user = requireRole(['admin', 'editor']);
    $body = getRequestBody();

    $missing = validateRequired($body, ['title', 'description', 'content', 'category_id']);
    if (!empty($missing)) {
        sendResponse(false, null, 'Missing fields: ' . implode(', ', $missing), 422);
    }

    $slug = generateSlug($body['title']) . '-' . substr(uniqid(), -5);

    $stmt = $db->prepare(
        'INSERT INTO announcements
            (title, slug, description, content, category_id, priority, status, image, author_id, publish_date, expiry_date)
         VALUES
            (:title, :slug, :description, :content, :category_id, :priority, :status, :image, :author_id, :publish_date, :expiry_date)'
    );

    $stmt->execute([
        ':title'        => sanitize($body['title']),
        ':slug'         => $slug,
        ':description'  => sanitize($body['description']),
        ':content'      => $body['content'], // rich text: sanitized on render, not stripped here
        ':category_id'  => (int) $body['category_id'],
        ':priority'     => $body['priority'] ?? 'medium',
        ':status'       => $body['status'] ?? 'draft',
        ':image'        => $body['image'] ?? null,
        ':author_id'    => $user['id'],
        ':publish_date' => $body['publish_date'] ?? date('Y-m-d H:i:s'),
        ':expiry_date'  => $body['expiry_date'] ?? null,
    ]);

    $newId = (int) $db->lastInsertId();
    logActivity($db, (int) $user['id'], 'created_announcement', "Created announcement #{$newId}");

    sendResponse(true, ['id' => $newId, 'slug' => $slug], 'Announcement created', 201);
}

function handleUpdate(PDO $db): void
{
    $user = requireRole(['admin', 'editor']);
    $id = (int) ($_GET['id'] ?? 0);

    if (!$id) {
        sendResponse(false, null, 'Missing announcement id', 422);
    }

    $body = getRequestBody();
    $allowedFields = ['title', 'description', 'content', 'category_id', 'priority', 'status', 'image', 'publish_date', 'expiry_date'];

    $setClauses = [];
    $params = [':id' => $id];

    foreach ($allowedFields as $field) {
        if (array_key_exists($field, $body)) {
            $setClauses[] = "{$field} = :{$field}";
            $params[":{$field}"] = is_string($body[$field]) ? sanitize($body[$field]) : $body[$field];
        }
    }

    if (empty($setClauses)) {
        sendResponse(false, null, 'No fields provided to update', 422);
    }

    $sql = 'UPDATE announcements SET ' . implode(', ', $setClauses) . ' WHERE id = :id';
    $stmt = $db->prepare($sql);
    $stmt->execute($params);

    logActivity($db, (int) $user['id'], 'updated_announcement', "Updated announcement #{$id}");

    sendResponse(true, null, 'Announcement updated');
}

function handleDelete(PDO $db): void
{
    $user = requireRole(['admin']);
    $id = (int) ($_GET['id'] ?? 0);

    if (!$id) {
        sendResponse(false, null, 'Missing announcement id', 422);
    }

    $stmt = $db->prepare('DELETE FROM announcements WHERE id = :id');
    $stmt->execute([':id' => $id]);

    logActivity($db, (int) $user['id'], 'deleted_announcement', "Deleted announcement #{$id}");

    sendResponse(true, null, 'Announcement deleted');
}
