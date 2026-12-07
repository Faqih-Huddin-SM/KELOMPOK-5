
<?php

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../includes/log_aktivitas.php';

if (
    empty($_SESSION['login_csrf_token'])
    || !is_string($_POST['csrf_token'] ?? null)
    || !hash_equals($_SESSION['login_csrf_token'], $_POST['csrf_token'])
) {
    header('Location: /KELOMPOK-5/pages/login.php?error=csrf');
    exit;
}

$usernameRaw = $_POST['username'] ?? '';
$password = $_POST['password'] ?? '';
if (!is_string($usernameRaw) || !is_string($password)) {
    header('Location: /KELOMPOK-5/pages/login.php?error=invalid');
    exit;
}
$username = trim($usernameRaw);

// Username dan password sama-sama kosong
if ($username === '' && $password === '') {
    header('Location: /KELOMPOK-5/pages/login.php?both_empty=1');
    exit;
}

// Username kosong
if ($username === '') {
    header('Location: /KELOMPOK-5/pages/login.php?username_empty=1');
    exit;
}

// Password kosong
if ($password === '') {
    header('Location: /KELOMPOK-5/pages/login.php?password_empty=1');
    exit;
}

// Cari user yang aktif
$stmt = $pdo->prepare(
    'SELECT * FROM users WHERE username = ? AND aktif = 1'
);
$stmt->execute([$username]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

// Username atau password salah
if (!$user || !password_verify($password, $user['password_hash'])) {
    catatLog('keamanan', 'login_gagal', 'Username atau password salah (form)', null, ['username' => $username, 'id_user' => null, 'role' => null]);
    header('Location: /KELOMPOK-5/pages/login.php?error=1');
    exit;
}

// Simpan informasi user ke session
session_regenerate_id(true);
unset($_SESSION['login_csrf_token']);
$_SESSION['id_user'] = $user['id_user'];
$_SESSION['nama'] = $user['nama'];
$_SESSION['role'] = $user['role'];
$_SESSION['login_time'] = time();
$_SESSION['last_activity'] = time();

catatLog('aktivitas', 'login_berhasil', 'Login via halaman', null, ['username' => $user['username'], 'id_user' => (int) $user['id_user'], 'role' => $user['role']]);

// Notifikasi setelah login
$_SESSION['login_notification'] = $user['role'] === 'owner'
    ? 'Ini halaman owner'
    : 'Ini halaman barber';

// Redirect sesuai role
if ($user['role'] === 'barber') {
    header('Location: /KELOMPOK-5/pages/transaksi.php');
    exit;
}

header('Location: /KELOMPOK-5/pages/dashboard.php');
exit;
