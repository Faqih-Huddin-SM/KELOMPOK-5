<?php

require_once __DIR__ . '/../includes/auth_check.php';

require_login();

?>

<?php include __DIR__ . '/../includes/header.php'; ?>

<div class="kasir-page">

    <!-- HEADER -->
    <div class="kasir-heading">
        <h1>Kasir</h1>
        <p>Pricelist - Klik untuk tambah (hanya layanan aktif)</p>
    </div>

    <div class="kasir-layout">

        <!-- KOLOM KIRI: DAFTAR LAYANAN -->
        <div class="kasir-service-column">

            <section class="kasir-services">
                <div class="kasir-loading-state" role="status" aria-live="polite">
                    <span class="kasir-spinner" aria-hidden="true"></span>
                    <span>Memuat layanan...</span>
                </div>
            </section>
        </div>

        <!-- DETAIL TRANSAKSI -->
        <aside class="kasir-order-card">

            <h2>Layanan</h2>

            <!-- NAMA PELANGGAN -->
            <div class="kasir-field">
                <label for="namaPelanggan">Nama Pelanggan</label>
                <input
                    type="text"
                    id="namaPelanggan"
                    placeholder="Ketik disini..."
                    autocomplete="off"
                    aria-describedby="errorNamaKasir"
                >
                <small
                    id="errorNamaKasir"
                    class="kasir-field-error"
                    hidden
                ></small>
            </div>

            <!-- NAMA BARBER -->
            <div class="kasir-field">
                <label for="namaBarber">Nama Barber</label>
                <select id="namaBarber">
                    <option value="">Ketik disini...</option>
                </select>
                <small
                    id="errorBarberKasir"
                    class="kasir-field-error"
                    hidden
                ></small>
            </div>

            <!-- LAYANAN DIPILIH -->
            <div class="kasir-selected-service">
                <div class="selected-service-heading">
                    <span>Service</span>
                </div>

                <!-- Error harus berada di panel kanan -->
                <small
                    id="errorLayananKasir"
                    class="kasir-field-error"
                    hidden
                ></small>

                <div
                    id="selectedServices"
                    class="selected-services-list"
                >
                    <p class="empty-service">
                        Belum ada layanan dipilih
                    </p>
                </div>
            </div>

            <!-- TOTAL -->
            <div class="kasir-total">
                <span>Total</span>
                <strong id="kasirTotal">Rp0</strong>
            </div>

            <!-- METODE PEMBAYARAN -->
            <div class="kasir-field payment-field">
                <label for="metodePembayaran">
                    Metode Pembayaran
                </label>
                <select id="metodePembayaran">
                    <option value="">Pilih....</option>
                    <option value="cash">Tunai</option>
                    <option value="qris">QRIS</option>
                    <option value="transfer">Transfer</option>
                </select>
                <small
                    id="errorMetodePembayaranKasir"
                    class="kasir-field-error"
                    hidden
                ></small>
            </div>

            <!-- BUTTON -->
            <button
                type="button"
                class="kasir-submit"
                id="btnSimpanTransaksi"
            >
                Simpan Transaksi
            </button>

        </aside>

    </div>
</div>

<?php include __DIR__ . '/../includes/footer.php'; ?>
