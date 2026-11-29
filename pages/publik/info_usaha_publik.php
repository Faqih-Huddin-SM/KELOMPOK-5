<?php
/**
 * Halaman Publik Utuh: Kataji Barbershop
 * Menampilkan Navbar, Hero, Tentang Kami, Kunjungi Kami, Footer
 * Card [6.6.5] FE — Halaman lengkap untuk pratinjau mandiri.
 * Untuk integrasi ke kerangka FE1, gunakan info_usaha_publik.partial.php
 */
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kataji Barbershop</title>
    <meta name="description" content="Kataji Barbershop — potong rambut profesional dengan layanan ramah dan nyaman.">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/KELOMPOK-5/pages/publik/info_usaha_publik.css?v=2">
</head>
<body>

<!-- ===================================================
     NAVBAR
=================================================== -->
<header class="kp-navbar" id="kpNavbar">
    <div class="kp-navbar-inner">
        <!-- Logo -->
        <a href="#" class="kp-logo" aria-label="Kataji Barbershop">
            <div class="kp-logo-icon">
                <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
                    <circle cx="18" cy="18" r="17" stroke="#FFD900" stroke-width="2"/>
                    <path d="M12 10 Q18 8 24 10 L22 24 Q18 26 14 24 Z" fill="#FFD900" opacity="0.15"/>
                    <path d="M14 12 C14 12 18 11 22 12" stroke="#FFD900" stroke-width="1.5" stroke-linecap="round"/>
                    <path d="M13 16 C13 16 18 14.5 23 16" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
                    <path d="M13 20 C13 20 18 18.5 23 20" stroke="white" stroke-width="1.2" stroke-linecap="round"/>
                    <path d="M14.5 24 C15.5 24.5 17 25 18 25 C19 25 20.5 24.5 21.5 24" stroke="#FFD900" stroke-width="1.2" stroke-linecap="round"/>
                </svg>
            </div>
            <span class="kp-logo-text">KATAJI<span class="kp-logo-sub">BARBER</span></span>
        </a>

        <!-- Nav Links -->
        <nav class="kp-nav-links" aria-label="Navigasi utama">
            <a href="#tentang" class="kp-nav-link" id="menuTentang">Tentang</a>
            <a href="#kunjungi" class="kp-nav-link">Kunjungi</a>
        </nav>

        <!-- CTA Button -->
        <a id="kpNavWa" href="#" class="kp-nav-cta" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.08c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.06-2.52c.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.85 2.08.93 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.84 2.07.99.3.15.5.23.58.35.08.13.08.73-.16 1.41z"/>
            </svg>
            <span>WhatsApp</span>
        </a>
    </div>
</header>

<!-- ===================================================
     HERO
=================================================== -->
<section class="kp-hero" aria-label="Kataji Barbershop">
    <div class="kp-hero-barber-stripe" aria-hidden="true"></div>
    <div class="kp-hero-content">
        <p class="kp-hero-eyebrow">✂ Barbershop Profesional</p>
        <h1 class="kp-hero-title" id="kpHeroTagline">Kataji Barbershop</h1>
        <p class="kp-hero-sub">Potongan rapi, pelayanan ramah — kami hadir untuk penampilanmu.</p>
        <div class="kp-hero-actions">
            <a href="#kunjungi" class="kp-hero-btn-primary">Kunjungi Kami</a>
            <a href="#tentang" class="kp-hero-btn-ghost">Tentang Kami</a>
        </div>
    </div>
    <div class="kp-hero-deco" aria-hidden="true">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="90" stroke="rgba(255,217,0,0.12)" stroke-width="2"/>
            <circle cx="100" cy="100" r="68" stroke="rgba(255,217,0,0.08)" stroke-width="1.5"/>
            <path d="M70 60 Q100 50 130 60 L125 140 Q100 150 75 140 Z" fill="rgba(255,217,0,0.06)"/>
            <path d="M80 72 C80 72 100 68 120 72" stroke="rgba(255,217,0,0.5)" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M75 90 C75 90 100 85 125 90" stroke="rgba(255,255,255,0.3)" stroke-width="2" stroke-linecap="round"/>
            <path d="M75 108 C75 108 100 103 125 108" stroke="rgba(255,255,255,0.2)" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M78 126 C82 128 92 132 100 132 C108 132 118 128 122 126" stroke="rgba(255,217,0,0.4)" stroke-width="2" stroke-linecap="round"/>
        </svg>
    </div>
    <div class="kp-hero-divider" aria-hidden="true">
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none">
            <path d="M0,32 C240,48 480,16 720,28 C960,40 1200,8 1440,24 L1440,48 L0,48 Z" fill="#0C0D2E"/>
        </svg>
    </div>
