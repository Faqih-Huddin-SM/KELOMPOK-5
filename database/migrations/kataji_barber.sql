-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 07 Des 2026 pada 09.00
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `kataji_barber`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `detail_transaksi`
--

CREATE TABLE `detail_transaksi` (
  `id_detail` int(11) NOT NULL,
  `id_transaksi` int(11) NOT NULL,
  `id_layanan` int(11) DEFAULT NULL,
  `nama_layanan_saat_transaksi` varchar(100) NOT NULL,
  `harga_saat_transaksi` int(11) NOT NULL,
  `hpp_saat_transaksi` int(11) DEFAULT NULL,
  `jumlah` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `detail_transaksi`
--

INSERT INTO `detail_transaksi` (`id_detail`, `id_transaksi`, `id_layanan`, `nama_layanan_saat_transaksi`, `harga_saat_transaksi`, `hpp_saat_transaksi`, `jumlah`) VALUES
(1, 1, 1, 'Potong rambut reguler', 50000, NULL, 2),
(2, 2, 1, 'Potong rambut reguler', 50000, NULL, 2),
(4, 4, 2, 'Coloring', 250000, NULL, 2),
(6, 6, 2, 'Coloring', 250000, NULL, 2),
(7, 7, 2, 'Coloring', 250000, NULL, 2),
(8, 8, 1, 'Potong rambut reguler', 50000, NULL, 2),
(9, 9, 1, 'Potong rambut reguler', 50000, NULL, 2),
(10, 10, 1, 'Potong rambut reguler', 50000, NULL, 2),
(11, 11, 2, 'Coloring', 250000, NULL, 2),
(12, 12, 1, 'Potong rambut reguler', 50000, NULL, 1),
(13, 12, 3, 'Creambath', 100000, NULL, 3),
(14, 13, 1, 'Potong rambut reguler', 50000, NULL, 2),
(15, 14, 3, 'Creambath', 100000, NULL, 2),
(16, 15, 1, 'Potong rambut reguler', 50000, NULL, 2),
(17, 16, 1, 'Potong rambut reguler', 50000, NULL, 1),
(18, 16, 2, 'Coloring', 250000, NULL, 3),
(19, 17, 1, 'Potong rambut reguler', 50000, NULL, 1),
(20, 17, 2, 'Coloring', 250000, NULL, 3),
(21, 18, 1, 'Potong rambut reguler', 50000, NULL, 1),
(22, 18, 3, 'Creambath', 100000, NULL, 1),
(23, 19, 3, 'Creambath', 100000, NULL, 1),
(24, 20, 3, 'Creambath', 100000, NULL, 1),
(25, 21, 1, 'Potong rambut reguler', 50000, NULL, 1),
(26, 21, 3, 'Creambath', 100000, NULL, 1),
(27, 22, 1, 'Potong rambut reguler', 50000, NULL, 1),
(28, 22, 3, 'Creambath', 100000, NULL, 1),
(29, 23, 3, 'Creambath', 100000, NULL, 1),
(30, 24, 1, 'Potong rambut reguler', 50000, NULL, 1),
(31, 24, 3, 'Creambath', 100000, NULL, 1),
(32, 25, 1, 'Potong rambut reguler', 50000, NULL, 1),
(33, 25, 3, 'Creambath', 100000, NULL, 1),
(34, 26, 3, 'Creambath', 100000, NULL, 1),
(35, 27, 3, 'Creambath', 100000, NULL, 2),
(36, 28, 1, 'Potong rambut reguler', 50000, NULL, 1),
(37, 28, 3, 'Creambath', 100000, NULL, 1),
(38, 29, 2, 'Coloring', 250000, NULL, 1),
(39, 29, 1, 'Potong rambut reguler', 50000, NULL, 1),
(40, 30, 1, 'Potong rambut reguler', 50000, NULL, 1),
(41, 30, 3, 'Creambath', 100000, NULL, 1),
(46, 35, 3, 'Creambath', 100000, NULL, 2),
(47, 36, 1, 'Potong rambut reguler', 50000, NULL, 2),
(48, 37, 1, 'Potong rambut reguler', 50000, NULL, 1),
(49, 37, 2, 'Coloring', 250000, NULL, 3),
(50, 38, 1, 'Potong rambut reguler', 50000, NULL, 1),
(51, 38, 2, 'Coloring', 250000, NULL, 3),
(59, 43, 3, 'Creambath', 100000, NULL, 2),
(60, 44, 1, 'Potong rambut reguler', 50000, NULL, 2),
(65, 49, 2, 'Coloring', 250000, NULL, 1),
(66, 50, 2, 'Coloring', 250000, NULL, 1),
(68, 52, 1, 'Potong rambut reguler', 50000, NULL, 2),
(71, 55, 1, 'Potong rambut reguler', 50000, NULL, 2),
(74, 58, 1, 'Potong rambut reguler', 50000, NULL, 2),
(84, 66, 1, 'Potong rambut reguler', 50000, NULL, 1),
(85, 66, 3, 'Creambath', 100000, NULL, 2),
(104, 79, 1, 'Potong rambut reguler', 50000, NULL, 1),
(105, 79, 3, 'Creambath', 100000, NULL, 3),
(110, 83, 1, 'Potong rambut reguler', 50000, NULL, 1),
(115, 87, 1, 'Potong rambut reguler', 50000, NULL, 1),
(116, 87, 3, 'Creambath', 100000, NULL, 3),
(126, 95, 1, 'Potong rambut reguler', 50000, NULL, 1),
(127, 95, 3, 'Creambath', 100000, NULL, 3),
(131, 98, 1, 'Potong rambut reguler', 50000, NULL, 1),
(132, 98, 3, 'Creambath', 100000, NULL, 3),
(144, 107, 3, 'Creambath', 100000, NULL, 1),
(145, 108, 1, 'Potong rambut reguler', 50000, NULL, 2),
(146, 108, 2, 'Coloring', 250000, NULL, 1),
(147, 109, 1, 'Potong rambut reguler', 50000, NULL, 1);

-- --------------------------------------------------------

--
-- Struktur dari tabel `info_usaha`
--

CREATE TABLE `info_usaha` (
  `id_info` tinyint(3) UNSIGNED NOT NULL DEFAULT 1,
  `alamat` varchar(255) NOT NULL,
  `tautan_peta` varchar(500) NOT NULL,
  `hari_awal` tinyint(3) UNSIGNED NOT NULL,
  `hari_akhir` tinyint(3) UNSIGNED NOT NULL,
  `jam_buka` time NOT NULL,
  `jam_tutup` time NOT NULL,
  `nomor_whatsapp` varchar(20) NOT NULL,
  `instagram` varchar(50) DEFAULT NULL,
  `tiktok` varchar(50) DEFAULT NULL,
  `facebook` varchar(50) DEFAULT NULL,
  `tagline` varchar(100) DEFAULT NULL,
  `tentang` varchar(500) DEFAULT NULL,
  `diperbarui_pada` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `info_usaha`
--

INSERT INTO `info_usaha` (`id_info`, `alamat`, `tautan_peta`, `hari_awal`, `hari_akhir`, `jam_buka`, `jam_tutup`, `nomor_whatsapp`, `instagram`, `tiktok`, `facebook`, `tagline`, `tentang`, `diperbarui_pada`) VALUES
(1, 'Jl. Perjuangan, Karyamulya, Kec. Kesambi, Kota Cirebon, Jawa Barat 45135', 'https://maps.app.goo.gl/gZs9eQHwgoipwsTr9', 1, 6, '10:00:00', '23:00:00', '083197274925', NULL, 'kataji_barber', NULL, 'Rapi setiap hari', 'Barbershop uji.', '2026-12-02 05:07:14');

-- --------------------------------------------------------

--
-- Struktur dari tabel `layanan`
--

CREATE TABLE `layanan` (
  `id_layanan` int(11) NOT NULL,
  `nama_layanan` varchar(100) NOT NULL,
  `harga` int(11) NOT NULL,
  `hpp` int(11) DEFAULT NULL,
  `icon_layanan` varchar(255) DEFAULT NULL,
  `aktif` tinyint(1) NOT NULL DEFAULT 1,
  `dibuat_pada` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `layanan`
--

INSERT INTO `layanan` (`id_layanan`, `nama_layanan`, `harga`, `hpp`, `icon_layanan`, `aktif`, `dibuat_pada`) VALUES
(1, 'potong rambut reguler', 55000, 10000, NULL, 1, '2026-10-28 10:36:46'),
(2, 'Coloring', 250000, NULL, NULL, 1, '2026-10-28 10:36:46'),
(3, 'Creambath', 100000, NULL, NULL, 1, '2026-10-28 10:36:46');

-- --------------------------------------------------------

--
-- Struktur dari tabel `log_aktivitas`
--

CREATE TABLE `log_aktivitas` (
  `id_log` bigint(20) UNSIGNED NOT NULL,
  `waktu` datetime NOT NULL DEFAULT current_timestamp(),
  `kategori` enum('keamanan','aktivitas','kunjungan') NOT NULL,
  `jenis` varchar(30) NOT NULL,
  `id_user` int(11) DEFAULT NULL,
  `username` varchar(50) DEFAULT NULL,
  `role` varchar(10) DEFAULT NULL,
  `ip` varchar(45) NOT NULL,
  `halaman` varchar(60) DEFAULT NULL,
  `keterangan` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `log_aktivitas`
--

INSERT INTO `log_aktivitas` (`id_log`, `waktu`, `kategori`, `jenis`, `id_user`, `username`, `role`, `ip`, `halaman`, `keterangan`) VALUES
(1, '2026-12-07 14:19:19', 'kunjungan', 'halaman', 1, NULL, 'owner', '127.0.0.1', 'dashboard', NULL),
(2, '2026-12-07 14:19:21', 'aktivitas', 'logout', 1, NULL, 'owner', '127.0.0.1', NULL, 'Logout'),
(3, '2026-12-07 14:19:28', 'keamanan', 'login_gagal', NULL, 'erik', NULL, '127.0.0.1', NULL, 'Username atau password salah'),
(4, '2026-12-07 14:19:32', 'keamanan', 'login_gagal', NULL, 'erik', NULL, '127.0.0.1', NULL, 'Username atau password salah'),
(5, '2026-12-07 14:19:35', 'keamanan', 'login_gagal', NULL, 'erik', NULL, '127.0.0.1', NULL, 'Username atau password salah'),
(6, '2026-12-07 14:19:41', 'aktivitas', 'login_berhasil', 1, 'erik', 'owner', '127.0.0.1', NULL, 'Login via API'),
(7, '2026-12-07 14:19:41', 'kunjungan', 'halaman', 1, NULL, 'owner', '127.0.0.1', 'dashboard', NULL);

-- --------------------------------------------------------

--
-- Struktur dari tabel `pelanggan`
--

CREATE TABLE `pelanggan` (
  `id_pelanggan` int(11) NOT NULL,
  `nama` varchar(100) DEFAULT NULL,
  `no_hp` varchar(20) DEFAULT NULL,
  `dibuat_pada` timestamp NOT NULL DEFAULT current_timestamp(),
  `dihapus_pada` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `pelanggan`
--

INSERT INTO `pelanggan` (`id_pelanggan`, `nama`, `no_hp`, `dibuat_pada`, `dihapus_pada`) VALUES
(1, 'zaki', NULL, '2026-10-28 11:02:18', NULL),
(2, 'zaki', NULL, '2026-10-28 11:02:46', '2026-10-29 09:56:21'),
(3, 'zaki', NULL, '2026-10-28 13:30:36', '2026-10-29 09:56:21'),
(4, 'zaki', NULL, '2026-10-28 13:30:45', '2026-10-29 09:56:21'),
(5, 'zaki', NULL, '2026-10-28 13:30:51', '2026-10-29 09:56:21'),
(6, 'zaki', NULL, '2026-10-28 13:31:03', '2026-10-29 09:56:21'),
(7, 'kiki', NULL, '2026-10-28 13:31:15', NULL),
(8, 'kiki', NULL, '2026-10-28 14:00:27', '2026-11-16 22:48:04'),
(9, 'abdul', NULL, '2026-10-29 06:37:56', '2026-11-16 22:48:04'),
(11, 'bagas', NULL, '2026-10-29 06:42:34', NULL),
(12, 'Demo Tren', NULL, '2026-10-30 04:09:29', NULL),
(13, 'Pelanggan Otomasi 1793353118148', NULL, '2026-10-30 09:38:38', NULL),
(14, 'Pelanggan Otomasi 1793353291249', NULL, '2026-10-30 09:41:31', NULL),
(15, 'bagas', NULL, '2026-10-30 09:42:19', NULL),
(18, 'bagas', NULL, '2026-10-31 03:17:02', NULL),
(19, 'Terlaris 1793457804195', NULL, '2026-10-31 14:43:33', NULL),
(20, 'Terlaris Multi 1793457804195', NULL, '2026-10-31 14:45:02', NULL),
(21, 'zaki', NULL, '2026-11-01 14:03:33', NULL),
(22, 'bagas', NULL, '2026-11-02 01:55:46', NULL),
(23, 'Pelanggan Barber 1793584546156', NULL, '2026-11-02 01:55:47', NULL),
(24, 'bagas', NULL, '2026-11-02 02:01:17', NULL),
(25, 'Pelanggan Pemasukan 1793584546156', NULL, '2026-11-03 07:14:46', NULL),
(26, 'baba', NULL, '2026-11-04 02:01:49', NULL),
(27, 'baba', NULL, '2026-11-04 02:02:00', NULL),
(28, 'baba', NULL, '2026-11-04 02:02:06', NULL),
(29, 'bagas', NULL, '2026-11-05 00:56:07', NULL),
(30, 'Pelanggan Barber 1793840167101', NULL, '2026-11-05 00:56:08', NULL),
(31, 'bagas', NULL, '2026-11-05 04:22:14', NULL),
(32, 'Pelanggan Barber 1793852534097', NULL, '2026-11-05 04:22:15', NULL),
(33, 'bagas', NULL, '2026-11-05 04:25:49', NULL),
(34, 'Pelanggan Barber 1793852748956', NULL, '2026-11-05 04:25:50', NULL),
(35, 'Pelanggan Pemasukan 1793852748956', NULL, '2026-11-05 06:18:23', NULL),
(36, 'Pelanggan Pemasukan 1793852748956', NULL, '2026-11-05 06:18:45', NULL),
(37, 'Terlaris 1793860439534', NULL, '2026-11-05 06:33:59', NULL),
(38, 'Terlaris 1793860888365', NULL, '2026-11-05 06:41:36', NULL),
(39, 'Terlaris Multi 1793860888365', NULL, '2026-11-05 06:43:15', NULL),
(40, 'Terlaris Multi 1793860888365', NULL, '2026-11-05 06:43:27', NULL),
(42, 'Terlaris Multi 1793860888365', NULL, '2026-11-05 06:44:13', NULL),
(43, 'Terlaris 1793861859402', NULL, '2026-11-05 06:57:39', NULL),
(44, 'Terlaris Multi 1793861859402', NULL, '2026-11-05 06:57:39', NULL),
(45, 'Terlaris 1793862016180', NULL, '2026-11-05 07:00:16', NULL),
(46, 'Terlaris Multi 1793862016180', NULL, '2026-11-05 07:00:16', NULL),
(47, 'Pelanggan Terlaris 1793860888365', NULL, '2026-11-05 07:15:28', NULL),
(48, 'Pelanggan Terlaris Multi 1793860888365', NULL, '2026-11-05 07:15:28', NULL),
(49, 'Pelanggan Terlaris 1793860888365', NULL, '2026-11-05 07:16:37', NULL),
(50, 'Pelanggan Terlaris Multi 1793860888365', NULL, '2026-11-05 07:16:37', NULL),
(51, 'Pelanggan Terlaris 1793860888365', NULL, '2026-11-05 07:17:43', NULL),
(52, 'Pelanggan Terlaris Multi 1793860888365', NULL, '2026-11-05 07:17:43', NULL),
(53, 'Pelanggan Terlaris 1793860888365', NULL, '2026-11-05 07:18:36', NULL),
(54, 'Pelanggan Terlaris Multi 1793860888365', NULL, '2026-11-05 07:18:36', NULL),
(55, 'Pelanggan Laporan 1793927535021', NULL, '2026-11-06 01:12:29', NULL),
(56, 'Pelanggan Laporan 1793930303990', NULL, '2026-11-06 01:58:24', '2026-11-06 08:58:28'),
(57, 'Pelanggan Akun Barber mw9t8wlw', NULL, '2026-11-09 22:09:04', NULL),
(58, 'Pelanggan Laporan 1794378984752', NULL, '2026-11-11 06:36:25', '2026-11-11 13:36:29'),
(59, 'RiwayatUji1794379953018', NULL, '2026-11-11 06:52:33', '2026-11-11 13:52:39'),
(60, 'Pelanggan Laporan 1794380133559', NULL, '2026-11-11 06:55:33', '2026-11-11 13:55:37'),
(61, 'Pelanggan Akun Barber mwbrml7i', NULL, '2026-11-11 06:56:20', NULL),
(62, 'Pelanggan Akun Barber mwbrth1l', NULL, '2026-11-11 07:01:41', NULL),
(63, 'RiwayatUji1794385470190', NULL, '2026-11-11 08:24:30', '2026-11-11 15:24:36'),
(64, 'RiwayatUji1794389016333', NULL, '2026-11-11 09:23:37', '2026-11-11 16:23:42'),
(65, 'RiwayatUji1794389079654', NULL, '2026-11-11 09:24:40', '2026-11-11 16:24:45'),
(66, 'RiwayatUji1794389233005', NULL, '2026-11-11 09:27:13', '2026-11-11 16:27:19'),
(67, 'Pelanggan Multi 1794389233005', NULL, '2026-11-11 09:27:19', NULL),
(68, 'Pelanggan Laporan 1794389240724', NULL, '2026-11-11 09:27:21', '2026-11-11 16:27:24'),
(69, 'Pelanggan Akun Barber mwbx0yqw', NULL, '2026-11-11 09:27:29', NULL),
(70, 'RiwayatUji1794449377935', NULL, '2026-11-12 02:09:38', '2026-11-12 09:09:44'),
(71, 'Zaky', NULL, '2026-11-16 15:49:57', NULL),
(83, 'RiwayatUji1794630516705', NULL, '2026-11-26 13:18:42', NULL),
(84, 'Pelanggan Akun Barber mx4ir99k', NULL, '2026-12-01 09:53:19', NULL),
(86, 'Pelanggan Akun Barber mx5n5q52', NULL, '2026-12-02 04:44:19', NULL),
(87, 'Pelanggan Akun Barber mx5np0q3', NULL, '2026-12-02 04:59:19', NULL),
(88, 'Pelanggan Akun Barber mx5nsdr2', NULL, '2026-12-02 05:01:56', NULL),
(89, 'Pelanggan Akun Barber mx5nzc1o', NULL, '2026-12-02 05:07:21', NULL);

-- --------------------------------------------------------

--
-- Struktur dari tabel `pengeluaran`
--

CREATE TABLE `pengeluaran` (
  `id_pengeluaran` int(11) NOT NULL,
  `id_user` int(11) NOT NULL,
  `tanggal` date NOT NULL,
  `kategori` varchar(100) NOT NULL,
  `nominal` int(11) NOT NULL,
  `keterangan` varchar(255) DEFAULT NULL,
  `dibuat_pada` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `pengeluaran`
--

INSERT INTO `pengeluaran` (`id_pengeluaran`, `id_user`, `tanggal`, `kategori`, `nominal`, `keterangan`, `dibuat_pada`) VALUES
(4, 1, '2026-11-09', 'Operasional', 10000, NULL, '2026-11-09 08:54:45');

-- --------------------------------------------------------

--
-- Struktur dari tabel `transaksi`
--

CREATE TABLE `transaksi` (
  `id_transaksi` int(11) NOT NULL,
  `id_pencatat` int(11) DEFAULT NULL,
  `id_barber` int(11) NOT NULL,
  `id_pelanggan` int(11) DEFAULT NULL,
  `tanggal` date NOT NULL,
  `waktu` time NOT NULL,
  `total_harga` int(11) NOT NULL DEFAULT 0,
  `metode_pembayaran` enum('cash','qris','transfer') NOT NULL DEFAULT 'cash',
  `dibuat_pada` timestamp NOT NULL DEFAULT current_timestamp(),
  `dihapus_pada` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `transaksi`
--

INSERT INTO `transaksi` (`id_transaksi`, `id_pencatat`, `id_barber`, `id_pelanggan`, `tanggal`, `waktu`, `total_harga`, `metode_pembayaran`, `dibuat_pada`, `dihapus_pada`) VALUES
(1, 1, 2, 1, '2026-10-28', '18:02:18', 100000, 'cash', '2026-10-28 11:02:18', NULL),
(2, 1, 2, 2, '2026-10-28', '18:02:46', 100000, 'cash', '2026-10-28 11:02:46', NULL),
(4, 1, 3, 4, '2026-10-28', '20:30:45', 500000, 'cash', '2026-10-28 13:30:45', NULL),
(6, 1, 3, 6, '2026-10-28', '20:31:03', 500000, 'cash', '2026-10-28 13:31:03', NULL),
(7, 1, 1, 7, '2026-10-28', '20:31:15', 500000, 'cash', '2026-10-28 13:31:15', NULL),
(8, 1, 2, 7, '2026-10-28', '20:31:35', 100000, 'qris', '2026-10-28 13:31:35', NULL),
(9, 1, 2, 7, '2026-10-28', '20:31:45', 100000, 'qris', '2026-10-28 13:31:45', NULL),
(10, 1, 2, 3, '2026-10-28', '21:00:19', 100000, 'qris', '2026-10-28 14:00:19', NULL),
(11, 1, 1, 5, '2026-10-28', '21:00:27', 500000, 'cash', '2026-10-28 14:00:27', '2026-10-29 14:27:21'),
(12, 1, 1, 1, '2026-10-29', '13:21:51', 350000, 'transfer', '2026-10-29 06:21:51', NULL),
(13, 1, 1, 5, '2026-10-29', '13:37:56', 100000, 'cash', '2026-10-29 06:37:56', NULL),
(14, 1, 2, 11, '2026-10-29', '13:42:34', 200000, 'cash', '2026-10-29 06:42:34', NULL),
(15, 1, 1, 11, '2026-10-29', '13:43:45', 100000, 'qris', '2026-10-29 06:43:45', NULL),
(16, 1, 1, 11, '2026-10-29', '15:15:29', 800000, 'transfer', '2026-10-29 08:15:29', NULL),
(17, 1, 1, 11, '2026-10-29', '16:48:39', 800000, 'transfer', '2026-10-29 09:48:39', '2026-10-29 16:48:43'),
(18, 1, 2, 12, '2026-10-17', '10:00:00', 150000, 'cash', '2026-10-30 04:09:29', NULL),
(19, 1, 2, 12, '2026-10-18', '10:00:00', 100000, 'qris', '2026-10-30 04:09:29', NULL),
(20, 1, 2, 12, '2026-10-19', '10:00:00', 100000, 'transfer', '2026-10-30 04:09:29', NULL),
(21, 1, 2, 12, '2026-10-20', '10:00:00', 150000, 'cash', '2026-10-30 04:09:29', NULL),
(22, 1, 2, 12, '2026-10-21', '10:00:00', 150000, 'qris', '2026-10-30 04:09:29', NULL),
(23, 1, 2, 12, '2026-10-22', '10:00:00', 100000, 'transfer', '2026-10-30 04:09:29', NULL),
(24, 1, 2, 12, '2026-10-23', '10:00:00', 150000, 'cash', '2026-10-30 04:09:29', NULL),
(25, 1, 2, 12, '2026-10-24', '10:00:00', 150000, 'qris', '2026-10-30 04:09:29', NULL),
(26, 1, 2, 12, '2026-10-25', '10:00:00', 100000, 'transfer', '2026-10-30 04:09:29', NULL),
(27, 1, 2, 12, '2026-10-27', '10:00:00', 200000, 'cash', '2026-10-30 04:09:29', NULL),
(28, 1, 2, 12, '2026-10-28', '10:00:00', 150000, 'qris', '2026-10-30 04:09:29', NULL),
(29, 1, 2, 12, '2026-10-29', '10:00:00', 300000, 'transfer', '2026-10-30 04:09:29', NULL),
(30, 1, 2, 12, '2026-10-30', '10:00:00', 150000, 'cash', '2026-10-30 04:09:29', NULL),
(35, 1, 2, 15, '2026-10-30', '16:42:19', 200000, 'cash', '2026-10-30 09:42:19', NULL),
(36, 1, 1, 11, '2026-10-30', '16:42:26', 100000, 'qris', '2026-10-30 09:42:26', NULL),
(37, 1, 1, 15, '2026-10-31', '00:05:23', 800000, 'transfer', '2026-10-30 17:05:23', NULL),
(38, 1, 2, 15, '2026-10-31', '00:05:30', 800000, 'transfer', '2026-10-30 17:05:30', NULL),
(43, 1, 2, 22, '2026-11-02', '08:55:46', 200000, 'cash', '2026-11-02 01:55:46', NULL),
(44, 1, 1, 11, '2026-11-02', '08:55:46', 100000, 'qris', '2026-11-02 01:55:46', NULL),
(49, 1, 2, 27, '2026-11-04', '09:02:00', 250000, 'cash', '2026-11-04 02:02:00', NULL),
(50, 1, 2, 28, '2026-11-04', '09:02:06', 250000, 'cash', '2026-11-04 02:02:06', NULL),
(52, 1, 1, 11, '2026-11-05', '07:56:07', 100000, 'qris', '2026-11-05 00:56:07', NULL),
(55, 1, 1, 11, '2026-11-05', '11:22:14', 100000, 'qris', '2026-11-05 04:22:14', NULL),
(58, 1, 1, 11, '2026-11-05', '11:25:49', 100000, 'qris', '2026-11-05 04:25:49', NULL),
(66, 1, 1, 42, '2026-11-05', '13:44:13', 250000, 'qris', '2026-11-05 06:44:13', NULL),
(79, 1, 1, 1, '2026-11-06', '07:49:39', 350000, 'transfer', '2026-11-06 00:49:39', NULL),
(83, 1, 2, 57, '2026-11-10', '05:09:05', 50000, 'cash', '2026-11-09 22:09:05', NULL),
(87, 1, 1, 1, '2026-11-11', '13:52:39', 350000, 'transfer', '2026-11-11 06:52:39', NULL),
(95, 1, 1, 1, '2026-11-11', '16:23:43', 350000, 'transfer', '2026-11-11 09:23:43', NULL),
(98, 1, 1, 1, '2026-11-11', '16:24:46', 350000, 'transfer', '2026-11-11 09:24:46', NULL),
(107, 1, 1, 71, '2026-11-16', '22:49:57', 100000, 'cash', '2026-11-16 15:49:57', NULL),
(108, 1, 1, 83, '2026-11-26', '20:18:42', 350000, 'cash', '2026-11-26 13:18:42', NULL),
(109, 1, 1, 83, '2026-11-26', '20:25:28', 50000, 'qris', '2026-11-26 13:25:28', NULL);

-- --------------------------------------------------------

--
-- Struktur dari tabel `users`
--

CREATE TABLE `users` (
  `id_user` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `nama` varchar(100) NOT NULL,
  `role` enum('owner','barber') NOT NULL,
  `spesialisasi` varchar(100) DEFAULT NULL,
  `foto` varchar(255) DEFAULT NULL,
  `aktif` tinyint(1) NOT NULL DEFAULT 1,
  `dibuat_pada` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `users`
--

INSERT INTO `users` (`id_user`, `username`, `password_hash`, `nama`, `role`, `spesialisasi`, `foto`, `aktif`, `dibuat_pada`) VALUES
(1, 'erik', '$2y$10$/VwJT12NX0IkgQtA9aRazuQrNqtgPXwdsDSlBJnKyU478C.UNxDJm', 'Erik Syarif Hidayat', 'owner', NULL, NULL, 1, '2026-10-28 10:36:46'),
(2, 'sandi', '$2y$10$/agFFzgU4jt2l8i5g0Ue9umazju1E7RUyPnF0ZY9OTNuS91Dh3Cei', 'Sandi', 'barber', 'Potong rambut & coloring', NULL, 1, '2026-10-28 10:36:46'),
(3, 'ujang', '$2y$10$87lBSMtj35mQEXxlgbuclOuFrNofALaYCaXzQZUIerG7qfyll5.K2', 'Ujang', 'barber', 'Creambath & keratin smooth', NULL, 1, '2026-10-28 10:36:46'),
(20, 'fototesmwsuqki1', '$2y$10$kou9LUPzk41PrRai9RLdluXyuJSYXTZ5JgT6P.mDWBnq3CoLVj60G', 'messi2018', 'barber', 'Foto', 'uploads/barber/5e8ccc6dfa1b8c826f4692f00c3fdfae.jpg', 1, '2026-11-23 05:55:40'),
(22, 'fototesmwswrfwi', '$2y$10$3vGYCHbfCRflVDz46lqb6.DMovgtU6b3CH10t5atoKBDE3AKFHDOq', 'Cristiano Ronaldo', 'barber', 'BOAT', 'uploads/barber/03bb25b41bc2118f8344ad9a8d23b275.png', 1, '2026-11-23 06:52:08'),
(51, 'zekikece', '$2y$10$TwcwO9LJB2U3Zh5pXSTpr.PN9ew.0AwdYe9/Mqiw8Tnqz.3/ubmU6', 'zaki', 'barber', NULL, NULL, 1, '2026-12-02 04:38:42');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `detail_transaksi`
--
ALTER TABLE `detail_transaksi`
  ADD PRIMARY KEY (`id_detail`),
  ADD KEY `idx_detail_transaksi` (`id_transaksi`),
  ADD KEY `idx_detail_layanan` (`id_layanan`);

--
-- Indeks untuk tabel `info_usaha`
--
ALTER TABLE `info_usaha`
  ADD PRIMARY KEY (`id_info`);

--
-- Indeks untuk tabel `layanan`
--
ALTER TABLE `layanan`
  ADD PRIMARY KEY (`id_layanan`),
  ADD KEY `idx_layanan_aktif` (`aktif`);

--
-- Indeks untuk tabel `log_aktivitas`
--
ALTER TABLE `log_aktivitas`
  ADD PRIMARY KEY (`id_log`),
  ADD KEY `idx_log_kategori_waktu` (`kategori`,`waktu`),
  ADD KEY `idx_log_jenis_waktu` (`jenis`,`waktu`),
  ADD KEY `idx_log_ip_jenis_waktu` (`ip`,`jenis`,`waktu`),
  ADD KEY `idx_log_halaman_waktu` (`halaman`,`waktu`),
  ADD KEY `idx_log_user` (`id_user`);

--
-- Indeks untuk tabel `pelanggan`
--
ALTER TABLE `pelanggan`
  ADD PRIMARY KEY (`id_pelanggan`),
  ADD KEY `idx_pelanggan_nama` (`nama`),
  ADD KEY `idx_pelanggan_dihapus` (`dihapus_pada`);

--
-- Indeks untuk tabel `pengeluaran`
--
ALTER TABLE `pengeluaran`
  ADD PRIMARY KEY (`id_pengeluaran`),
  ADD KEY `idx_pengeluaran_tanggal` (`tanggal`),
  ADD KEY `idx_pengeluaran_user` (`id_user`);

--
-- Indeks untuk tabel `transaksi`
--
ALTER TABLE `transaksi`
  ADD PRIMARY KEY (`id_transaksi`),
  ADD KEY `idx_transaksi_tanggal` (`tanggal`,`dihapus_pada`),
  ADD KEY `idx_transaksi_barber` (`id_barber`,`tanggal`),
  ADD KEY `idx_transaksi_pencatat` (`id_pencatat`),
  ADD KEY `idx_transaksi_pelanggan` (`id_pelanggan`);

--
-- Indeks untuk tabel `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id_user`),
  ADD UNIQUE KEY `uq_users_username` (`username`),
  ADD KEY `idx_users_role_aktif` (`role`,`aktif`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `detail_transaksi`
--
ALTER TABLE `detail_transaksi`
  MODIFY `id_detail` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=153;

--
-- AUTO_INCREMENT untuk tabel `layanan`
--
ALTER TABLE `layanan`
  MODIFY `id_layanan` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=73;

--
-- AUTO_INCREMENT untuk tabel `log_aktivitas`
--
ALTER TABLE `log_aktivitas`
  MODIFY `id_log` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT untuk tabel `pelanggan`
--
ALTER TABLE `pelanggan`
  MODIFY `id_pelanggan` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=90;

--
-- AUTO_INCREMENT untuk tabel `pengeluaran`
--
ALTER TABLE `pengeluaran`
  MODIFY `id_pengeluaran` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT untuk tabel `transaksi`
--
ALTER TABLE `transaksi`
  MODIFY `id_transaksi` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=115;

--
-- AUTO_INCREMENT untuk tabel `users`
--
ALTER TABLE `users`
  MODIFY `id_user` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=84;

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `detail_transaksi`
--
ALTER TABLE `detail_transaksi`
  ADD CONSTRAINT `fk_detail_layanan` FOREIGN KEY (`id_layanan`) REFERENCES `layanan` (`id_layanan`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_detail_transaksi` FOREIGN KEY (`id_transaksi`) REFERENCES `transaksi` (`id_transaksi`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Ketidakleluasaan untuk tabel `pengeluaran`
--
ALTER TABLE `pengeluaran`
  ADD CONSTRAINT `fk_pengeluaran_user` FOREIGN KEY (`id_user`) REFERENCES `users` (`id_user`) ON UPDATE CASCADE;

--
-- Ketidakleluasaan untuk tabel `transaksi`
--
ALTER TABLE `transaksi`
  ADD CONSTRAINT `fk_transaksi_barber` FOREIGN KEY (`id_barber`) REFERENCES `users` (`id_user`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_transaksi_pelanggan` FOREIGN KEY (`id_pelanggan`) REFERENCES `pelanggan` (`id_pelanggan`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_transaksi_pencatat` FOREIGN KEY (`id_pencatat`) REFERENCES `users` (`id_user`) ON DELETE SET NULL ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
