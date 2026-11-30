<?php

require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../middleware/auth.php';

header('Content-Type: application/json; charset=utf-8');

apiWajibLogin();

function kirimJsonProfil(int $status, array $data): void
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function tolakProfil(): void
{
    kirimJsonProfil(403, [
        'success' => false,
        'message' => 'Anda tidak memiliki izin mengakses halaman ini',
        'error_code' => 'FORBIDDEN'
    ]);
}

try {
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        header('Allow: GET');

        kirimJsonProfil(405, [
            'success' => false,
            'message' => 'Method tidak didukung.',
            'error_code' => 'METHOD_NOT_ALLOWED'
        ]);
    }

    $idSesi = (int) ($_SESSION['id_user'] ?? 0);
    $role = strtolower(trim($_SESSION['role'] ?? ''));

    // Hanya barber. Owner tidak punya halaman Status Saya.
    if ($role !== 'barber') {
        tolakProfil();
    }

    // Parameter id (jika dikirim) harus ID sendiri.
    foreach (['id_user', 'id'] as $kunci) {
        if (isset($_GET[$kunci]) && (int) $_GET[$kunci] !== $idSesi) {
            tolakProfil();
        }
    }

    $stmt = $pdo->prepare(
        "SELECT nama, spesialisasi, foto, aktif
         FROM users
         WHERE id_user = :id AND role = 'barber'
         LIMIT 1"
    );
    $stmt->execute([':id' => $idSesi]);
    $baris = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$baris) {
        tolakProfil();
    }

    kirimJsonProfil(200, [
        'success' => true,
        'data' => [
            'nama' => $baris['nama'],
            'spesialisasi' => $baris['spesialisasi'],
            'foto' => $baris['foto'],
            'aktif' => (int) $baris['aktif']
        ]
    ]);

} catch (Throwable $e) {
    error_log('API barber/profil: ' . $e->getMessage());

    kirimJsonProfil(500, [
        'success' => false,
        'message' => 'Terjadi kesalahan pada server.',
        'error_code' => 'INTERNAL_SERVER_ERROR'
    ]);
}