</section>

<!-- ===================================================
     SECTION TENTANG & KUNJUNGI (dari partial)
=================================================== -->
<?php include __DIR__ . '/info_usaha_publik.partial.php'; ?>

<!-- ===================================================
     FOOTER
=================================================== -->
<footer class="kp-footer">
    <div class="kp-footer-stripe" aria-hidden="true"></div>

    <div class="kp-footer-body">
        <div class="kp-footer-container">

            <!-- Kolom Brand -->
            <div class="kp-footer-brand">
                <div class="kp-footer-logo">
                    <div class="kp-logo-icon kp-logo-icon--sm">
                        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
                            <circle cx="18" cy="18" r="17" stroke="#FFD900" stroke-width="2"/>
                            <path d="M14 12 C14 12 18 11 22 12" stroke="#FFD900" stroke-width="1.5" stroke-linecap="round"/>
                            <path d="M13 16 C13 16 18 14.5 23 16" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
                            <path d="M13 20 C13 20 18 18.5 23 20" stroke="white" stroke-width="1.2" stroke-linecap="round"/>
                            <path d="M14.5 24 C15.5 24.5 17 25 18 25 C19 25 20.5 24.5 21.5 24" stroke="#FFD900" stroke-width="1.2" stroke-linecap="round"/>
                        </svg>
                    </div>
                    <div>
                        <p class="kp-footer-logo-name">KATAJI BARBER</p>
                        <p class="kp-footer-logo-tagline" id="kpFooterTagline">Barbershop Profesional</p>
                    </div>
                </div>
                <p class="kp-footer-desc" id="kpFooterDesc">
                    Menyediakan layanan potong rambut profesional dengan suasana yang nyaman dan ramah.
                </p>
            </div>

            <!-- Kolom Navigasi -->
            <div class="kp-footer-col">
                <p class="kp-footer-col-title">Menu</p>
                <ul class="kp-footer-links">
                    <li><a href="#" class="kp-footer-link">Beranda</a></li>
                    <li><a href="#tentang" class="kp-footer-link" id="menuTentangFooter">Tentang Kami</a></li>
                    <li><a href="#kunjungi" class="kp-footer-link">Kunjungi Kami</a></li>
                </ul>
            </div>

            <!-- Kolom Kontak -->
            <div class="kp-footer-col">
                <p class="kp-footer-col-title">Kontak</p>
                <ul class="kp-footer-links">
                    <li id="kpFooterWaItem" hidden>
                        <a id="kpFooterWa" href="#" class="kp-footer-link kp-footer-link--icon" target="_blank" rel="noopener noreferrer">
                            <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true">
                                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.08c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.06-2.52c.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.85 2.08.93 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.84 2.07.99.3.15.5.23.58.35.08.13.08.73-.16 1.41z"/>
                            </svg>
                            <span id="kpFooterWaTeks">WhatsApp</span>
                        </a>
                    </li>
                    <li id="kpFooterIgItem" hidden>
                        <a id="kpFooterIg" href="#" class="kp-footer-link kp-footer-link--icon" target="_blank" rel="noopener noreferrer">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14" aria-hidden="true">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                            </svg>
                            <span id="kpFooterIgTeks">Instagram</span>
                        </a>
                    </li>
                    <li id="kpFooterTtItem" hidden>
                        <a id="kpFooterTt" href="#" class="kp-footer-link kp-footer-link--icon" target="_blank" rel="noopener noreferrer">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14" aria-hidden="true">
                                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
                            </svg>
                            <span id="kpFooterTtTeks">TikTok</span>
                        </a>
                    </li>
                    <li id="kpFooterFbItem" hidden>
                        <a id="kpFooterFb" href="#" class="kp-footer-link kp-footer-link--icon" target="_blank" rel="noopener noreferrer">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14" aria-hidden="true">
                                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                            </svg>
                            <span id="kpFooterFbTeks">Facebook</span>
                        </a>
                    </li>
                </ul>
            </div>

        </div>
    </div>

    <!-- Footer Bottom Bar -->
    <div class="kp-footer-bottom">
        <div class="kp-footer-container kp-footer-bottom-inner">
            <p class="kp-footer-copy">&copy; <?= date('Y') ?> Kataji Barbershop. Hak cipta dilindungi.</p>
            <div class="kp-footer-badges">
                <span class="kp-footer-badge">✂ Profesional</span>
                <span class="kp-footer-badge">⭐ Terpercaya</span>
            </div>
        </div>
    </div>
</footer>

<script src="/KELOMPOK-5/pages/publik/info_usaha_publik.js?v=2"></script>

</body>
</html>
