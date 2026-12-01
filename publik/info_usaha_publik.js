/**
 * Kataji Barber - Halaman Publik: Tentang Kami & Kunjungi Kami
 * Card [6.6.5] FE: Tampilan info usaha dan menu Tentang di halaman publik
 * Mengambil data dari GET /KELOMPOK-5/api/info_usaha/publik.php
 * v2: Tambahkan pengisian Navbar & Footer dinamis
 */

(function () {
    'use strict';

    const API_PUBLIK = '/KELOMPOK-5/api/info_usaha/publik.php';

    function formatJamTitik(jam) {
        if (!jam) return '';
        return String(jam).trim().slice(0, 5).replace(':', '.');
    }

    function aturMenuTentangHeader(tampil) {
        // Mendukung beberapa kemungkinan selector menu "Tentang" di header kerangka 6.4.2
        const selectors = [
            '[data-nav="tentang"]',
            '[data-menu="tentang"]',
            'a[href="#tentang"]',
            'a[href="#tentang-kami"]',
            '#menuTentang'
        ];
        selectors.forEach(function (sel) {
            document.querySelectorAll(sel).forEach(function (el) {
                el.hidden = !tampil;
            });
        });
    }

    function aturMenuLokasiHeader(tampil) {
        const selectors = [
            '[data-nav="lokasi"]',
            '[data-menu="lokasi"]',
            'a[href="#lokasi"]',
            'a[href="#kunjungi"]',
            '#menuLokasi'
        ];
        selectors.forEach(function (sel) {
            document.querySelectorAll(sel).forEach(function (el) {
                el.hidden = !tampil;
            });
        });
    }

    function setLinkTampil(linkEl, textEl, dataObj, formatText) {
        if (!linkEl || !textEl) return;
        if (!dataObj || !dataObj.username || !dataObj.url) {
            linkEl.hidden = true;
            return;
        }
        linkEl.href = dataObj.url;
        textEl.textContent = formatText ? formatText(dataObj.username) : ('@' + dataObj.username);
        linkEl.hidden = false;
    }

    function renderInfoUsaha(data) {
        const secTentang  = document.getElementById('tentang');
        const txtTagline  = document.getElementById('kwpTaglineTeks');
        const txtTentang  = document.getElementById('kwpTentangTeks');
        const secKunjungi = document.getElementById('kunjungi');
        const waFloat     = document.getElementById('kwpWaFloat');

        // Jika info usaha belum pernah diisi (data === null), sembunyikan seluruh blok tanpa celah
        if (!data || typeof data !== 'object') {
            if (secTentang) secTentang.hidden = true;
            if (txtTagline) txtTagline.hidden = true;
            if (secKunjungi) secKunjungi.hidden = true;
            if (waFloat) waFloat.hidden = true;
            aturMenuTentangHeader(false);
            aturMenuLokasiHeader(false);
            return;
        }

        // 1. Bagian Tentang Kami & Menu Tentang di header
        const teksTentang = typeof data.tentang === 'string' ? data.tentang.trim() : '';
        const teksTagline = typeof data.tagline === 'string' ? data.tagline.trim() : '';
        if (txtTagline) {
            if (teksTagline) {
                txtTagline.textContent = teksTagline;
                txtTagline.hidden = false;
            } else {
                txtTagline.textContent = '';
                txtTagline.hidden = true;
            }
        }
        if (teksTentang) {
            if (txtTentang) txtTentang.textContent = teksTentang;
            if (secTentang) secTentang.hidden = false;
            aturMenuTentangHeader(true);
        } else {
            if (secTentang) secTentang.hidden = true;
            aturMenuTentangHeader(false);
        }

        // 2. Bagian Kunjungi Kami (Lokasi & Kontak)
        aturMenuLokasiHeader(true);
        if (secKunjungi) {
            secKunjungi.hidden = false;
        }

        // Map Card & Tombol Buka di Maps
        const mapCard = document.getElementById('kwpMapCard');
        const btnMaps = document.getElementById('kwpBtnMaps');
        if (data.tautan_peta) {
            if (mapCard) {
                mapCard.href = data.tautan_peta;
                mapCard.hidden = false;
            }
            if (btnMaps) {
                btnMaps.href = data.tautan_peta;
                btnMaps.hidden = false;
            }
        } else {
            if (mapCard) mapCard.hidden = true;
            if (btnMaps) btnMaps.hidden = true;
        }

        // Alamat
        const itemAlamat = document.getElementById('kwpItemAlamat');
        const txtAlamat  = document.getElementById('kwpAlamat');
        if (data.alamat && txtAlamat) {
            txtAlamat.textContent = data.alamat;
            if (itemAlamat) itemAlamat.hidden = false;
        } else if (itemAlamat) {
            itemAlamat.hidden = true;
        }

        // Jam Buka (satu rentang: Senin sampai Minggu, 10.00 sampai 21.00)
        const itemJam = document.getElementById('kwpItemJam');
        const txtJam  = document.getElementById('kwpJamBuka');
        if (data.jam_buka && data.jam_buka.nama_hari_awal && data.jam_buka.nama_hari_akhir && txtJam) {
            const jb = data.jam_buka;
            txtJam.textContent =
                jb.nama_hari_awal + ' sampai ' + jb.nama_hari_akhir + ', ' +
                formatJamTitik(jb.jam_buka) + ' sampai ' + formatJamTitik(jb.jam_tutup);
            if (itemJam) itemJam.hidden = false;
        } else if (itemJam) {
            itemJam.hidden = true;
        }

        // WhatsApp (ikon + nomor di sampingnya, link pakai whatsapp_link dari BE)
        const linkWa = document.getElementById('kwpLinkWa');
        const txtWa  = document.getElementById('kwpTextWa');
        if (data.nomor_whatsapp && data.whatsapp_link) {
            if (linkWa && txtWa) {
                linkWa.href = data.whatsapp_link;
                txtWa.textContent = data.nomor_whatsapp;
                linkWa.hidden = false;
            }
            if (waFloat) {
                waFloat.href = data.whatsapp_link;
                waFloat.hidden = false;
            }
        } else {
            if (linkWa) linkWa.hidden = true;
            if (waFloat) waFloat.hidden = true;
        }

        // Media Sosial (opsional: bila null dari BE, disembunyikan)
        setLinkTampil(
            document.getElementById('kwpLinkIg'),
            document.getElementById('kwpTextIg'),
            data.instagram
        );
        setLinkTampil(
            document.getElementById('kwpLinkTt'),
            document.getElementById('kwpTextTt'),
            data.tiktok
        );
        setLinkTampil(
            document.getElementById('kwpLinkFb'),
            document.getElementById('kwpTextFb'),
            data.facebook
        );
    }

    async function muatInfoUsahaPublik() {
        try {
            const resp = await fetch(API_PUBLIK);
            const json = await resp.json().catch(function () { return {}; });
            if (!resp.ok || !json.success) {
                renderInfoUsaha(null);
                renderNavbar(null);
                renderFooter(null);
                return;
            }
            renderInfoUsaha(json.data || null);
            renderNavbar(json.data || null);
            renderFooter(json.data || null);
        } catch (err) {
            renderInfoUsaha(null);
            renderNavbar(null);
            renderFooter(null);
        }
    }

    // isi elemen navbar dari data API
    function renderNavbar(data) {
        // Tombol WA di navbar
        const navWa = document.getElementById('kpNavWa');
        if (navWa) {
            if (data && data.whatsapp_link) {
                navWa.href = data.whatsapp_link;
                navWa.hidden = false;
            } else {
                navWa.hidden = true;
            }
        }
        // Tagline di hero
        const heroTagline = document.getElementById('kpHeroTagline');
        if (heroTagline && data && data.tagline) {
            heroTagline.textContent = data.tagline;
        }
    }

    // isi elemen footer dari data API
    function renderFooter(data) {
        // Tagline di footer
        const footerTagline = document.getElementById('kpFooterTagline');
        if (footerTagline && data && data.tagline) {
            footerTagline.textContent = data.tagline;
        }

        // Deskripsi di footer (pakai tentang jika ada)
        const footerDesc = document.getElementById('kpFooterDesc');
        if (footerDesc && data && data.tentang) {
            const potong = data.tentang.length > 120
                ? data.tentang.slice(0, 120).trimEnd() + '…'
                : data.tentang;
            footerDesc.textContent = potong;
        }

        if (!data) return;

        // WA footer
        setFooterLink(
            'kpFooterWaItem', 'kpFooterWa', 'kpFooterWaTeks',
            data.whatsapp_link,
            data.nomor_whatsapp || 'WhatsApp'
        );
        // Instagram footer
        setFooterLink(
            'kpFooterIgItem', 'kpFooterIg', 'kpFooterIgTeks',
            data.instagram && data.instagram.url,
            data.instagram ? ('@' + data.instagram.username) : null
        );
        // TikTok footer
        setFooterLink(
            'kpFooterTtItem', 'kpFooterTt', 'kpFooterTtTeks',
            data.tiktok && data.tiktok.url,
            data.tiktok ? ('@' + data.tiktok.username) : null
        );
        // Facebook footer
        setFooterLink(
            'kpFooterFbItem', 'kpFooterFb', 'kpFooterFbTeks',
            data.facebook && data.facebook.url,
            data.facebook ? ('@' + data.facebook.username) : null
        );
    }

    function setFooterLink(itemId, linkId, teksId, url, label) {
        const item = document.getElementById(itemId);
        const link = document.getElementById(linkId);
        const teks = document.getElementById(teksId);
        if (!item || !link || !teks) return;
        if (url && label) {
            link.href = url;
            teks.textContent = label;
            item.hidden = false;
        } else {
            item.hidden = true;
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', muatInfoUsahaPublik);
    } else {
        muatInfoUsahaPublik();
    }
})();
