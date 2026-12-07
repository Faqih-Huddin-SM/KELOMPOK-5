<?php
/**
 * Pencatatan log aktivitas.
 *
 * Aturan pakai:
 *   catatLog('keamanan', 'login_gagal', 'Percobaan login gagal', null, ['username' => $u]);
 *   catatLog('aktivitas', 'akun_tambah', 'Menambah akun barber id 12');
 *
 * - Tidak pernah melempar error dan tidak pernah menghentikan request.
 *   Bila tabel belum ada atau database bermasalah, kesalahan hanya masuk error_log PHP.
 * - JANGAN pernah mengirim password, hash, atau isi session ke fungsi ini.
 * - Alamat IP diambil dari REMOTE_ADDR (X-Forwarded-For sengaja tidak dipercaya
 *   karena bisa dipalsukan pengunjung).
 */

require_once __DIR__ . '/../config/config.php';

if (!defined('LOG_RETENSI_HARI')) {
    define('LOG_RETENSI_HARI', 90);
}

if (!function_exists('koneksiLog')) {
    function koneksiLog(): ?PDO
    {
        static $koneksi = false;

        if ($koneksi === false) {
            try {
                $koneksi = new PDO(
                    'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
                    DB_USER,
                    DB_PASS,
                    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
                );
            } catch (Throwable $e) {
                error_log('koneksiLog: ' . $e->getMessage());
                $koneksi = null;
            }
        }

        return $koneksi;
    }
}

if (!function_exists('catatLog')) {
    /**
     * @param array{id_user?:int|null,username?:string|null,role?:string|null}|null $pengguna
     *        Kosong = diambil dari session yang sedang login.
     */
    function catatLog(
        string $kategori,
        string $jenis,
        ?string $keterangan = null,
        ?string $halaman = null,
        ?array $pengguna = null
    ): void {
        try {
            // Koneksi KHUSUS log, terpisah dari $pdo milik endpoint. Alasannya:
            //  - lastInsertId() milik endpoint tidak berubah oleh INSERT log,
            //  - log tetap tersimpan walau transaksi database endpoint di-rollback.
            $pdo = koneksiLog();

            if ($pdo === null) {
                return;
            }

            if (!in_array($kategori, ['keamanan', 'aktivitas', 'kunjungan'], true)) {
                return;
            }

            $bersih = static function (?string $teks, int $maks): ?string {
                if ($teks === null) {
                    return null;
                }
                $teks = preg_replace('/[\x00-\x1F\x7F]/u', ' ', $teks) ?? '';
                $teks = trim($teks);
                return $teks === '' ? null : mb_substr($teks, 0, $maks);
            };

            $idUser = $pengguna['id_user'] ?? ($_SESSION['id_user'] ?? null);
            $role = $pengguna['role'] ?? ($_SESSION['role'] ?? null);
            $username = $pengguna['username'] ?? null;

            $stmt = $pdo->prepare(
                'INSERT INTO log_aktivitas
                    (kategori, jenis, id_user, username, role, ip, halaman, keterangan)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
            );
            $stmt->execute([
                $kategori,
                $bersih($jenis, 30),
                $idUser !== null ? (int) $idUser : null,
                $bersih($username !== null ? (string) $username : null, 50),
                $bersih($role !== null ? (string) $role : null, 10),
                mb_substr((string) ($_SERVER['REMOTE_ADDR'] ?? 'tidak-diketahui'), 0, 45),
                $bersih($halaman, 60),
                $bersih($keterangan, 255),
            ]);

            // Sesekali buang log yang sudah melewati masa simpan.
            if (random_int(1, 200) === 1) {
                $pdo->exec(
                    'DELETE FROM log_aktivitas
                     WHERE waktu < (NOW() - INTERVAL ' . (int) LOG_RETENSI_HARI . ' DAY)
                     LIMIT 1000'
                );
            }
        } catch (Throwable $e) {
            error_log('catatLog: ' . $e->getMessage());
        }
    }
}

if (!function_exists('catatKunjunganHalaman')) {
    /**
     * Mencatat kunjungan satu halaman menu. Hanya untuk halaman yang terdaftar
     * di config/menu.php, hanya permintaan GET, dan dihitung sekali per 10 detik
     * untuk halaman yang sama (muat ulang cepat tidak digandakan).
     */
    function catatKunjunganHalaman(): void
    {
        try {
            if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') {
                return;
            }

            $menu = require __DIR__ . '/../config/menu.php';
            $halaman = basename((string) ($_SERVER['SCRIPT_NAME'] ?? ''), '.php');

            if (!isset($menu[$halaman]) || empty($_SESSION['id_user'])) {
                return;
            }

            $kunci = '_log_kunjungan_' . $halaman;
            $sekarang = time();

            if (isset($_SESSION[$kunci]) && ($sekarang - (int) $_SESSION[$kunci]) < 10) {
                return;
            }

            $_SESSION[$kunci] = $sekarang;
            catatLog('kunjungan', 'halaman', null, $halaman);
        } catch (Throwable $e) {
            error_log('catatKunjunganHalaman: ' . $e->getMessage());
        }
    }
}
