<?php

define('DB_HOST', '127.0.0.1'); 
define('DB_NAME', 'sistema_login');
define('DB_USER', 'root');
define('DB_PASS', '');

try {
    $pdo = new PDO(
        "mysql:host=127.0.0.1;dbname=sistema_login;charset=utf8mb4", 
        'root',
        '',
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false
        ]
    );
} catch(PDOException $e) {
    die(json_encode([
        'success' => false,
        'message' => 'Error de conexión: ' . $e->getMessage()
    ]));
}


if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
?>
