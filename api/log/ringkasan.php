<?php
/**
 * GET /api/log/ringkasan.php  (owner)
 * Ringkasan keamanan: jumlah kejadian per jenis dan IP yang sering gagal login.
 *
 * Query (opsional): jam (1-720, default 24) = rentang waktu ke belakang.
 * Sebuah IP ditandai "mencurigakan" bila gagal login 5 kali atau lebih.
 */

header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/../middleware/auth.php';

const BATAS_LOGIN_GAGAL_MENCURIGAKAN = 5;

function kirimJsonRingkasan(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') {
    header('Allow: GET');
    kirimJsonRingkasan(405, [
        'success' => false,
        'message' => 'Method tidak didukung.',
        'error_code' => 'METHOD_NOT_ALLOWED'
    ]);
}

apiWajibOwner();

$jam = filter_var($_GET['jam'] ?? 24, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 720]]);

if ($jam === false) {
    kirimJsonRingkasan(422, [
        'success' => false,
        'message' => 'jam harus berupa angka 1 sampai 720.',
        'error_code' => 'UNPROCESSABLE_ENTITY'
    ]);
}

try {
    $stmtJenis = $pdo->prepare(
        "SELECT jenis, COUNT(*) AS jumlah
         FROM log_aktivitas
         WHERE kategori = 'keamanan'
           AND waktu >= (NOW() - INTERVAL " . (int) $jam . " HOUR)
         GROUP BY jenis
         ORDER BY jumlah DESC"
    );
    $stmtJenis->execute();

    $stmtIp = $pdo->prepare(
        "SELECT ip, COUNT(*) AS jumlah, MAX(waktu) AS terakhir,
                COUNT(DISTINCT username) AS jumlah_username
         FROM log_aktivitas
         WHERE jenis = 'login_gagal'
           AND waktu >= (NOW() - INTERVAL " . (int) $jam . " HOUR)
         GROUP BY ip
         ORDER BY jumlah DESC
         LIMIT 10"
    );
    $stmtIp->execute();

    kirimJsonRingkasan(200, [
        'success' => true,
        'data' => [
            'rentang_jam' => $jam,
            'kejadian_keamanan' => array_map(static fn(array $b): array => [
                'jenis' => $b['jenis'],
                'jumlah' => (int) $b['jumlah'],
            ], $stmtJenis->fetchAll(PDO::FETCH_ASSOC)),
            'ip_login_gagal' => array_map(static fn(array $b): array => [
                'ip' => $b['ip'],
                'jumlah' => (int) $b['jumlah'],
                'jumlah_username_berbeda' => (int) $b['jumlah_username'],
                'terakhir' => $b['terakhir'],
                'mencurigakan' => (int) $b['jumlah'] >= BATAS_LOGIN_GAGAL_MENCURIGAKAN,
            ], $stmtIp->fetchAll(PDO::FETCH_ASSOC)),
        ]
    ]);
} catch (Throwable $e) {
    error_log('API log/ringkasan: ' . $e->getMessage());

    kirimJsonRingkasan(500, [
        'success' => false,
        'message' => 'Terjadi kesalahan pada server.',
        'error_code' => 'INTERNAL_SERVER_ERROR'
    ]);
}
