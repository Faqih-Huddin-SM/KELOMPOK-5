/**
 * Kataji Barber - Data Barber (Frontend)
 * Halaman manajemen barber untuk role owner
 */

document.addEventListener('DOMContentLoaded', function () {

    // ======================================================
    // KONSTANTA & REFERENSI DOM
    // ======================================================

    const API_BARBER        = '/KELOMPOK-5/api/barber/index.php';
    const API_AKUN          = '/KELOMPOK-5/api/barber/akun.php';
    const API_RESET_PW      = '/KELOMPOK-5/api/barber/reset_password.php';
    const API_FOTO          = '/KELOMPOK-5/api/barber/foto.php';
    const AVATAR_BG         = '#B9BCFF';
    const AVATAR_COLOR      = '#17186B';
    const MAX_FOTO_BYTES    = 10 * 1024 * 1024; // 10 MB
    const ERROR_TIMEOUT_MS  = 3000; // Pesan error hilang otomatis setelah 3 detik

    // State
    let filterAktif         = 'semua';
    let daftarBarber        = [];
    let notifTimer          = null;
    const fieldErrorTimers  = new WeakMap();
    const bannerErrorTimers = new WeakMap();
    let kataKunci           = '';   // kata kunci pencarian
    let halamanAktif        = 1;    // pagination
    let perHalaman          = 10;

    // DOM refs — tabel
    const tableBody         = document.getElementById('barberTableBody');
    const tableWrapper      = document.getElementById('barberTableWrapper');
    const loadingState      = document.getElementById('barberLoadingState');
    const emptyState        = document.getElementById('barberEmptyState');
    const notifikasi        = document.getElementById('barberNotifikasi');

    // DOM refs — filter
    const filterTabs        = document.querySelectorAll('.barber-tab');

    // DOM refs — pencarian & pagination
    const inputCari         = document.getElementById('barberSearch');
    const emptyText         = document.getElementById('barberEmptyText');
    const emptySub          = document.getElementById('barberEmptySub');
    const btnCariHapus      = document.getElementById('barberSearchClear');
    const footerTabel       = document.getElementById('barberTableFooter');
    const infoTabel         = document.getElementById('barberInfo');
    const btnPrev           = document.getElementById('barberPrev');
    const btnNext           = document.getElementById('barberNext');
    const pageNumbers       = document.getElementById('barberPageNumbers');
    const selectPerHalaman  = document.getElementById('barberPerPage');

    // DOM refs — modal Tambah
    const modalTambah       = document.getElementById('modalTambahBarber');
    const formTambah        = document.getElementById('formTambahBarber');
    const bannerErrTambah   = document.getElementById('barberBannerErrorTambah');
    const previewFotoTambah = document.getElementById('previewFotoTambah');
    const inisialTambah     = document.getElementById('inisialTambah');
    const imgPreviewTambah  = document.getElementById('imgPreviewTambah');
    const inputFotoTambah   = document.getElementById('inputFotoTambah');
    const tambahNama        = document.getElementById('tambahNama');
    const tambahUsername    = document.getElementById('tambahUsername');
    const tambahPassword    = document.getElementById('tambahPassword');
    const tambahSpesialisasi = document.getElementById('tambahSpesialisasi');
    const errTambahNama     = document.getElementById('errorTambahNama');
    const errTambahUsername = document.getElementById('errorTambahUsername');
    const errTambahPassword = document.getElementById('errorTambahPassword');
    const errTambahSpes     = document.getElementById('errorTambahSpesialisasi');
    const btnSimpanTambah   = document.getElementById('simpanTambahBarber');

    // DOM refs — modal Ubah
    const modalUbah         = document.getElementById('modalUbahProfil');
    const formUbah          = document.getElementById('formUbahProfil');
    const bannerErrUbah     = document.getElementById('barberBannerErrorUbah');
    const ubahIdUser        = document.getElementById('ubahIdUser');
    const previewFotoUbah   = document.getElementById('previewFotoUbah');
    const inisialUbah       = document.getElementById('inisialUbah');
    const imgPreviewUbah    = document.getElementById('imgPreviewUbah');
    const inputFotoUbah     = document.getElementById('inputFotoUbah');
    const ubahNama          = document.getElementById('ubahNama');
    const ubahUsername      = document.getElementById('ubahUsername');
    const ubahSpesialisasi  = document.getElementById('ubahSpesialisasi');
    const errUbahNama       = document.getElementById('errorUbahNama');
    const errUbahSpes       = document.getElementById('errorUbahSpesialisasi');
    const btnSimpanUbah     = document.getElementById('simpanUbahProfil');
    const btnHapusFoto      = document.getElementById('btnHapusFoto');

    // DOM refs — modal Reset
    const modalReset        = document.getElementById('modalResetPassword');
    const formReset         = document.getElementById('formResetPassword');
    const resetIdUser       = document.getElementById('resetIdUser');
    const resetSubtitle     = document.getElementById('resetSubtitle');
    const resetPasswordBaru = document.getElementById('resetPasswordBaru');
    const errResetPassword  = document.getElementById('errorResetPassword');
    const btnSimpanReset    = document.getElementById('simpanResetPassword');

    // ======================================================
    // 1. UTILITAS AVATAR
    // ======================================================

    function buatInisial(nama) {
        if (!nama || typeof nama !== 'string' || !nama.trim()) return 'B';
        return nama.trim().charAt(0).toUpperCase();
    }

    function dapatkanUrlFoto(pathFoto) {
        if (!pathFoto) return '';
        if (pathFoto.startsWith('http') || pathFoto.startsWith('/')) {
            return pathFoto;
        }
        return '/KELOMPOK-5/' + pathFoto;
    }

    function buatAvatarHTML(barber, ukuran) {
        const size = ukuran || 40;
        const urlFoto = dapatkanUrlFoto(barber.foto || barber.foto_url);
        if (urlFoto) {
            return `<img
                src="${urlFoto}"
                alt="Foto ${escHTML(barber.nama)}"
                class="barber-avatar barber-avatar--foto"
                style="width:${size}px;height:${size}px;object-fit:cover;border-radius:50%;"
                onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
            ><span
                class="barber-avatar barber-avatar--inisial"
                style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.4)}px;display:none;"
                aria-hidden="true"
            >${buatInisial(barber.nama)}</span>`;
        }
        return `<span
            class="barber-avatar barber-avatar--inisial"
            style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.4)}px;"
            aria-hidden="true"
        >${buatInisial(barber.nama)}</span>`;
    }

    function aturPreviewFoto(preview, inisialEl, imgEl, barber, nama) {
        const urlFoto = barber ? dapatkanUrlFoto(barber.foto || barber.foto_url) : '';
        if (urlFoto) {
            imgEl.src = urlFoto;
            imgEl.hidden = false;
            inisialEl.hidden = true;
        } else {
            imgEl.src = '';
            imgEl.hidden = true;
            inisialEl.textContent = buatInisial(nama || '');
            inisialEl.hidden = false;
        }
    }

    // ======================================================
    // 2. UTILITAS UMUM
    // ======================================================

    function escHTML(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    // Akun owner (jika API menyertakan field role/peran)
    function adalahOwner(barber) {
        const role = String(barber.role || barber.peran || '').toLowerCase();
        return role === 'owner' || barber.is_owner === true || Number(barber.is_owner) === 1;
    }

    function tampilkanNotifikasi(pesan, jenis) {
        if (!notifikasi) return;
        clearTimeout(notifTimer);
        const isError = jenis === 'error' || jenis === 'gagal';
        notifikasi.className = 'transaction-success';
        if (isError) {
            notifikasi.classList.add('transaction-error');
        }
        notifikasi.textContent = pesan;
        notifikasi.classList.add('show');
        notifTimer = setTimeout(function () {
            notifikasi.classList.remove('show');
        }, isError ? ERROR_TIMEOUT_MS : 3500);
    }

    function setFieldError(inputEl, errEl, pesan) {
        if (!inputEl || !errEl) return;
        clearTimeout(fieldErrorTimers.get(errEl));
        inputEl.classList.add('is-invalid');
        errEl.textContent = pesan;
        const timer = setTimeout(function () {
            clearFieldError(inputEl, errEl);
        }, ERROR_TIMEOUT_MS);
        fieldErrorTimers.set(errEl, timer);
    }

    function clearFieldError(inputEl, errEl) {
        if (!inputEl || !errEl) return;
        clearTimeout(fieldErrorTimers.get(errEl));
        fieldErrorTimers.delete(errEl);
        inputEl.classList.remove('is-invalid');
        errEl.textContent = '';
    }

    function showBannerError(bannerEl) {
        if (!bannerEl) return;
        clearTimeout(bannerErrorTimers.get(bannerEl));
        bannerEl.hidden = false;
        const timer = setTimeout(function () {
            hideBannerError(bannerEl);
        }, ERROR_TIMEOUT_MS);
        bannerErrorTimers.set(bannerEl, timer);
    }

    function hideBannerError(bannerEl) {
        if (!bannerEl) return;
        clearTimeout(bannerErrorTimers.get(bannerEl));
        bannerErrorTimers.delete(bannerEl);
        bannerEl.hidden = true;
    }

    function setLoading(aktif) {
        if (!loadingState || !tableWrapper || !emptyState) return;
        if (aktif) {
            loadingState.hidden = false;
            tableWrapper.hidden = true;
            emptyState.hidden = true;
            if (footerTabel) footerTabel.hidden = true;
        } else {
            loadingState.hidden = true;
        }
    }

    function setEmpty(aktif) {
        if (!emptyState || !tableWrapper) return;
        if (aktif) {
            emptyState.hidden = false;
            tableWrapper.hidden = true;
        } else {
            emptyState.hidden = true;
            tableWrapper.hidden = false;
        }
    }

    async function requestJSON(method, url, body) {
        const opts = {
            method: method,
            headers: { 'Content-Type': 'application/json' }
        };
        if (body !== undefined) opts.body = JSON.stringify(body);
        const resp = await fetch(url, opts);
        const json = await resp.json().catch(function () { return {}; });
        if (!resp.ok) {
            throw new Error(json.message || 'Terjadi kesalahan pada server.');
        }
        return json;
    }

    async function requestFormData(method, url, formData) {
        // PUT/PATCH via FormData — beberapa server butuh _method
        const opts = { method: method, body: formData };
        const resp = await fetch(url, opts);
        const json = await resp.json().catch(function () { return {}; });
        if (!resp.ok) {
            throw new Error(json.message || 'Terjadi kesalahan pada server.');
        }
        return json;
    }

    // ======================================================
    // 3. MUAT DATA BARBER
    // ======================================================

    async function muatBarber() {
        setLoading(true);
        try {
            const result = await fetch(API_AKUN);
            const json = await result.json().catch(function () { return {}; });
            if (!result.ok) {
                throw new Error(json.message || 'Gagal memuat data barber.');
            }
            daftarBarber = Array.isArray(json.data) ? json.data : [];
            renderTabel();
        } catch (err) {
            setLoading(false);
            setEmpty(false);
            tableWrapper.hidden = false;
            tableBody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--error);padding:24px;">
                Gagal memuat data. Periksa koneksi dan coba lagi.</td></tr>`;
            tampilkanNotifikasi(err.message || 'Gagal memuat data barber.', 'error');
        }
    }

    // Cocokkan kata kunci dengan nama, username, atau spesialisasi
    function cocokPencarian(b) {
        if (!kataKunci) return true;
        const q = kataKunci.toLowerCase();
        return [b.nama, b.username, b.spesialisasi].some(function (v) {
            return String(v || '').toLowerCase().indexOf(q) !== -1;
        });
    }

    // Isi angka pada tab: Semua (12) / Aktif (10) / Tidak aktif (2)
    function perbaruiJumlahTab() {
        const jumlah = {
            semua:    daftarBarber.length,
            aktif:    daftarBarber.filter(function (b) { return Number(b.aktif) === 1; }).length,
            nonaktif: daftarBarber.filter(function (b) { return Number(b.aktif) === 0; }).length
        };
        document.querySelectorAll('[data-count-for]').forEach(function (el) {
            el.textContent = '(' + (jumlah[el.dataset.countFor] || 0) + ')';
        });
    }

    function renderTabel() {
        setLoading(false);
        perbaruiJumlahTab();
        const filtered = daftarBarber.filter(function (b) {
            if (filterAktif === 'aktif')    return Number(b.aktif) === 1;
            if (filterAktif === 'nonaktif') return Number(b.aktif) === 0;
            return true;
        }).filter(cocokPencarian).sort(function (a, b) {
            const aOwner = adalahOwner(a) ? 0 : 1;
            const bOwner = adalahOwner(b) ? 0 : 1;
            if (aOwner !== bOwner) return aOwner - bOwner;
            return (a.nama || '').localeCompare(b.nama || '');
        });

        if (filtered.length === 0) {
            if (emptyText) {
                let judul = 'Belum ada barber';
                let sub = 'Barber yang ditambahkan akan tampil di sini.';
                if (kataKunci) {
                    judul = 'Barber tidak ditemukan';
                    sub = 'Coba kata kunci lain atau hapus pencarian.';
                } else if (filterAktif === 'nonaktif') {
                    judul = 'Belum ada barber nonaktif';
                    sub = 'Barber yang dinonaktifkan akan tampil di sini.';
                } else if (filterAktif === 'aktif') {
                    judul = 'Belum ada barber aktif';
                    sub = 'Barber yang diaktifkan akan tampil di sini.';
                }
                emptyText.textContent = judul;
                if (emptySub) emptySub.textContent = sub;
            }
            setEmpty(true);
            renderPagination(0, 0);
            return;
        }
        setEmpty(false);

        const totalHalaman = Math.max(1, Math.ceil(filtered.length / perHalaman));
        if (halamanAktif > totalHalaman) halamanAktif = totalHalaman;
        const mulai  = (halamanAktif - 1) * perHalaman;
        const tampil = filtered.slice(mulai, mulai + perHalaman);

        tableBody.replaceChildren();
        tampil.forEach(function (barber, i) {
            tableBody.appendChild(buatBaris(barber, mulai + i + 1));
        });
        renderPagination(tampil.length, totalHalaman);
    }

    function renderPagination(jumlahTampil, totalHalaman) {
        if (!footerTabel) return;
        if (!jumlahTampil) {
            footerTabel.hidden = true;
            return;
        }
        footerTabel.hidden = false;
        infoTabel.textContent = 'Menampilkan ' + jumlahTampil + ' Data Barber';
        btnPrev.disabled = halamanAktif <= 1;
        btnNext.disabled = halamanAktif >= totalHalaman;

        // Tampilkan maksimal 5 nomor halaman di sekitar halaman aktif
        let akhir = Math.min(totalHalaman, Math.max(1, halamanAktif - 2) + 4);
        let awal  = Math.max(1, akhir - 4);
        pageNumbers.replaceChildren();
        for (let p = awal; p <= akhir; p++) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'barber-page-btn' + (p === halamanAktif ? ' is-active' : '');
            btn.textContent = p;
            btn.setAttribute('aria-label', 'Halaman ' + p);
            if (p === halamanAktif) btn.setAttribute('aria-current', 'page');
            btn.addEventListener('click', function () {
                halamanAktif = p;
                renderTabel();
            });
            pageNumbers.appendChild(btn);
        }
    }

    // ======================================================
    // 4. BUAT BARIS TABEL
    // ======================================================

    function buatBaris(barber, nomor) {
        const aktif = Number(barber.aktif) === 1;
        const tr = document.createElement('tr');
        tr.dataset.id = barber.id_user;

        // Kolom No
        const tdNo = document.createElement('td');
        tdNo.className = 'barber-col-no';
        tdNo.textContent = nomor || '';

        // Kolom Foto (avatar 40px; tanpa foto tampil inisial)
        const tdFoto = document.createElement('td');
        tdFoto.className = 'barber-col-foto';
        tdFoto.innerHTML = `<div class="barber-avatar-cell">${buatAvatarHTML(barber, 40)}</div>`;

        // Kolom Nama
        const tdNama = document.createElement('td');
        tdNama.className = 'barber-col-nama';
        const isOwner = adalahOwner(barber);
        const badgeOwner = isOwner ? ' <span class="barber-owner-badge">Owner</span>' : '';
        tdNama.innerHTML = `<div class="barber-nama-cell"><strong class="barber-nama-teks${isOwner ? ' barber-nama-teks--owner' : ''}" title="${escHTML(barber.nama)}">${escHTML(barber.nama)}</strong>${badgeOwner}</div>`;

        // Kolom Username
        const tdUsername = document.createElement('td');
        tdUsername.textContent = barber.username || '-';

        // Kolom Spesialisasi
        const tdSpes = document.createElement('td');
        tdSpes.className = 'barber-col-spes';
        const teksSpes = barber.spesialisasi || '-';
        tdSpes.innerHTML = `<div class="barber-spes-cell"><span class="barber-spes-teks" title="${barber.spesialisasi ? escHTML(barber.spesialisasi) : ''}">${escHTML(teksSpes)}</span></div>`;

        // Kolom Status
        const tdStatus = document.createElement('td');
        tdStatus.className = 'barber-col-status';
        tdStatus.innerHTML = aktif
            ? '<span class="barber-status-badge barber-status-badge--aktif">Aktif</span>'
            : '<span class="barber-status-badge barber-status-badge--nonaktif"> Nonaktif </span>';

        // Kolom Aksi
        const tdAksi = document.createElement('td');
        tdAksi.className = 'barber-aksi';
        const grupAksi = document.createElement('div');
        grupAksi.className = 'barber-aksi-group';

        const btnEdit = document.createElement('button');
        btnEdit.type = 'button';
        btnEdit.className = 'barber-btn-aksi barber-btn-aksi--edit';
        btnEdit.textContent = 'Ubah Profil';
        btnEdit.addEventListener('click', function () { bukaModalUbah(barber); });

        // Tombol Reset Password dipindah ke dalam modal Ubah Profil (sesuai desain)

        // Tombol Nonaktifkan / Aktifkan (menggantikan toggle switch)
        const btnStatus = document.createElement('button');
        btnStatus.type = 'button';
        btnStatus.className = 'barber-btn-aksi ' + (aktif ? 'barber-btn-aksi--nonaktif' : 'barber-btn-aksi--aktif');
        btnStatus.textContent = aktif ? 'Nonaktifkan' : 'Aktifkan';
        btnStatus.setAttribute('aria-label', (aktif ? 'Nonaktifkan ' : 'Aktifkan ') + (barber.nama || 'barber'));
        btnStatus.addEventListener('click', function () {
            if (aktif && adalahOwner(barber)) {
                tampilkanNotifikasi('Akun owner tidak dapat dinonaktifkan', 'error');
                return;
            }
            konfirmasiToggle(barber, !aktif);
        });

        grupAksi.appendChild(btnEdit);
        grupAksi.appendChild(btnStatus);
        tdAksi.appendChild(grupAksi);

        tr.appendChild(tdNo);
        tr.appendChild(tdFoto);
        tr.appendChild(tdNama);
        tr.appendChild(tdUsername);
        tr.appendChild(tdSpes);
        tr.appendChild(tdStatus);
        tr.appendChild(tdAksi);
        return tr;
    }

    // ======================================================
    // 5. FILTER TABS
    // ======================================================

    filterTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            filterTabs.forEach(function (t) {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            filterAktif = tab.dataset.filter;
            halamanAktif = 1;
            renderTabel();
        });
    });

    // Pencarian
    if (inputCari) {
        inputCari.addEventListener('input', function () {
            kataKunci = inputCari.value.trim();
            halamanAktif = 1;
            if (btnCariHapus) btnCariHapus.hidden = !inputCari.value;
            renderTabel();
        });
    }

    // Tombol X untuk menghapus kata kunci pencarian
    if (btnCariHapus && inputCari) {
        btnCariHapus.addEventListener('click', function () {
            inputCari.value = '';
            kataKunci = '';
            halamanAktif = 1;
            btnCariHapus.hidden = true;
            renderTabel();
            inputCari.focus();
        });
    }

    // Pagination
    if (btnPrev) {
        btnPrev.addEventListener('click', function () {
            if (halamanAktif > 1) { halamanAktif--; renderTabel(); }
        });
    }
    if (btnNext) {
        btnNext.addEventListener('click', function () {
            halamanAktif++;   // dibatasi otomatis di renderTabel()
            renderTabel();
        });
    }
    if (selectPerHalaman) {
        selectPerHalaman.addEventListener('change', function () {
            perHalaman = parseInt(selectPerHalaman.value, 10) || 10;
            halamanAktif = 1;
            renderTabel();
        });
    }

    // ======================================================
    // 6. MODAL — HELPERS
    // ======================================================

    function bukaModal(modal) {
        if (!modal) return;
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('barber-modal-open');
    }

    function tutupModal(modal) {
        if (!modal) return;
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('barber-modal-open');
    }

    // Tutup saat klik overlay
    [modalTambah, modalUbah, modalReset].forEach(function (modal) {
        if (!modal) return;
        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                tutupModal(modal);
                resetSemua();
            }
        });
    });

    // Tutup saat Escape
    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        [modalTambah, modalUbah, modalReset].forEach(function (modal) {
            if (modal && modal.classList.contains('is-open')) {
                tutupModal(modal);
                resetSemua();
            }
        });
    });

    function resetSemua() {
        // Reset form tambah
        if (formTambah) {
            formTambah.reset();
            clearFieldError(tambahNama, errTambahNama);
            clearFieldError(tambahUsername, errTambahUsername);
            clearFieldError(tambahPassword, errTambahPassword);
            clearFieldError(tambahSpesialisasi, errTambahSpes);
            imgPreviewTambah.hidden = true;
            imgPreviewTambah.src = '';
            inisialTambah.textContent = 'B';
            inisialTambah.hidden = false;
            isiNamaFile('namaFileTambah', '');
            hideBannerError(bannerErrTambah);
        }
        // Reset form ubah
        if (formUbah) {
            formUbah.reset();
            clearFieldError(ubahNama, errUbahNama);
            clearFieldError(ubahSpesialisasi, errUbahSpes);
            imgPreviewUbah.hidden = true;
            imgPreviewUbah.src = '';
            inisialUbah.textContent = 'B';
            inisialUbah.hidden = false;
            isiNamaFile('namaFileUbah', '');
            perbaruiTombolHapusFoto(false);
            hideBannerError(bannerErrUbah);
        }
        // Reset form reset pw
        if (formReset) {
            formReset.reset();
            clearFieldError(resetPasswordBaru, errResetPassword);
        }
    }

    // ======================================================
    // 7. MODAL TAMBAH BARBER
    // ======================================================

    function bukaModalTambah() {
        resetSemua();
        bukaModal(modalTambah);
        if (tambahNama) tambahNama.focus();
    }

    function tutupModalTambah() {
        tutupModal(modalTambah);
        resetSemua();
    }

    if (document.getElementById('btnTambahBarber')) {
        document.getElementById('btnTambahBarber').addEventListener('click', bukaModalTambah);
    }
    if (document.getElementById('tutupModalTambah')) {
        document.getElementById('tutupModalTambah').addEventListener('click', tutupModalTambah);
    }
    if (document.getElementById('batalTambahBarber')) {
        document.getElementById('batalTambahBarber').addEventListener('click', tutupModalTambah);
    }

    function isFotoFormatValid(file) {
        if (!file) return true;
        if (file.type === 'image/jpeg' || file.type === 'image/png') return true;
        if (!file.type) {
            return /\.(jpe?g|png)$/i.test(file.name || '');
        }
        return false;
    }

    // Preview foto Tambah
    if (inputFotoTambah) {
        inputFotoTambah.addEventListener('change', function () {
            const file = inputFotoTambah.files[0];
            if (!file) return;
            isiNamaFile('namaFileTambah', file.name);
            if (!isFotoFormatValid(file) || file.size > MAX_FOTO_BYTES) {
                return;
            }
            const reader = new FileReader();
            reader.onload = function (e) {
                imgPreviewTambah.src = e.target.result;
                imgPreviewTambah.hidden = false;
                inisialTambah.hidden = true;
            };
            reader.readAsDataURL(file);
        });
    }

    // Update inisial preview saat nama diketik
    if (tambahNama) {
        tambahNama.addEventListener('input', function () {
            if (imgPreviewTambah && !imgPreviewTambah.hidden) return;
            inisialTambah.textContent = buatInisial(tambahNama.value);
        });
    }

    // Submit Tambah
    if (formTambah) {
        formTambah.addEventListener('submit', async function (e) {
            e.preventDefault();

            // Hapus error lama
            clearFieldError(tambahNama, errTambahNama);
            clearFieldError(tambahUsername, errTambahUsername);
            clearFieldError(tambahPassword, errTambahPassword);
            clearFieldError(tambahSpesialisasi, errTambahSpes);
            hideBannerError(bannerErrTambah);

            const nama = tambahNama.value.trim();
            const username = tambahUsername.value.trim();
            const password = tambahPassword.value;
            const spesialisasi = tambahSpesialisasi.value.trim();
            const foto = inputFotoTambah.files[0] || null;

            let valid = true;

            if (!nama) {
                setFieldError(tambahNama, errTambahNama, 'Nama barber wajib diisi');
                valid = false;
            } else if (nama.length > 100) {
                setFieldError(tambahNama, errTambahNama, 'Nama maksimal 100 karakter.');
                valid = false;
            }

            if (!username) {
                setFieldError(tambahUsername, errTambahUsername, 'Username wajib diisi.');
                valid = false;
            } else if (daftarBarber.some(function (b) {
                return String(b.username || '').trim().toLowerCase() === username.toLowerCase();
            })) {
                setFieldError(tambahUsername, errTambahUsername, 'Username sudah dipakai');
                valid = false;
            }

            if (!password) {
                setFieldError(tambahPassword, errTambahPassword, 'Password wajib diisi.');
                valid = false;
            } else if (password.length < 6) {
                setFieldError(tambahPassword, errTambahPassword, 'Password minimal 6 karakter.');
                valid = false;
            }

            if (spesialisasi && spesialisasi.length > 100) {
                setFieldError(tambahSpesialisasi, errTambahSpes, 'Spesialisasi maksimal 100 karakter.');
                valid = false;
            }

            if (foto && !isFotoFormatValid(foto)) {
                tampilkanNotifikasi('Format foto harus JPG atau PNG', 'error');
                valid = false;
            } else if (foto && foto.size > MAX_FOTO_BYTES) {
                tampilkanNotifikasi('Ukuran foto maksimal 10 MB', 'error');
                valid = false;
            }

            if (!valid) {
                showBannerError(bannerErrTambah);
                return;
            }

            btnSimpanTambah.disabled = true;
            btnSimpanTambah.textContent = 'Menyimpan...';

            try {
                const bodyAkun = {
                    nama: nama,
                    username: username,
                    password: password,
                    spesialisasi: spesialisasi || ''
                };

                const result = await requestJSON('POST', API_AKUN, bodyAkun);

                // Unggah foto jika ada file dipilih
                if (foto && result.data && result.data.id_user) {
                    const fdFoto = new FormData();
                    fdFoto.append('id_user', String(result.data.id_user));
                    fdFoto.append('foto', foto);
                    await requestFormData('POST', API_FOTO, fdFoto);
                }

                tutupModalTambah();
                tampilkanNotifikasi(result.message || 'Barber berhasil ditambahkan.', 'berhasil');
                await muatBarber();
            } catch (err) {
                if (/username/i.test(err.message || '')) {
                    setFieldError(tambahUsername, errTambahUsername, 'Username sudah dipakai');
                    showBannerError(bannerErrTambah);
                } else {
                    showBannerError(bannerErrTambah);
                    tampilkanNotifikasi(err.message, 'error');
                }
            } finally {
                btnSimpanTambah.disabled = false;
                btnSimpanTambah.textContent = 'Simpan';
            }
        });
    }

    // ======================================================
    // 8. MODAL UBAH PROFIL
    // ======================================================

    let fotoUbahDihapus = false;

    let barberUbahSaatIni = null;   // barber yang sedang dibuka di modal Ubah Profil

    function perbaruiTombolHapusFoto(adaFoto) {
        if (!btnHapusFoto) return;
        const tampil = Boolean(adaFoto);
        btnHapusFoto.hidden = !tampil;
        btnHapusFoto.disabled = !tampil;
        btnHapusFoto.style.display = tampil ? '' : 'none';
    }

    function bukaModalUbah(barber) {
        barberUbahSaatIni = barber;
        resetSemua();
        fotoUbahDihapus = false;
        ubahIdUser.value = barber.id_user;
        ubahNama.value = barber.nama || '';
        ubahUsername.value = barber.username || '';
        ubahSpesialisasi.value = barber.spesialisasi || '';

        // Preview foto
        aturPreviewFoto(previewFotoUbah, inisialUbah, imgPreviewUbah, barber, barber.nama);
        isiNamaFileUbah(barber.foto || barber.foto_url);
        perbaruiTombolHapusFoto(Boolean(dapatkanUrlFoto(barber.foto || barber.foto_url)));

        bukaModal(modalUbah);
        if (ubahNama) ubahNama.focus();
    }

    // Nama file foto di samping tombol Unggah/Ganti/Hapus Foto
    function isiNamaFile(elementId, teks) {
        const el = document.getElementById(elementId);
        if (!el) return;
        const nama = teks ? String(teks).split('?')[0].split('/').pop() : '';
        el.textContent = nama;
        el.title = nama;
    }

    function isiNamaFileUbah(teks) {
        isiNamaFile('namaFileUbah', teks);
    }

    function tutupModalUbah() {
        tutupModal(modalUbah);
        resetSemua();
        fotoUbahDihapus = false;
    }

    if (document.getElementById('tutupModalUbah')) {
        document.getElementById('tutupModalUbah').addEventListener('click', tutupModalUbah);
    }
    if (document.getElementById('batalUbahProfil')) {
        document.getElementById('batalUbahProfil').addEventListener('click', tutupModalUbah);
    }

    // Preview foto Ubah
    if (inputFotoUbah) {
        inputFotoUbah.addEventListener('change', function () {
            const file = inputFotoUbah.files[0];
            if (!file) return;
            isiNamaFileUbah(file.name);
            if (!isFotoFormatValid(file) || file.size > MAX_FOTO_BYTES) {
                return;
            }
            const reader = new FileReader();
            reader.onload = function (e) {
                imgPreviewUbah.src = e.target.result;
                imgPreviewUbah.hidden = false;
                inisialUbah.hidden = true;
                fotoUbahDihapus = false;
            };
            reader.readAsDataURL(file);
        });
    }

    // Tombol Reset Password di dalam modal Ubah Profil
    const btnResetDariUbah = document.getElementById('btnResetPasswordUbah');
    if (btnResetDariUbah) {
        btnResetDariUbah.addEventListener('click', function () {
            const barber = barberUbahSaatIni;
            if (!barber) return;
            tutupModalUbah();
            bukaModalReset(barber);
        });
    }

    // Update inisial preview ubah
    if (ubahNama) {
        ubahNama.addEventListener('input', function () {
            if (imgPreviewUbah && !imgPreviewUbah.hidden) return;
            inisialUbah.textContent = buatInisial(ubahNama.value);
        });
    }

    // Hapus Foto
    if (btnHapusFoto) {
        btnHapusFoto.addEventListener('click', async function () {
            if (btnHapusFoto.hidden || btnHapusFoto.disabled) return;
            const idUser = ubahIdUser.value;
            if (!idUser) return;

            const konfirmasi = await katajiKonfirmasi({
                judul: 'Hapus Foto?',
                pesan: 'Foto barber akan dihapus dan diganti dengan inisial nama.',
                teksKonfirmasi: 'Ya, Hapus',
                tipe: 'danger'
            });
            if (!konfirmasi) return;

            btnHapusFoto.disabled = true;
            try {
                await requestJSON('DELETE', API_FOTO, { id_user: parseInt(idUser, 10) });
                // Update preview
                imgPreviewUbah.src = '';
                imgPreviewUbah.hidden = true;
                inisialUbah.textContent = buatInisial(ubahNama.value);
                inisialUbah.hidden = false;
                fotoUbahDihapus = true;
                isiNamaFileUbah('');
                inputFotoUbah.value = '';
                if (barberUbahSaatIni) {
                    barberUbahSaatIni.foto = null;
                    barberUbahSaatIni.foto_url = null;
                }
                // Update data lokal
                const idx = daftarBarber.findIndex(function (b) { return String(b.id_user) === String(idUser); });
                if (idx !== -1) {
                    daftarBarber[idx].foto = null;
                    daftarBarber[idx].foto_url = null;
                }
                perbaruiTombolHapusFoto(false);
                tampilkanNotifikasi('Foto berhasil dihapus.', 'berhasil');
            } catch (err) {
                tampilkanNotifikasi(err.message, 'error');
            } finally {
                const masihAdaFoto = Boolean(
                    barberUbahSaatIni && dapatkanUrlFoto(barberUbahSaatIni.foto || barberUbahSaatIni.foto_url)
                );
                perbaruiTombolHapusFoto(masihAdaFoto);
            }
        });
    }

    // Submit Ubah
    if (formUbah) {
        formUbah.addEventListener('submit', async function (e) {
            e.preventDefault();

            clearFieldError(ubahNama, errUbahNama);
            clearFieldError(ubahSpesialisasi, errUbahSpes);
            hideBannerError(bannerErrUbah);

            const idUser = ubahIdUser.value;
            const nama = ubahNama.value.trim();
            const spesialisasi = ubahSpesialisasi.value.trim();
            const foto = inputFotoUbah.files[0] || null;

            let valid = true;

            if (!nama) {
                setFieldError(ubahNama, errUbahNama, 'Nama barber wajib diisi');
                valid = false;
            } else if (nama.length > 100) {
                setFieldError(ubahNama, errUbahNama, 'Nama maksimal 100 karakter.');
                valid = false;
            }

            if (spesialisasi && spesialisasi.length > 100) {
                setFieldError(ubahSpesialisasi, errUbahSpes, 'Spesialisasi maksimal 100 karakter.');
                valid = false;
            }

            if (foto && !isFotoFormatValid(foto)) {
                tampilkanNotifikasi('Format foto harus JPG atau PNG', 'error');
                valid = false;
            } else if (foto && foto.size > MAX_FOTO_BYTES) {
                tampilkanNotifikasi('Ukuran foto maksimal 10 MB', 'error');
                valid = false;
            }

            if (!valid) {
                showBannerError(bannerErrUbah);
                return;
            }

            btnSimpanUbah.disabled = true;
            btnSimpanUbah.textContent = 'Menyimpan...';

            try {
                // Sesuai API Contract 10.3: PUT /api/barber/akun.php dengan JSON
                const bodyUbah = {
                    id_user: parseInt(idUser, 10),
                    nama: nama,
                    spesialisasi: spesialisasi || ''
                };
                const result = await requestJSON('PUT', API_AKUN, bodyUbah);

                // Jika pengguna mengunggah foto baru: POST /api/barber/foto.php
                if (foto) {
                    const fdFoto = new FormData();
                    fdFoto.append('id_user', String(idUser));
                    fdFoto.append('foto', foto);
                    await requestFormData('POST', API_FOTO, fdFoto);
                }

                tutupModalUbah();
                tampilkanNotifikasi(result.message || 'Profil berhasil diperbarui.', 'berhasil');
                await muatBarber();
            } catch (err) {
                showBannerError(bannerErrUbah);
                tampilkanNotifikasi(err.message, 'error');
            } finally {
                btnSimpanUbah.disabled = false;
                btnSimpanUbah.textContent = 'Simpan';
            }
        });
    }

    // ======================================================
    // 9. MODAL RESET PASSWORD
    // ======================================================

    function bukaModalReset(barber) {
        resetSemua();
        resetIdUser.value = barber.id_user;
        const strong = resetSubtitle.querySelector('strong');
        if (strong) strong.textContent = `${barber.nama} (${barber.username})`;
        bukaModal(modalReset);
        if (resetPasswordBaru) resetPasswordBaru.focus();
    }

    function tutupModalReset() {
        tutupModal(modalReset);
        resetSemua();
    }

    if (document.getElementById('tutupModalReset')) {
        document.getElementById('tutupModalReset').addEventListener('click', tutupModalReset);
    }
    if (document.getElementById('batalResetPassword')) {
        document.getElementById('batalResetPassword').addEventListener('click', tutupModalReset);
    }

    // Submit Reset Password
    if (formReset) {
        formReset.addEventListener('submit', async function (e) {
            e.preventDefault();

            clearFieldError(resetPasswordBaru, errResetPassword);

            const idUser = resetIdUser.value;
            const pw = resetPasswordBaru.value;

            if (!pw || pw.length < 6) {
                setFieldError(resetPasswordBaru, errResetPassword, 'Password minimal 6 karakter.');
                return;
            }

            btnSimpanReset.disabled = true;
            btnSimpanReset.textContent = 'Menyimpan...';

            try {
                // Sesuai API Contract 10.5: PUT /api/barber/reset_password.php dengan JSON
                const result = await requestJSON('PUT', API_RESET_PW, {
                    id_user: parseInt(idUser, 10),
                    password_baru: pw
                });
                tutupModalReset();
                tampilkanNotifikasi(result.message || 'Password berhasil direset.', 'berhasil');
            } catch (err) {
                setFieldError(resetPasswordBaru, errResetPassword, err.message);
                tampilkanNotifikasi(err.message, 'error');
            } finally {
                btnSimpanReset.disabled = false;
                btnSimpanReset.textContent = 'Simpan';
            }
        });
    }

    // ======================================================
    // 10. KONFIRMASI TOGGLE AKTIF / NONAKTIF
    // ======================================================

    async function konfirmasiToggle(barber, aktifBaru) {
        const namaBarber = barber.nama || 'barber ini';
        const namaJudul = namaBarber.length > 40
            ? namaBarber.substring(0, 40) + '...'
            : namaBarber;
        const judul = aktifBaru
            ? `Aktifkan akun ${namaJudul}?`
            : `Nonaktifkan akun ${namaJudul}?`;
        const namaPesan = namaBarber.length > 50
            ? namaBarber.substring(0, 50) + '...'
            : namaBarber;
        const pesan = aktifBaru
            ? `${namaPesan} akan bisa login kembali dan namanya muncul di pilihan nama barber.`
            : `${namaPesan} tidak akan bisa login dan namanya hilang dari pilihan Nama Barber. Riwayat transaksi tetap tersimpan.`;
        const teksKonfirmasi = aktifBaru ? 'Ya, aktif' : 'Ya, Nonaktifkan';

        const setuju = await katajiKonfirmasi({
            judul: judul,
            pesan: pesan,
            teksBatal: 'Batal',
            teksKonfirmasi: teksKonfirmasi,
            tipe: aktifBaru ? 'primary' : 'danger',
            ikon: !aktifBaru
        });

        if (!setuju) return;

        try {
            const result = await requestJSON('PATCH', API_AKUN, {
                id_user: parseInt(barber.id_user),
                aktif: aktifBaru ? 1 : 0
            });
            // Update data lokal
            const idx = daftarBarber.findIndex(function (b) { return String(b.id_user) === String(barber.id_user); });
            if (idx !== -1) daftarBarber[idx].aktif = aktifBaru ? 1 : 0;
            renderTabel();
            tampilkanNotifikasi(result.message || `Status barber berhasil diperbarui.`, 'berhasil');
        } catch (err) {
            tampilkanNotifikasi(err.message, 'error');
        }
    }

    // ======================================================
    // 11. DIALOG KONFIRMASI (reuse pola kataji)
    // ======================================================

    function katajiKonfirmasi({
        judul = 'Konfirmasi',
        pesan = 'Apakah Anda yakin?',
        teksBatal = 'Batal',
        teksKonfirmasi = 'Ya, Lanjutkan',
        tipe = 'danger',
        ikon = false
    }) {
        return new Promise(function (resolve) {
            let overlay = document.getElementById('katajiModalKonfirmasi');
            if (!overlay) {
                overlay = document.createElement('div');
                overlay.id = 'katajiModalKonfirmasi';
                overlay.className = 'kataji-confirm-overlay barber-confirm';
                overlay.setAttribute('role', 'dialog');
                overlay.setAttribute('aria-modal', 'true');
                overlay.innerHTML = `
                    <div class="kataji-confirm-box">
                        <div class="kataji-confirm-icon" id="katajiConfirmIcon" aria-hidden="true" hidden>!</div>
                        <h3 class="kataji-confirm-title" id="katajiConfirmTitle"></h3>
                        <p class="kataji-confirm-desc" id="katajiConfirmDesc"></p>
                        <div class="kataji-confirm-actions">
                            <button type="button" class="btn-confirm-cancel" id="btnConfirmBatal">Batal</button>
                            <button type="button" class="btn-confirm-danger" id="btnConfirmAksi">Ya</button>
                        </div>
                    </div>
                `;
                document.body.appendChild(overlay);
            }

            const titleEl = overlay.querySelector('#katajiConfirmTitle');
            const descEl  = overlay.querySelector('#katajiConfirmDesc');
            const btnBatal = overlay.querySelector('#btnConfirmBatal');
            const btnAksi  = overlay.querySelector('#btnConfirmAksi');

            const ikonEl = overlay.querySelector('#katajiConfirmIcon');
            if (ikonEl) ikonEl.hidden = !ikon;
            overlay.querySelector('.kataji-confirm-box').classList.toggle('has-icon', !!ikon);

            titleEl.textContent = judul;
            descEl.textContent  = pesan;
            btnBatal.textContent = teksBatal;
            btnAksi.textContent  = teksKonfirmasi;
            btnAksi.className = tipe === 'primary' ? 'btn-confirm-primary' : 'btn-confirm-danger';

            function tutup(hasil) {
                overlay.style.display = 'none';
                document.body.classList.remove('kataji-confirm-open');
                btnBatal.onclick = null;
                btnAksi.onclick  = null;
                overlay.onclick  = null;
                document.removeEventListener('keydown', onKey);
                resolve(hasil);
            }

            function onKey(e) { if (e.key === 'Escape') tutup(false); }

            btnBatal.onclick = function () { tutup(false); };
            btnAksi.onclick  = function () { tutup(true); };
            overlay.onclick  = function (e) { if (e.target === overlay) tutup(false); };
            document.addEventListener('keydown', onKey);

            document.body.classList.add('kataji-confirm-open');
            overlay.style.display = 'flex';
            btnAksi.focus();
        });
    }

    // Ekspor global agar bisa dipakai modul lain
    window.katajiKonfirmasi = window.katajiKonfirmasi || katajiKonfirmasi;

    // ======================================================
    // 12. INIT
    // ======================================================

    muatBarber();
});