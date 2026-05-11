<?php
require_once 'cors.php';
require_once '../config/database.php';

$stmt = $pdo->query('SELECT * FROM qr_codes ORDER BY created_at DESC');
$data = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode(['status' => true, 'data' => $data]);
?>
