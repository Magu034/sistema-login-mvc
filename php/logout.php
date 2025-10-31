<?php
session_start();

$_SESSION = array();


session_destroy();


if (isset($_COOKIE[session_name()])) {
    setcookie(session_name(), '', time()-3600, '/');
}

header('Content-Type: application/json');
echo json_encode([
    'success' => true,
    'message' => 'Sesión cerrada correctamente'
]);
?>