<?php
/**
 * GET /api/log/daftar.php  (owner)
 * Daftar log aktivitas dengan filter dan paginasi.
 *
 * Query (semua opsional):
 *   kategori      keamanan | aktivitas | kunjungan
 *   jenis         mis. login_gagal, akun_tambah
 *   ip            alamat IP persis
 *   id_user       angka
 *   dari, sampai  tanggal YYYY-MM-DD (inklusif)
 *   halaman       nomor halaman data (default 1)
 *   per_halaman   1-100 (default 25)
 */

header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/../middleware/auth.php';

function kirimJsonLog(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

function tanggalValid(?string $nilai): bool
{
    if ($nilai === null) {
        return true;
    }
    $d = DateTime::createFromFormat('Y-m-d', $nilai);
    return $d !== false && $d->format('Y-m-d') === $nilai;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') {
    header('Allow: GET');
    kirimJsonLog(405, [
        'success' => false,
        'message' => 'Method tidak didukung.',
        'error_code' => 'METHOD_NOT_ALLOWED'
    ]);
}

apiWajibOwner();

$kategori = isset($_GET['kategori']) && is_string($_GET['kategori']) ? $_GET['kategori'] : null;
$jenis = isset($_GET['jenis']) && is_string($_GET['jenis']) ? trim($_GET['jenis']) : null;
$ip = isset($_GET['ip']) && is_string($_GET['ip']) ? trim($_GET['ip']) : null;
$dari = isset($_GET['dari']) && is_string($_GET['dari']) ? $_GET['dari'] : null;
$sampai = isset($_GET['sampai']) && is_string($_GET['sampai']) ? $_GET['sampai'] : null;

if ($kategori !== null && !in_array($kategori, ['keamanan', 'aktivitas', 'kunjungan'], true)) {
    kirimJsonLog(422, [
        'success' => false,
        'message' => 'Kategori harus keamanan, aktivitas, atau kunjungan.',
        'error_code' => 'UNPROCESSABLE_ENTITY'
    ]);
}

if (!tanggalValid($dari) || !tanggalValid($sampai)) {
    kirimJsonLog(422, [
        'success' => false,
        'message' => 'Format tanggal harus YYYY-MM-DD.',
        'error_code' => 'UNPROCESSABLE_ENTITY'
    ]);
}

$idUser = null;
if (isset($_GET['id_user'])) {
    $idUser = filter_var($_GET['id_user'], FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
    if ($idUser === false) {
        kirimJsonLog(422, [
            'success' => false,
            'message' => 'id_user tidak valid.',
            'error_code' => 'UNPROCESSABLE_ENTITY'
        ]);
    }
}

$halaman = filter_var($_GET['halaman'] ?? 1, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
$perHalaman = filter_var($_GET['per_halaman'] ?? 25, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 100]]);

if ($halaman === false || $perHalaman === false) {
    kirimJsonLog(422, [
        'success' => false,
        'message' => 'halaman harus >= 1 dan per_halaman 1 sampai 100.',
        'error_code' => 'UNPROCESSABLE_ENTITY'
    ]);
}

try {
    $where = [];
    $param = [];

    if ($kategori !== null) {
        $where[] = 'l.kategori = ?';
        $param[] = $kategori;
    }
    if ($jenis !== null && $jenis !== '') {
        $where[] = 'l.jenis = ?';
        $param[] = $jenis;
    }
    if ($ip !== null && $ip !== '') {
        $where[] = 'l.ip = ?';
        $param[] = $ip;
    }
    if ($idUser !== null) {
        $where[] = 'l.id_user = ?';
        $param[] = $idUser;
    }
    if ($dari !== null) {
        $where[] = 'l.waktu >= ?';
        $param[] = $dari . ' 00:00:00';
    }
    if ($sampai !== null) {
        $where[] = 'l.waktu < DATE_ADD(?, INTERVAL 1 DAY)';
        $param[] = $sampai;
    }

    $sqlWhere = $where ? ('WHERE ' . implode(' AND ', $where)) : '';

    $stmtTotal = $pdo->prepare("SELECT COUNT(*) FROM log_aktivitas l $sqlWhere");
    $stmtTotal->execute($param);
    $total = (int) $stmtTotal->fetchColumn();

    $offset = ($halaman - 1) * $perHalaman;

    $stmt = $pdo->prepare(
        "SELECT l.id_log, l.waktu, l.kategori, l.jenis, l.id_user,
                COALESCE(u.username, l.username) AS username,
                u.nama, l.role, l.ip, l.halaman, l.keterangan
         FROM log_aktivitas l
         LEFT JOIN users u ON u.id_user = l.id_user
         $sqlWhere
         ORDER BY l.id_log DESC
         LIMIT " . (int) $perHalaman . ' OFFSET ' . (int) $offset
    );
    $stmt->execute($param);

    $data = array_map(static function (array $b): array {
        return [
            'id_log' => (int) $b['id_log'],
            'waktu' => $b['waktu'],
            'kategori' => $b['kategori'],
            'jenis' => $b['jenis'],
            'id_user' => $b['id_user'] !== null ? (int) $b['id_user'] : null,
            'username' => $b['username'],
            'nama' => $b['nama'],
            'role' => $b['role'],
            'ip' => $b['ip'],
            'halaman' => $b['halaman'],
            'keterangan' => $b['keterangan'],
        ];
    }, $stmt->fetchAll(PDO::FETCH_ASSOC));

    kirimJsonLog(200, [
        'success' => true,
        'data' => $data,
        'meta' => [
            'total' => $total,
            'halaman' => $halaman,
            'per_halaman' => $perHalaman,
            'total_halaman' => (int) ceil($total / $perHalaman),
        ]
    ]);
} catch (Throwable $e) {
    error_log('API log/daftar: ' . $e->getMessage());

    kirimJsonLog(500, [
        'success' => false,
        'message' => 'Terjadi kesalahan pada server.',
        'error_code' => 'INTERNAL_SERVER_ERROR'
    ]);
}
