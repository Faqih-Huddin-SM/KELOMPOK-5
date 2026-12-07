<?php
/**
 * GET /api/log/kunjungan.php  (owner)
 * Statistik kunjungan per menu, termasuk menu yang tidak pernah dikunjungi.
 * Daftar menu resmi ada di config/menu.php.
 *
 * Query (opsional): dari, sampai (YYYY-MM-DD). Default: 30 hari terakhir.
 * Hasil diurutkan dari menu yang paling jarang dikunjungi.
 */

header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/../middleware/auth.php';

function kirimJsonKunjungan(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

function tanggalKunjunganValid(string $nilai): bool
{
    $d = DateTime::createFromFormat('Y-m-d', $nilai);
    return $d !== false && $d->format('Y-m-d') === $nilai;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') {
    header('Allow: GET');
    kirimJsonKunjungan(405, [
        'success' => false,
        'message' => 'Method tidak didukung.',
        'error_code' => 'METHOD_NOT_ALLOWED'
    ]);
}

apiWajibOwner();

$sampai = isset($_GET['sampai']) && is_string($_GET['sampai']) ? $_GET['sampai'] : date('Y-m-d');
$dari = isset($_GET['dari']) && is_string($_GET['dari'])
    ? $_GET['dari']
    : date('Y-m-d', strtotime($sampai . ' -29 days'));

if (!tanggalKunjunganValid($dari) || !tanggalKunjunganValid($sampai) || $dari > $sampai) {
    kirimJsonKunjungan(422, [
        'success' => false,
        'message' => 'Tanggal harus berformat YYYY-MM-DD dan dari tidak boleh setelah sampai.',
        'error_code' => 'UNPROCESSABLE_ENTITY'
    ]);
}

try {
    $menu = require __DIR__ . '/../../config/menu.php';

    $stmt = $pdo->prepare(
        "SELECT halaman,
                COUNT(*) AS total,
                SUM(role = 'owner') AS owner,
                SUM(role = 'barber') AS barber,
                MAX(waktu) AS terakhir
         FROM log_aktivitas
         WHERE kategori = 'kunjungan'
           AND waktu >= ?
           AND waktu < DATE_ADD(?, INTERVAL 1 DAY)
         GROUP BY halaman"
    );
    $stmt->execute([$dari . ' 00:00:00', $sampai]);

    $hitung = [];
    foreach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $b) {
        $hitung[$b['halaman']] = $b;
    }

    $hasil = [];
    foreach ($menu as $kunci => $info) {
        $b = $hitung[$kunci] ?? null;
        $hasil[] = [
            'halaman' => $kunci,
            'label' => $info['label'],
            'total' => $b ? (int) $b['total'] : 0,
            'owner' => $b ? (int) $b['owner'] : 0,
            'barber' => $b ? (int) $b['barber'] : 0,
            'kunjungan_terakhir' => $b ? $b['terakhir'] : null,
        ];
    }

    usort($hasil, static function (array $a, array $b): int {
        return [$a['total'], $a['label']] <=> [$b['total'], $b['label']];
    });

    kirimJsonKunjungan(200, [
        'success' => true,
        'data' => [
            'periode' => ['dari' => $dari, 'sampai' => $sampai],
            'menu' => $hasil,
            'tidak_pernah_dikunjungi' => array_values(array_map(
                static fn(array $m): string => $m['halaman'],
                array_filter($hasil, static fn(array $m): bool => $m['total'] === 0)
            )),
        ]
    ]);
} catch (Throwable $e) {
    error_log('API log/kunjungan: ' . $e->getMessage());

    kirimJsonKunjungan(500, [
        'success' => false,
        'message' => 'Terjadi kesalahan pada server.',
        'error_code' => 'INTERNAL_SERVER_ERROR'
    ]);
}
