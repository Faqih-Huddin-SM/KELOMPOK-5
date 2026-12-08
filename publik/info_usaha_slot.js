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

    function buatUrlEmbedPeta(tautanPeta, alamat) {
        const url = typeof tautanPeta === 'string' ? tautanPeta.trim() : '';
        if (url) {
            if (/google\.[a-z.]+\/maps\/embed/i.test(url)) {
                return url;
            }
            const mCoord = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
            if (mCoord) {
                return 'https://maps.google.com/maps?q=' + mCoord[1] + ',' + mCoord[2] + '&z=16&output=embed';
            }
            const mQ = url.match(/[?&](?:q|query)=([^&]+)/);
            if (mQ && mQ[1]) {
                return 'https://maps.google.com/maps?q=' + mQ[1] + '&z=16&output=embed';
            }
            const mPlace = url.match(/\/maps\/place\/([^/@?]+)/i);
            if (mPlace && mPlace[1]) {
                return 'https://maps.google.com/maps?q=' + mPlace[1] + '&z=16&output=embed';
            }
        }
        const adr = typeof alamat === 'string' ? alamat.trim() : '';
        if (adr) {
            return 'https://maps.google.com/maps?q=' + encodeURIComponent(adr) + '&z=16&output=embed';
        }
        return '';
    }

    /* ---- RENDER SLOT INFO USAHA (#slotInfoUsaha) ---- */
    function renderSlot(data) {
        const slot = document.getElementById('slotInfoUsaha');
        if (!slot) return;

        // ── Section #tentang (sudah ada di publik.php, hidden by default) ──
        const sekTentang = document.getElementById('tentang');
        const teksTentang = data && typeof data.tentang === 'string' ? data.tentang.trim() : '';
        const teksTagline = data && typeof data.tagline === 'string' ? data.tagline.trim() : '';

        if (!teksTentang) {
            if (sekTentang) sekTentang.hidden = true;
        } else if (sekTentang) {
            const pIsi = sekTentang.querySelector('.isi');
            if (pIsi) {
                pIsi.style.whiteSpace = 'pre-line';
                pIsi.textContent = teksTentang;
            }
            const kutip = sekTentang.querySelector('.kutip');
            if (kutip) {
                const kutipB = kutip.querySelector('b');
                if (teksTagline && kutipB) {
                    kutipB.textContent = teksTagline;
                    kutip.hidden = false;
                } else {
                    kutip.hidden = true;
                }
            }
            sekTentang.hidden = false;
        }

        // ── Sinkronkan tagline & ikon sosmed di footer ──
        const footTag = document.querySelector('.fsos .tag');
        if (footTag) {
            if (teksTagline) {
                footTag.textContent = teksTagline;
                footTag.hidden = false;
            } else {
                footTag.hidden = true;
            }
        }
        const footSos = {
            'WhatsApp':  data && data.whatsapp_link ? data.whatsapp_link : '',
            'Instagram': data && data.instagram && data.instagram.url ? data.instagram.url : '',
            'TikTok':    data && data.tiktok && data.tiktok.url ? data.tiktok.url : '',
            'Facebook':  data && data.facebook && data.facebook.url ? data.facebook.url : '',
        };
        Object.keys(footSos).forEach(function (label) {
            const a = document.querySelector('.ikons a[aria-label="' + label + '"]');
            if (!a) return;
            if (footSos[label]) {
                a.setAttribute('href', footSos[label]);
                a.setAttribute('target', '_blank');
                a.setAttribute('rel', 'noopener noreferrer');
                a.style.display = '';
            } else {
                a.style.display = 'none';
            }
        });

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
            const waAda = document.getElementById('kwpWaFloat');
            if (waAda) waAda.remove();
            return;
        }

        const trim = function (v) { return typeof v === 'string' ? v.trim() : ''; };
        const punya = {
            alamat: trim(data.alamat),
            jam:    data.jam_buka && trim(data.jam_buka.nama_hari_awal) && trim(data.jam_buka.nama_hari_akhir),
            wa:     trim(data.nomor_whatsapp) && trim(data.whatsapp_link),
            ig:     data.instagram && trim(data.instagram.username) && trim(data.instagram.url),
            tt:     data.tiktok    && trim(data.tiktok.username)    && trim(data.tiktok.url),
            fb:     data.facebook  && trim(data.facebook.username)  && trim(data.facebook.url),
            peta:   trim(data.tautan_peta),
        };

        if (!document.getElementById('kwpSlotStyle')) {
            const s = document.createElement('style');
            s.id = 'kwpSlotStyle';
            s.textContent =
                '#tentang[hidden]{display:none!important;}' +
                '#lokasi .peta{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:220px;padding:0;overflow:hidden;border-radius:22px;background:linear-gradient(145deg,#3B3DA8 0%,#1E2060 100%);border:1px solid rgba(185,188,255,0.16);text-decoration:none;color:#B9BCFF;margin:1.4rem 0;transition:transform .18s ease,border-color .18s ease;}' +
                '#lokasi .peta--fallback{padding:24px;}' +
                '#lokasi .peta iframe{width:100%;height:100%;min-height:220px;border:0;display:block;}' +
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
                '@media(min-width:900px){#lokasi .lg{display:grid;grid-template-columns:1.05fr 1fr;gap:1.5rem;align-items:stretch;margin-top:1.4rem;}#lokasi .lg.tanpa-peta{grid-template-columns:1fr;}#lokasi .peta{margin:0;height:100%;}}';
            document.head.appendChild(s);
        }

        // ── Peta (tampilkan iframe Google Maps real; kosong = tidak tampil) ──
        const embedPeta = punya.peta ? buatUrlEmbedPeta(data.tautan_peta, data.alamat) : '';
        const htmlPeta = punya.peta
            ? (embedPeta
                ? `<div class="peta">
                     <iframe
                       src="${esc(embedPeta)}"
                       title="Peta Lokasi Kataji Barbershop"
                       loading="lazy"
                       referrerpolicy="no-referrer-when-downgrade"
                       allowfullscreen></iframe>
                   </div>`
                : `<a class="peta peta--fallback" href="${esc(data.tautan_peta)}" target="_blank" rel="noopener noreferrer">
                     <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="opacity:.82;">
                       <rect x="3" y="3" width="18" height="18" rx="3"/>
                       <circle cx="8.5" cy="8.5" r="1.5"/>
                       <polyline points="21 15 16 10 5 21"/>
                     </svg>
                     <span style="font-size:.85rem;color:rgba(185,188,255,.9);">Peta Google Maps</span>
                   </a>`)
            : '';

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
            pills.push(`<a class="pil" href="${esc(data.whatsapp_link)}" target="_blank" rel="noopener noreferrer" data-ga-event="public_cta_click" data-ga-section="lokasi" data-ga-action="whatsapp_click">
                <span class="kwp-pil-badge" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 17 17" fill="none"><path d="M0.855469 15.664L2.18547 11.674C1.31286 10.1565 1.02131 8.37358 1.36508 6.65712C1.70886 4.94067 2.66453 3.40757 4.05426 2.34313C5.44399 1.27868 7.17312 0.755399 8.91986 0.870656C10.6666 0.985913 12.312 1.73186 13.5498 2.96968C14.7876 4.2075 15.5336 5.85288 15.6488 7.59962C15.7641 9.34636 15.2408 11.0755 14.1764 12.4652C13.1119 13.855 11.5788 14.8106 9.86236 15.1544C8.14591 15.4982 6.36301 15.2066 4.84547 14.334L0.855469 15.664Z" stroke="currentColor" stroke-width="1.71" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.03527 6.73399C5.03527 9.96399 8.45527 12.814 10.7353 12.054V10.344L9.02527 9.77399L8.26527 10.534C7.12527 10.059 6.36527 9.20399 5.98527 8.06399L6.74527 7.30399L6.17527 5.59399L4.65527 5.97399" stroke="currentColor" stroke-width="1.71" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </span>
                <span class="kwp-pil-text">${esc(data.nomor_whatsapp)}</span>
              </a>`);
        }
        if (punya.ig) {
            pills.push(`<a class="pil" href="${esc(data.instagram.url)}" target="_blank" rel="noopener noreferrer" data-ga-event="public_cta_click" data-ga-section="lokasi" data-ga-action="instagram_click">
                <span class="kwp-pil-badge" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </span>
                <span class="kwp-pil-text">@${esc(bersih(data.instagram.username))}</span>
              </a>`);
        }
        if (punya.tt) {
            pills.push(`<a class="pil" href="${esc(data.tiktok.url)}" target="_blank" rel="noopener noreferrer" data-ga-event="public_cta_click" data-ga-section="lokasi" data-ga-action="tiktok_click">
                <span class="kwp-pil-badge" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
                </span>
                <span class="kwp-pil-text">@${esc(bersih(data.tiktok.username))}</span>
              </a>`);
        }
        if (punya.fb) {
            pills.push(`<a class="pil" href="${esc(data.facebook.url)}" target="_blank" rel="noopener noreferrer" data-ga-event="public_cta_click" data-ga-section="lokasi" data-ga-action="facebook_click">
                <span class="kwp-pil-badge" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M15.1055 7.97998C15.1055 11.915 11.9155 15.105 7.98047 15.105C4.04544 15.105 0.855469 11.915 0.855469 7.97998C0.855469 4.04495 4.04544 0.85498 7.98047 0.85498C11.9155 0.85498 15.1055 4.04495 15.1055 7.97998Z" stroke="currentColor" stroke-width="1.71" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.6743 9.43235H9.53811V14.5699H7.42626V9.43235H6.66056V7.67865H7.42626V7.48105C7.42626 6.63301 7.66914 5.99081 8.15491 5.55445C8.64068 5.10985 9.35286 4.88755 10.2915 4.88755C10.4479 4.88755 10.5632 4.89166 10.6373 4.8999V6.69065C10.2338 6.66595 9.94978 6.72358 9.78511 6.86355C9.62044 7.00351 9.53811 7.25463 9.53811 7.6169V7.67865H10.6743V9.43235Z" fill="currentColor"/></svg>
                </span>
                <span class="kwp-pil-text">@${esc(bersih(data.facebook.username))}</span>
              </a>`);
        }

        // ── Tombol Buka di Maps ──
        const htmlMaps = punya.peta
            ? `<a class="maps" href="${esc(data.tautan_peta)}" target="_blank" rel="noopener noreferrer" data-ga-event="public_cta_click" data-ga-section="lokasi" data-ga-action="maps_click">
                 <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                 <span>Buka di Maps</span>
               </a>`
            : '';

        // Jika semua kolom Kunjungi Kami kosong, jangan tampilkan blok #lokasi maupun menu Lokasi
        if (!htmlPeta && !htmlAlamat && !htmlJam && pills.length === 0 && !htmlMaps) {
            slot.innerHTML = '';
            document.querySelectorAll('a[href="#lokasi"]').forEach(function (el) {
                el.style.display = 'none';
            });
            return;
        }

        // ── Bagian KUNJUNGI KAMI ──
        const htmlKunjungi = `
<section class="blok biru tex" id="lokasi">
  <div class="wrap">
    <small class="kicker">KUNJUNGI KAMI</small>
    <h2>Lokasi &amp; Kontak</h2>
    <div class="lg${punya.peta ? '' : ' tanpa-peta'}">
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
            waBtn.dataset.gaEvent = 'public_cta_click';
            waBtn.dataset.gaSection = 'lokasi';
            waBtn.dataset.gaAction = 'whatsapp_float_click';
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
    const REFRESH_MS = 5 * 60 * 1000;
    let terakhirJson = null;
    let ulang429 = null;

    function tampilkanBanner429(pesan) {
        const banner = document.getElementById('banner');
        const bannerTeks = document.getElementById('bannerTeks');
        if (banner && bannerTeks) {
            bannerTeks.textContent = pesan || 'Terlalu banyak permintaan. Silakan coba lagi sebentar lagi';
            banner.hidden = false;
        }
    }

    async function muat() {
        try {
            const resp = await fetch(API, { cache: 'no-store' });
            const json = await resp.json().catch(function () { return {}; });
            if (resp.status === 429) {
                tampilkanBanner429(json.message);
                if (!ulang429) {
                    ulang429 = setTimeout(function () { ulang429 = null; muat(); }, 65000);
                }
                if (terakhirJson === null) renderSlot(null);
                return;
            }
            if (!resp.ok || !json.success) {
                if (terakhirJson === null) renderSlot(null);
                return;
            }
            const data = json.data || null;
            const s = JSON.stringify(data);
            if (s !== terakhirJson) {
                terakhirJson = s;
                renderSlot(data);
            }
        } catch (e) {
            if (terakhirJson === null) renderSlot(null);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', muat);
    } else {
        muat();
    }
    setInterval(muat, REFRESH_MS);
})();
