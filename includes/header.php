<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

$role = $_SESSION['role'] ?? '';
$nama = $_SESSION['nama'] ?? '';

$current_page = basename($_SERVER['PHP_SELF']);
$ga_feature_map = [
    'dashboard.php'   => 'dashboard',
    'transaksi.php'   => 'transaksi',
    'riwayat.php'     => 'riwayat',
    'barber.php'      => 'data_barber',
    'layanan.php'     => 'layanan',
    'pemasukan.php'   => 'pemasukan',
    'pengeluaran.php' => 'pengeluaran',
    'laporan.php'     => 'laporan',
    'pelanggan.php'   => 'pelanggan',
    'konten_web.php'  => 'konten_web',
    'status_saya.php' => 'status_saya',
    'profile.php'     => 'profil',
];
$ga_feature_name = $ga_feature_map[$current_page] ?? 'lainnya';
$login_notification = $_SESSION['login_notification'] ?? '';
unset($_SESSION['login_notification']);
?>

<!DOCTYPE html>
<html lang="id">
<head>
<?php require_once __DIR__ . '/analytics.php'; ?>

    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Kataji Barber</title>

    <!-- Google Fonts -->
    <!-- Pastikan 3 baris ini ada dan file sudah di-SAVE -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=New+Amsterdam&display=swap" rel="stylesheet">

    <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
    >

    <!-- Bootstrap 5 -->
    <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        rel="stylesheet"
    >

    <!-- Custom Style -->
    <link
        rel="stylesheet"
        href="/KELOMPOK-5/assets/css/style.css?v=63"
    >
</head>

<body>
<?php if ($login_notification !== ''): ?>
    <div class="transaction-success login-notification show">
        <?= htmlspecialchars($login_notification) ?>
    </div>
<?php endif; ?>
<div class="app-layout">

    <!-- SIDEBAR -->
    <aside class="app-sidebar <?= $role === 'owner' ? 'app-sidebar--owner' : '' ?>">

        <!-- LOGO & BRAND -->
        <div class="sidebar-logo">
            <a
                
                class="sidebar-brand-link"
            >
                <img
                    src="/KELOMPOK-5/assets/img/logo-kataji.png"
                    alt="Logo Kataji Barber"
                >
                <span class="sidebar-brand-text">
                    KATAJI BARBER
                </span>
            </a>
        </div>

        <!-- MENU NAVIGASI -->
        <nav class="sidebar-menu">
            <?php if ($role === 'owner'): ?>

    <!-- DASHBOARD -->
    <a
        href="/KELOMPOK-5/pages/dashboard.php"
        class="sidebar-link <?= $current_page === 'dashboard.php' ? 'active' : '' ?>"
        data-ga-event="sidebar_navigation_click"
        data-ga-role="owner"
        data-ga-feature="dashboard"
        data-ga-action="navigate"
    >
        <span>Dashboard</span>
    </a>

    <!-- KASIR -->
    <a
        href="/KELOMPOK-5/pages/transaksi.php"
        class="sidebar-link <?= $current_page === 'transaksi.php' ? 'active' : '' ?>"
        data-ga-event="sidebar_navigation_click"
        data-ga-role="owner"
        data-ga-feature="transaksi"
        data-ga-action="navigate"
    >
        <span>Kasir</span>
    </a>

    <!-- RIWAYAT -->
    <a
        href="/KELOMPOK-5/pages/riwayat.php"
        class="sidebar-link <?= $current_page === 'riwayat.php' ? 'active' : '' ?>"
        data-ga-event="sidebar_navigation_click"
        data-ga-role="owner"
        data-ga-feature="riwayat"
        data-ga-action="navigate"
    >
        <span>Riwayat</span>
    </a>

    <!-- DATA BARBER -->
    <a
        href="/KELOMPOK-5/pages/barber.php"
        class="sidebar-link <?= $current_page === 'barber.php' ? 'active' : '' ?>"
        data-ga-event="sidebar_navigation_click"
        data-ga-role="owner"
        data-ga-feature="data_barber"
        data-ga-action="navigate"
    >
        <span>Data Barber</span>
    </a>

    <!-- LAYANAN-->
    <a
        href="/KELOMPOK-5/pages/layanan.php"
        class="sidebar-link <?= $current_page === 'layanan.php' ? 'active' : '' ?>"
        data-ga-event="sidebar_navigation_click"
        data-ga-role="owner"
        data-ga-feature="layanan"
        data-ga-action="navigate"
    >
        <span>Layanan</span>
    </a>

    <!-- PEMASUKAN -->
    <a
        href="/KELOMPOK-5/pages/pemasukan.php"
        class="sidebar-link <?= $current_page === 'pemasukan.php' ? 'active' : '' ?>"
        data-ga-event="sidebar_navigation_click"
        data-ga-role="owner"
        data-ga-feature="pemasukan"
        data-ga-action="navigate"
    >
        <span>Pemasukkan</span>
    </a>

    <!-- PENGELUARAN / HPP -->
    <a
        href="/KELOMPOK-5/pages/pengeluaran.php"
        class="sidebar-link <?= $current_page === 'pengeluaran.php' ? 'active' : '' ?>"
        data-ga-event="sidebar_navigation_click"
        data-ga-role="owner"
        data-ga-feature="pengeluaran"
        data-ga-action="navigate"
    >
        <span>Pengeluaran</span>
    </a>

    <!-- LAPORAN -->
    <a
        href="/KELOMPOK-5/pages/laporan.php"
        class="sidebar-link <?= $current_page === 'laporan.php' ? 'active' : '' ?>"
        data-ga-event="sidebar_navigation_click"
        data-ga-role="owner"
        data-ga-feature="laporan"
        data-ga-action="navigate"
    >
        <span>Laporan</span>
    </a>

    <!-- PELANGGAN -->
    <a
        href="/KELOMPOK-5/pages/pelanggan.php"
        class="sidebar-link <?= $current_page === 'pelanggan.php' ? 'active' : '' ?>"
        data-ga-event="sidebar_navigation_click"
        data-ga-role="owner"
        data-ga-feature="pelanggan"
        data-ga-action="navigate"
    >
        <span>Pelanggan</span>
    </a>

    <!-- KONTEN WEB -->
    <a
        href="/KELOMPOK-5/pages/publik/konten_web/konten_web.php"
        class="sidebar-link <?= $current_page === 'konten_web.php' ? 'active' : '' ?>"
        data-ga-event="sidebar_navigation_click"
        data-ga-role="owner"
        data-ga-feature="konten_web"
        data-ga-action="navigate"
    >
        <span>Konten Web</span>
    </a>

