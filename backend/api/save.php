<?php
require_once 'cors.php';
require_once '../config/database.php';

$input = json_decode(file_get_contents('php://input'), true);
$title = $input['title'] ?? '';
$content = $input['content'] ?? '';
$qr_image = $input['qr_image'] ?? '';

if (trim($content) === '' || trim($qr_image) === '') {
    http_response_code(400);
    echo json_encode(['status' => false, 'message' => 'Content dan QR image wajib diisi.']);
    exit;
}

$stmt = $pdo->prepare('INSERT INTO qr_codes (title, content, qr_image) VALUES (?, ?, ?)');
$stmt->execute([$title, $content, $qr_image]);

echo json_encode(['status' => true, 'message' => 'QR Code berhasil disimpan.']);
?>
