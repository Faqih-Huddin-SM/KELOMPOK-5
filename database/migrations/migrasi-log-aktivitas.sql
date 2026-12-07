-- Log aktivitas: keamanan, aktivitas penting, dan kunjungan halaman.
-- Aman dijalankan berulang kali (tidak menghapus data yang sudah ada).
CREATE TABLE IF NOT EXISTS `log_aktivitas` (
  `id_log` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `waktu` datetime NOT NULL DEFAULT current_timestamp(),
  `kategori` enum('keamanan','aktivitas','kunjungan') NOT NULL,
  `jenis` varchar(30) NOT NULL,
  `id_user` int(11) DEFAULT NULL,
  `username` varchar(50) DEFAULT NULL,
  `role` varchar(10) DEFAULT NULL,
  `ip` varchar(45) NOT NULL,
  `halaman` varchar(60) DEFAULT NULL,
  `keterangan` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_log`),
  KEY `idx_log_kategori_waktu` (`kategori`,`waktu`),
  KEY `idx_log_jenis_waktu` (`jenis`,`waktu`),
  KEY `idx_log_ip_jenis_waktu` (`ip`,`jenis`,`waktu`),
  KEY `idx_log_halaman_waktu` (`halaman`,`waktu`),
  KEY `idx_log_user` (`id_user`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