<?php elseif ($role === 'barber'): ?>

    <!-- KASIR -->
    <a
        href="/KELOMPOK-5/pages/transaksi.php"
        class="sidebar-link <?= $current_page === 'transaksi.php' ? 'active' : '' ?>"
        data-ga-event="sidebar_navigation_click"
        data-ga-role="barber"
        data-ga-feature="transaksi"
        data-ga-action="navigate"
    >
        <span>Kasir</span>
    </a>

    <!-- RIWAYAT SAYA -->
    <a
        href="/KELOMPOK-5/pages/riwayat.php"
        class="sidebar-link <?= $current_page === 'riwayat.php' ? 'active' : '' ?>"
        data-ga-event="sidebar_navigation_click"
        data-ga-role="barber"
        data-ga-feature="riwayat"
        data-ga-action="navigate"
    >
        <span>Riwayat</span>
    </a>

    <!-- STATUS SAYA -->
    <a
        href="/KELOMPOK-5/pages/status_saya.php"
        class="sidebar-link <?= $current_page === 'status_saya.php' ? 'active' : '' ?>"
        data-ga-event="sidebar_navigation_click"
        data-ga-role="barber"
        data-ga-feature="status_saya"
        data-ga-action="navigate"
    >
        <span>Status Saya</span>
    </a>

<?php endif; ?>

</nav>

    <!-- TOMBOL KELUAR -->
    <div class="sidebar-bottom">
        <a
            href="/KELOMPOK-5/pages/logout.php"
            class="sidebar-logout"
            data-ga-event="logout_click"
            data-ga-role="<?= htmlspecialchars($role, ENT_QUOTES, 'UTF-8') ?>"
            data-ga-feature="auth"
            data-ga-action="logout"
        >
            Keluar
        </a>
    </div>

</aside>

<!-- AREA KONTEN UTAMA -->
<div class="app-main">
    <main class="app-content">
<?php if (in_array($role, ['owner', 'barber'], true)): ?>
<script>
    if (typeof window.katajiTrack === 'function') {
        window.katajiTrack('feature_view', {
            user_role: <?= json_encode($role) ?>,
            feature_name: <?= json_encode($ga_feature_name) ?>,
            action_type: 'view'
        });
    }
</script>
<?php endif; ?>