<?php
/**
 * Partial Halaman Publik: Tentang Kami & Kunjungi Kami
 * Card [6.6.5] FE - Siap ditempelkan pada slot kerangka halaman publik [6.4.2]
 */
?>
<link rel="stylesheet" href="/KELOMPOK-5/pages/publik/info_usaha_publik.css?v=1">

<!-- ===================================================
     SECTION: TENTANG KAMI (Tersembunyi bila kosong)
=================================================== -->
<section id="tentang" class="kwp-section kwp-tentang" aria-labelledby="kwpJudulTentang" hidden>
    <div class="kwp-barber-stripe" aria-hidden="true"></div>

    <div class="kwp-container">
        <div class="kwp-tentang-inner">
            <p class="kwp-eyebrow">TENTANG KAMI</p>
            <h2 id="kwpJudulTentang" class="kwp-heading">Tentang Kataji</h2>
            <p id="kwpTentangTeks" class="kwp-tentang-text"></p>
        </div>
    </div>

    <div class="kwp-divider-bottom" aria-hidden="true">
        <svg viewBox="0 0 390 28" preserveAspectRatio="none">
            <polygon points="0,8 48,18 96,4 152,20 218,6 286,22 346,8 390,16 390,28 0,28" fill="#FFFFFF"/>
        </svg>
    </div>
</section>

<!-- ===================================================
     SECTION: KUNJUNGI KAMI (LOKASI & KONTAK)
=================================================== -->
<section id="kunjungi" class="kwp-section kwp-kunjungi" aria-labelledby="kwpJudulKunjungi" hidden>
    <div class="kwp-divider-top" aria-hidden="true">
        <svg viewBox="0 0 390 30" preserveAspectRatio="none">
            <polygon points="0,0 390,0 390,14 338,6 276,22 214,8 148,24 90,10 38,20 0,10" fill="#F3F4FA"/>
        </svg>
    </div>

    <div class="kwp-container">
        <p class="kwp-eyebrow">KUNJUNGI KAMI</p>
        <h2 id="kwpJudulKunjungi" class="kwp-heading">Lokasi &amp; Kontak</h2>

        <div class="kwp-kunjungi-grid">

            <!-- Preview Peta Google Maps -->
            <a id="kwpMapCard" class="kwp-map-card" href="#" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="3"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <polyline points="21 15 16 10 5 21"/>
                </svg>
                <span class="kwp-map-card-label">Peta Google Maps</span>
            </a>

            <!-- Detail Info, Kontak & Tombol Maps -->
            <div class="kwp-info-col">

                <div class="kwp-info-list">
                    <!-- Alamat -->
                    <div id="kwpItemAlamat" class="kwp-info-item">
                        <span class="kwp-info-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                                <circle cx="12" cy="10" r="3"/>
                            </svg>
                        </span>
                        <div class="kwp-info-content">
                            <p class="kwp-info-label">Alamat</p>
                            <p id="kwpAlamat" class="kwp-info-value"></p>
                        </div>
                    </div>

                    <!-- Jam Buka -->
                    <div id="kwpItemJam" class="kwp-info-item">
                        <span class="kwp-info-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="12" cy="12" r="10"/>
                                <polyline points="12 6 12 12 16 14"/>
                            </svg>
                        </span>
                        <div class="kwp-info-content">
                            <p class="kwp-info-label">Jam Buka</p>
                            <p id="kwpJamBuka" class="kwp-info-value"></p>
                        </div>
                    </div>
                </div>

                <!-- Kontak & Media Sosial -->
                <div class="kwp-links-list">
                    <!-- WhatsApp -->
                    <a id="kwpLinkWa" class="kwp-pill-link" href="#" target="_blank" rel="noopener noreferrer" hidden>
                        <span class="kwp-pill-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                            </svg>
                        </span>
                        <span id="kwpTextWa" class="kwp-pill-text"></span>
                    </a>

                    <!-- Instagram -->
                    <a id="kwpLinkIg" class="kwp-pill-link" href="#" target="_blank" rel="noopener noreferrer" hidden>
                        <span class="kwp-pill-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                            </svg>
                        </span>
                        <span id="kwpTextIg" class="kwp-pill-text"></span>
                    </a>

                    <!-- TikTok -->
                    <a id="kwpLinkTt" class="kwp-pill-link" href="#" target="_blank" rel="noopener noreferrer" hidden>
                        <span class="kwp-pill-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
                            </svg>
                        </span>
                        <span id="kwpTextTt" class="kwp-pill-text"></span>
                    </a>

                    <!-- Facebook -->
                    <a id="kwpLinkFb" class="kwp-pill-link" href="#" target="_blank" rel="noopener noreferrer" hidden>
                        <span class="kwp-pill-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                            </svg>
                        </span>
                        <span id="kwpTextFb" class="kwp-pill-text"></span>
                    </a>
                </div>

                <!-- Tombol Aksi Utama: Buka di Maps -->
                <a id="kwpBtnMaps" class="kwp-btn-maps" href="#" target="_blank" rel="noopener noreferrer">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                    </svg>
                    <span>Buka di Maps</span>
                </a>

            </div>
        </div>
    </div>
</section>

<!-- Tombol WhatsApp Melayang (khusus layar HP) -->
<a id="kwpWaFloat" class="kwp-wa-float" href="#" target="_blank" rel="noopener noreferrer" aria-label="Hubungi Kataji via WhatsApp" hidden>
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.08c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.06-2.52c.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.85 2.08.93 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.84 2.07.99.3.15.5.23.58.35.08.13.08.73-.16 1.41z"/>
    </svg>
</a>

<script src="/KELOMPOK-5/pages/publik/info_usaha_publik.js?v=1"></script>
