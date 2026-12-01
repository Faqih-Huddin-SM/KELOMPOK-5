/**
 * Kataji Barber — Info Usaha Slot
 * Card [6.6.5] FE2: Mengisi #slotInfoUsaha & #slotHeader di publik.php (kerangka FE1)
 * dengan data dari GET /KELOMPOK-5/api/info_usaha/publik.php
 *
 * Pakai class CSS bawaan FE1: .blok .biru .tex .wrap .kicker .peta .info .pil .maps
 * Tidak ada dependency eksternal — cukup include satu <script> di publik.php.
 */
(function () {
    'use strict';

    const API = '/KELOMPOK-5/api/info_usaha/publik.php';

    /* ---- UTIL ---- */
    function jam(str) {
        // "10:00:00" → "10.00"
        if (!str) return '';
        return String(str).slice(0, 5).replace(':', '.');
    }

    function bersih(username) {
        if (!username) return '';
        return username.replace(/^@/, '');
    }

    /* ---- RENDER SLOT INFO USAHA (#slotInfoUsaha) ---- */
    function renderSlot(data) {
        const slot = document.getElementById('slotInfoUsaha');
        if (!slot) return;

        // ── Section #tentang (sudah ada di publik.php, hidden by default) ──
        const sekTentang = document.getElementById('tentang');
        if (!data || !data.tentang || !data.tentang.trim()) {
            // Sembunyikan jika tidak ada data atau teks tentang kosong
            if (sekTentang) sekTentang.hidden = true;
        } else {
            // Isi & tampilkan section tentang yang sudah ada
            if (sekTentang) {
                const pIsi = sekTentang.querySelector('.isi');
                if (pIsi) {
                    pIsi.style.whiteSpace = 'pre-line';
                    pIsi.textContent = data.tentang;
                }
                // Tagline (opsional) — sisipkan sebelum .isi jika belum ada
                let pTagline = sekTentang.querySelector('.tagline-teks');
                if (data.tagline && data.tagline.trim()) {
                    if (!pTagline) {
                        pTagline = document.createElement('p');
                        pTagline.className = 'tagline-teks';
                        pTagline.style.cssText = 'font-style:italic;color:var(--ln,#aab);';
                        if (pIsi) sekTentang.querySelector('.wrap').insertBefore(pTagline, pIsi);
                    }
                    pTagline.textContent = data.tagline;
                } else if (pTagline) {
                    pTagline.remove();
                }
                sekTentang.hidden = false;
            }
        }

        // ── Menu Tentang & Lokasi di navbar ──
        const adaTentang = !!(data && data.tentang && data.tentang.trim());
        document.querySelectorAll('a[href="#tentang"]').forEach(function (el) {
            el.style.display = adaTentang ? '' : 'none';
        });
        document.querySelectorAll('a[href="#lokasi"]').forEach(function (el) {
            el.style.display = data ? '' : 'none';
        });

        // Kalau data null (belum pernah diisi owner), kosongkan slot & sembunyikan menu
        if (!data) {
            slot.innerHTML = '';
            return;
        }

        const punya = {
            alamat:    data.alamat,
            jam:       data.jam_buka && data.jam_buka.nama_hari_awal,
            wa:        data.nomor_whatsapp && data.whatsapp_link,
            ig:        data.instagram && data.instagram.username,
            tt:        data.tiktok    && data.tiktok.username,
            fb:        data.facebook  && data.facebook.username,
            peta:      data.tautan_peta,
        };

        // ── Peta ──
        const htmlPeta = punya.peta
            ? `<a class="peta" href="${esc(data.tautan_peta)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">
                 <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="opacity:.7;margin-bottom:6px;">
                   <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                 </svg>
                 <span>Buka Peta Google Maps</span>
               </a>`
            : '<div class="peta" style="color:var(--ln);opacity:.5;">Peta belum tersedia</div>';

        // ── Alamat & Jam ──
        const htmlAlamat = punya.alamat
            ? `<p class="info"><b>Alamat</b>${esc(data.alamat)}</p>`
            : '';

        let htmlJam = '';
        if (punya.jam) {
            const jb = data.jam_buka;
            htmlJam = `<p class="info"><b>Jam Buka</b>${esc(jb.nama_hari_awal)} sampai ${esc(jb.nama_hari_akhir)}, ${jam(jb.jam_buka)} sampai ${jam(jb.jam_tutup)}</p>`;
        }

        // ── Kontak Pills ──
        const pills = [];
        if (punya.wa) {
            pills.push(`<a class="pil" href="${esc(data.whatsapp_link)}" target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:middle;margin-right:8px;" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.08c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.06-2.52c.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.85 2.08.93 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.84 2.07.99.3.15.5.23.58.35.08.13.08.73-.16 1.41z"/></svg>
                ${esc(data.nomor_whatsapp)}
              </a>`);
        }
        if (punya.ig) {
            pills.push(`<a class="pil" href="${esc(data.instagram.url)}" target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:8px;" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                @${esc(bersih(data.instagram.username))}
              </a>`);
        }
        if (punya.tt) {
            pills.push(`<a class="pil" href="${esc(data.tiktok.url)}" target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:8px;" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
                @${esc(bersih(data.tiktok.username))}
              </a>`);
        }
        if (punya.fb) {
            pills.push(`<a class="pil" href="${esc(data.facebook.url)}" target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:8px;" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                @${esc(bersih(data.facebook.username))}
              </a>`);
        }

        // ── Tombol Buka di Maps ──
        const htmlMaps = punya.peta
            ? `<a class="maps" href="${esc(data.tautan_peta)}" target="_blank" rel="noopener noreferrer">
                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="vertical-align:middle;margin-right:6px;" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                 Buka di Maps
               </a>`
            : '';

        // ── Bagian KUNJUNGI KAMI ──
        const htmlKunjungi = `
<section class="blok biru tex" id="lokasi">
  <div class="wrap">
    <small class="kicker">KUNJUNGI KAMI</small>
    <h2>Lokasi &amp; Kontak</h2>
    ${htmlPeta}
    ${htmlAlamat}
    ${htmlJam}
    ${pills.join('\n    ')}
    ${htmlMaps}
  </div>
</section>`;

        slot.innerHTML = htmlKunjungi;

        // ── Tombol WA melayang (layar HP) ──
        if (punya.wa && !document.getElementById('kwpWaFloat')) {
            if (!document.getElementById('kwpWaFloatStyle')) {
                const waStyle = document.createElement('style');
                waStyle.id = 'kwpWaFloatStyle';
                waStyle.textContent =
                    '#kwpWaFloat{position:fixed;right:18px;bottom:20px;z-index:999;width:54px;height:54px;border-radius:50%;background:#25D366;color:#fff;display:none;align-items:center;justify-content:center;text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.35);transition:transform .18s ease;}' +
                    '@media (max-width:767px){#kwpWaFloat{display:inline-flex;}}';
                document.head.appendChild(waStyle);
            }
            const waBtn = document.createElement('a');
            waBtn.id        = 'kwpWaFloat';
            waBtn.href      = data.whatsapp_link;
            waBtn.target    = '_blank';
            waBtn.rel       = 'noopener noreferrer';
            waBtn.setAttribute('aria-label', 'Hubungi Kataji via WhatsApp');
            waBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.08c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.06-2.52c.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.85 2.08.93 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.84 2.07.99.3.15.5.23.58.35.08.13.08.73-.16 1.41z"/></svg>';
            document.body.appendChild(waBtn);
        }
    }

    /* ---- ESCAPE HTML ---- */
    function esc(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    /* ---- FETCH & RENDER ---- */
    async function muat() {
        try {
            const resp = await fetch(API, { cache: 'no-store' });
            const json = await resp.json().catch(function () { return {}; });
            renderSlot((resp.ok && json.success) ? (json.data || null) : null);
        } catch (e) {
            renderSlot(null);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', muat);
    } else {
        muat();
    }
})();
