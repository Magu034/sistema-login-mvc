<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

echo "<h1>🔍 Diagnóstico de Conexión MySQL</h1>";
echo "<hr>";

$hosts = ['localhost', '127.0.0.1', '::1'];
$dbname = 'sistema_login';
$user = 'root';
$pass = '';

foreach ($hosts as $host) {
    echo "<h3>Probando host: <strong>$host</strong></h3>";
    
    try {
        $pdo = new PDO(
            "mysql:host=$host;charset=utf8mb4",
            $user,
            $pass
        );
        echo "<p style='color: green;'>✅ Conexión exitosa con host: <strong>$host</strong></p>";

        $stmt = $pdo->query("SHOW DATABASES LIKE '$dbname'");
        $db_exists = $stmt->fetch();
        
        if ($db_exists) {
            echo "<p style='color: green;'>✅ Base de datos '$dbname' existe</p>";
            

            try {
                $pdo2 = new PDO(
                    "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
                    $user,
                    $pass
                );
                echo "<p style='color: green;'>✅ Conexión exitosa a la base de datos '$dbname'</p>";

                $stmt = $pdo2->query("SHOW TABLES LIKE 'usuarios'");
                $table = $stmt->fetch();
                
                if ($table) {
                    echo "<p style='color: green;'>✅ Tabla 'usuarios' existe</p>";
                    
                    $stmt = $pdo2->query("SELECT COUNT(*) as total FROM usuarios");
                    $result = $stmt->fetch();
                    echo "<p style='color: green;'>✅ Total usuarios: " . $result['total'] . "</p>";
                    
                    echo "<div style='background: #dfd; padding: 15px; border: 2px solid green; margin: 10px 0;'>";
                    echo "<h2>🎉 ¡TODO ESTÁ BIEN!</h2>";
                    echo "<p><strong>Usa este host en config.php:</strong> <code>$host</code></p>";
                    echo "</div>";
                } else {
                    echo "<p style='color: orange;'>⚠️ Tabla 'usuarios' NO existe. Ejecuta el SQL en HeidiSQL</p>";
                }
                
            } catch(PDOException $e) {
                echo "<p style='color: red;'>❌ Error al conectar a la BD: " . $e->getMessage() . "</p>";
            }
            
        } else {
            echo "<p style='color: orange;'>⚠️ Base de datos '$dbname' NO existe</p>";
        }
        
        echo "<hr>";
        
    } catch(PDOException $e) {
        echo "<p style='color: red;'>❌ Error: " . $e->getMessage() . "</p>";
        echo "<hr>";
    }
}

echo "<h3>📊 Información del servidor:</h3>";
echo "<p><strong>PHP Version:</strong> " . phpversion() . "</p>";
echo "<p><strong>PDO Drivers:</strong> " . implode(', ', PDO::getAvailableDrivers()) . "</p>";
?>
