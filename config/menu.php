<?php

// Daftar menu resmi aplikasi. Dipakai untuk mencatat kunjungan halaman dan
// untuk menampilkan menu yang tidak pernah dikunjungi (jumlah nol).
// Kunci = nama file di pages/ tanpa ".php". Tambahkan baris baru bila ada menu baru.
return [
    'dashboard'   => ['label' => 'Dashboard',   'role' => ['owner']],
    'transaksi'   => ['label' => 'Transaksi',   'role' => ['owner', 'barber']],
    'riwayat'     => ['label' => 'Riwayat',     'role' => ['owner', 'barber']],
    'barber'      => ['label' => 'Barber',      'role' => ['owner']],
    'layanan'     => ['label' => 'Layanan',     'role' => ['owner']],
    'pemasukan'   => ['label' => 'Pemasukan',   'role' => ['owner']],
    'pengeluaran' => ['label' => 'Pengeluaran', 'role' => ['owner']],
    'laporan'     => ['label' => 'Laporan',     'role' => ['owner']],
    'pelanggan'   => ['label' => 'Pelanggan',   'role' => ['owner']],
    'status_saya' => ['label' => 'Status Saya', 'role' => ['barber']],
];
