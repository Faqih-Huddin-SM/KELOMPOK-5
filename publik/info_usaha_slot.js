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
                        pTagline.style.cssText = 'margin-top:.6rem;font-style:italic;color:var(--ln,#B9BCFF);';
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

        if (!document.getElementById('kwpSlotStyle')) {
            const s = document.createElement('style');
            s.id = 'kwpSlotStyle';
            s.textContent =
                '#lokasi .peta{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:190px;padding:24px;border-radius:22px;background:linear-gradient(145deg,#3B3DA8 0%,#1E2060 100%);border:1px solid rgba(185,188,255,0.16);text-decoration:none;color:#B9BCFF;margin:1.4rem 0;transition:transform .18s ease,border-color .18s ease;}' +
                '#lokasi .peta:hover{transform:translateY(-2px);border-color:rgba(255,217,0,0.5);color:#fff;}' +
                '#lokasi .kwp-info-row{display:flex;align-items:flex-start;gap:14px;margin-bottom:16px;}' +
                '#lokasi .kwp-info-badge{width:40px;height:40px;border-radius:50%;background:#1E2060;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;color:#B9BCFF;}' +
                '#lokasi .kwp-info-row .info{margin-bottom:0;color:#fff;}' +
                '#lokasi .kwp-info-row .info b{font-size:.82rem;margin-bottom:2px;color:#B9BCFF;}' +
                '#lokasi .pil{display:flex;align-items:center;gap:12px;min-height:44px;margin-bottom:.6rem;padding:6px 14px 6px 8px;border-radius:999px;background:#15174A;border:1px solid #2A2D78;color:#fff;text-decoration:none;transition:border-color .15s ease,transform .15s ease;}' +
                '#lokasi .pil:hover{border-color:#B9BCFF;transform:translateX(2px);}' +
                '#lokasi .kwp-pil-badge{width:32px;height:32px;border-radius:50%;background:#1E2060;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;color:#B9BCFF;}' +
                '#lokasi .kwp-pil-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}' +
                '#lokasi .maps{display:flex;align-items:center;justify-content:center;gap:8px;min-height:52px;margin-top:1rem;padding:12px 20px;border-radius:999px;background:#FFD900;color:#0C0D2E;font-weight:700;text-decoration:none;transition:transform .15s ease,opacity .15s ease;}' +
                '#lokasi .maps:hover{opacity:.94;transform:translateY(-1px);}' +
                '@media(min-width:900px){#lokasi .lg{display:grid;grid-template-columns:1.05fr 1fr;gap:1.5rem;align-items:stretch;margin-top:1.4rem;}#lokasi .peta{margin:0;height:100%;}}';
            document.head.appendChild(s);
        }

        // ── Peta ──
        const htmlPeta = punya.peta
            ? `<a class="peta" href="${esc(data.tautan_peta)}" target="_blank" rel="noopener noreferrer">
                 <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="opacity:.82;">
                   <rect x="3" y="3" width="18" height="18" rx="3"/>
                   <circle cx="8.5" cy="8.5" r="1.5"/>
                   <polyline points="21 15 16 10 5 21"/>
                 </svg>
                 <span style="font-size:.85rem;color:rgba(185,188,255,.9);">Peta Google Maps</span>
               </a>`
            : '<div class="peta" style="color:var(--ln);opacity:.5;">Peta belum tersedia</div>';

        // ── Alamat & Jam ──
        const htmlAlamat = punya.alamat
            ? `<div class="kwp-info-row">
                 <span class="kwp-info-badge" aria-hidden="true">
                   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                 </span>
                 <p class="info"><b>Alamat</b>${esc(data.alamat)}</p>
               </div>`
            : '';

        let htmlJam = '';
        if (punya.jam) {
            const jb = data.jam_buka;
            htmlJam = `<div class="kwp-info-row">
                 <span class="kwp-info-badge" aria-hidden="true">
                   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                 </span>
                 <p class="info"><b>Jam Buka</b>${esc(jb.nama_hari_awal)} sampai ${esc(jb.nama_hari_akhir)}, ${jam(jb.jam_buka)} sampai ${jam(jb.jam_tutup)}</p>
               </div>`;
        }

        // ── Kontak Pills ──
        const pills = [];
        if (punya.wa) {
            pills.push(`<a class="pil" href="${esc(data.whatsapp_link)}" target="_blank" rel="noopener noreferrer">
                <span class="kwp-pil-badge" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                </span>
                <span class="kwp-pil-text">${esc(data.nomor_whatsapp)}</span>
              </a>`);
        }
        if (punya.ig) {
            pills.push(`<a class="pil" href="${esc(data.instagram.url)}" target="_blank" rel="noopener noreferrer">
                <span class="kwp-pil-badge" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </span>
                <span class="kwp-pil-text">@${esc(bersih(data.instagram.username))}</span>
              </a>`);
        }
        if (punya.tt) {
            pills.push(`<a class="pil" href="${esc(data.tiktok.url)}" target="_blank" rel="noopener noreferrer">
                <span class="kwp-pil-badge" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
                </span>
                <span class="kwp-pil-text">@${esc(bersih(data.tiktok.username))}</span>
              </a>`);
        }
        if (punya.fb) {
            pills.push(`<a class="pil" href="${esc(data.facebook.url)}" target="_blank" rel="noopener noreferrer">
                <span class="kwp-pil-badge" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </span>
                <span class="kwp-pil-text">@${esc(bersih(data.facebook.username))}</span>
              </a>`);
        }

        // ── Tombol Buka di Maps ──
        const htmlMaps = punya.peta
            ? `<a class="maps" href="${esc(data.tautan_peta)}" target="_blank" rel="noopener noreferrer">
                 <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                 <span>Buka di Maps</span>
               </a>`
            : '';

        // ── Bagian KUNJUNGI KAMI ──
        const htmlKunjungi = `
<section class="blok biru tex" id="lokasi">
  <div class="wrap">
    <small class="kicker">KUNJUNGI KAMI</small>
    <h2>Lokasi &amp; Kontak</h2>
    <div class="lg">
      ${htmlPeta}
      <div class="lk">
        ${htmlAlamat}
        ${htmlJam}
        ${pills.join('\n        ')}
        ${htmlMaps}
      </div>
    </div>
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
