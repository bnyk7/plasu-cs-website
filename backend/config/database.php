<?php
/**
 * database.php
 * Central PDO connection factory for the PLASU CS Department backend.
 * Uses environment variables when available, falling back to local
 * XAMPP defaults so the project runs out of the box in development.
 */

class Database
{
    private string $host;
    private string $dbName;
    private string $username;
    private string $password;
    private int $port;
    public ?PDO $connection = null;

    public function __construct()
    {
        $this->host     = getenv('DB_HOST') ?: '127.0.0.1';
        $this->dbName   = getenv('DB_NAME') ?: 'departmental_website';
        $this->username = getenv('DB_USER') ?: 'root';
        $this->password = getenv('DB_PASS') ?: '';
        $this->port     = (int) (getenv('DB_PORT') ?: 3306);
    }

    /**
     * Returns a singleton-style PDO connection for this request.
     */
    public function getConnection(): PDO
    {
        if ($this->connection !== null) {
            return $this->connection;
        }

        $dsn = "mysql:host={$this->host};port={$this->port};dbname={$this->dbName};charset=utf8mb4";

        try {
            $this->connection = new PDO($dsn, $this->username, $this->password, [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false, // real prepared statements, prevents SQL injection
            ]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Database connection failed',
            ]);
            exit;
        }

        return $this->connection;
    }
}
