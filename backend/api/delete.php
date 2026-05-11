<?php
require_once 'cors.php';
require_once '../config/database.php';

$input = json_decode(file_get_contents('php://input'), true);
$id = $input['id'] ?? null;

if (!$id) {
    http_response_code(400);
    echo json_encode(['status' => false, 'message' => 'ID wajib diisi.']);
    exit;
}

$stmt = $pdo->prepare('DELETE FROM qr_codes WHERE id = ?');
$stmt->execute([$id]);

echo json_encode(['status' => true, 'message' => 'Data berhasil dihapus.']);
?>
