<?php /* Halaman publik Kataji (kartu 6.4). Tanpa login: JANGAN include auth_check.php. */ ?>
<!DOCTYPE html>
<html lang="id">
<head>
<?php require_once __DIR__ . '/../includes/analytics.php'; ?>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Kataji Barbershop</title>
<link rel="icon" href="../assets/img/logo-kataji.png">
<link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="publik.css?v=<?= filemtime(__DIR__ . '/publik.css') ?>">
</head>
<body class="memuat">
<noscript><style>.loader{display:none}.memuat{overflow:auto}</style></noscript>

<!-- LOADING: gunting memotong lingkaran putus-putus, hilang otomatis setelah data selesai dimuat -->
<div class="loader" id="loader" role="status" aria-label="Memuat halaman">
  <div class="roda">
    <svg class="lingkar" viewBox="0 0 120 120" aria-hidden="true">
      <defs><mask id="mLingkar"><circle class="rv" cx="60" cy="60" r="50" pathLength="100" fill="none" stroke="#fff" stroke-width="10" transform="rotate(-90 60 60)"/></mask></defs>
      <circle class="garis-l" cx="60" cy="60" r="50" mask="url(#mLingkar)"/>
    </svg>
    <img src="../assets/img/logo-kataji.png" alt="" class="logo-l">
    <div class="orbit"><svg class="gl" viewBox="0 0 50 24"><g class="b1"><circle cx="8" cy="6" r="4.6"/><path d="M12 8L48 12 21 14.5Z"/></g><g class="b2"><circle cx="8" cy="18" r="4.6"/><path d="M12 16L48 12 21 9.5Z"/></g></svg></div>
  </div>
  <p>Memuat…</p>
</div>

<header class="hdr">
  <img src="../assets/img/logo-kataji.png" alt="Logo Kataji" class="logo">
  <strong class="brand">Kataji Barbershop</strong>
  <!-- SLOT HEADER (kartu 6.6): isi di sini, kosong = tidak makan ruang -->
  <div class="slot" id="slotHeader"></div>
  <button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>
  <nav class="menu" id="menu">
    <a href="#beranda" class="on" data-ga-event="public_navigation_click" data-ga-section="beranda" data-ga-action="header_nav">Beranda</a>
    <a href="#tentang" data-ga-event="public_navigation_click" data-ga-section="tentang" data-ga-action="header_nav">Tentang</a>
    <a href="#barber" data-ga-event="public_navigation_click" data-ga-section="barber" data-ga-action="header_nav">Barber Kami</a>
    <a href="#layanan" data-ga-event="public_navigation_click" data-ga-section="layanan" data-ga-action="header_nav">Layanan &amp; Harga</a>
    <a href="#lokasi" data-ga-event="public_navigation_click" data-ga-section="lokasi" data-ga-action="header_nav">Lokasi &amp; Kontak</a>
  </nav>
</header>

<!-- lapisan gelap saat menu HP terbuka (klik untuk menutup) -->
<div class="scrim" id="scrim" aria-hidden="true"></div>

<!-- BANNER BATAS LAJU (429): teks diisi dari message respons BE -->
<div class="banner" id="banner" hidden role="alert"><div class="catatan terang baris satu"><i class="tp r"></i><div class="ik jam"><svg viewBox="33.80 117.38 44.45 44.45" fill="none" style="width:2.7rem;height:2.7rem"><path d="M56.4493 159.607C67.4926 159.375 76.2574 150.235 76.026 139.192C75.7947 128.149 66.6549 119.384 55.6116 119.615C44.5683 119.847 35.8035 128.987 36.0348 140.03C36.2661 151.073 45.406 159.838 56.4493 159.607Z" fill="#D64545"/><path d="M65.0705 141.422C65.1746 146.392 61.2304 150.504 56.261 150.609C51.2915 150.713 47.1786 146.768 47.0745 141.799C46.9704 136.83 50.9145 132.717 55.884 132.613C60.8535 132.508 64.9664 136.453 65.0705 141.422Z" stroke-width="3" stroke-linecap="round" stroke="white"/><path d="M55.9468 135.612L56.0724 141.611L61.1342 144.505" stroke-width="3" stroke-linecap="round" stroke="white"/><path d="M58.6947 123.552L52.696 123.677L52.7798 127.676L58.7785 127.551L58.6947 123.552Z" fill="white"/></svg></div><p id="bannerTeks">Terlalu banyak permintaan. Silakan coba lagi sebentar lagi</p></div></div>

<main>
<!-- HERO CAROUSEL: daftar foto ada di publik.js (HERO_SLIDES) -->
<section class="hero" id="beranda">
  <div class="slides" id="slides"></div>
  <button class="pan kiri" id="heroPrev" aria-label="Sebelumnya">&#8249;</button>
  <button class="pan kanan" id="heroNext" aria-label="Berikutnya">&#8250;</button>
  <div class="hero-teks">
    <small>KATAJI BARBERSHOP</small>
    <h1>Kenali barber kami,<br><em>cek harga sebelum datang.</em></h1>
    <p>Rapi, nyaman, tepercaya.</p>
  </div>
  <div class="dots" id="heroDots"></div>
  <svg class="sky" viewBox="0 374 390 20" preserveAspectRatio="none"><path fill="#0C0D2E" fill-opacity=".9" d="M0 394V383L42.7 383.3L75.3 377.7L109.2 385.8L133.3 375.8L169.1 374.8L213.1 387.1L232.8 374.3L249.6 382.1L265.5 383.3L305.8 384.4L335.8 387.2L359.1 394L390 388.2V394H0Z"/></svg>
</section>
<!-- tiang barber (pattern asli dari Figma) -->
<svg class="tiang" width="100%" height="28" aria-hidden="true"><defs>
<linearGradient id="gTiang" gradientUnits="userSpaceOnUse" x1="32" y1="0" x2="32" y2="48"><stop stop-color="#17186B"/><stop offset="1" stop-color="#3B3DA8"/></linearGradient>
<pattern id="pTiang" width="48" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="16" height="48" fill="#D64545"/><rect x="32" width="16" height="48" fill="url(#gTiang)"/></pattern>
<linearGradient id="gBayang" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0C0D2E" stop-opacity=".65"/><stop offset=".7" stop-color="#0C0D2E" stop-opacity=".05"/><stop offset="1" stop-color="#0C0D2E" stop-opacity="0"/></linearGradient></defs>
<rect width="100%" height="100%" fill="#fff"/><rect width="100%" height="100%" fill="url(#pTiang)"/><rect width="100%" height="100%" fill="url(#gBayang)"/></svg>

<!-- TENTANG: diisi oleh info_usaha_slot.js (kartu 6.6); disembunyikan bila kosong -->
<section class="blok gelap tex" id="tentang" hidden>
  <div class="wrap tg">
    <div>
      <small class="kicker">TENTANG KAMI</small>
      <h2>Tentang Kataji</h2>
      <p class="isi"></p>
    </div>
    <aside class="kutip" aria-hidden="true" hidden><span>&ldquo;</span><b></b></aside>
  </div>
</section>

<!-- tepi sobek: Tentang -> Barber -->
<svg class="sobek" viewBox="0 701 390 43" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="gA" gradientUnits="userSpaceOnUse" x1="0" y1="706.5" x2="0" y2="742.3"><stop stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#B9BCFF" stop-opacity=".45"/></linearGradient><path id="pA" d="M0 708.8L42.9 716.7L80 720.9L123.1 713.1L151.4 717.3L203.9 717.5L256.9 706.5L303 723.4L329.4 714.5L370.2 710.9L390 722.5V732.5L370.2 728.3L329.4 726.9L303 741.2L256.9 735.8L203.9 727.5L151.4 732.7L123.1 735.1L80 730.9L42.9 742.3L0 731.3V708.8Z"/></defs>
<path fill="#0C0D2E" fill-opacity=".5" d="M0 703.8L42.9 711.7L80 715.9L123.1 708.1L151.4 712.3L203.9 712.5L256.9 701.5L303 718.4L329.4 709.5L370.2 705.9L390 717.5V727.5L370.2 723.3L329.4 721.9L303 736.2L256.9 730.8L203.9 722.5L151.4 727.7L123.1 730.1L80 725.9L42.9 737.3L0 726.3V703.8Z"/>
<use href="#pA" fill="#F3F4FA"/><use href="#pA" fill="url(#gA)"/>
<path fill="#17186B" d="M0 1257.2V731.3L42.9 742.3L80 730.9L123.1 735.1L151.4 732.7L203.9 727.5L256.9 735.8L303 741.2L329.4 726.9L370.2 728.3L390 732.5V1257.2H0Z"/></svg>

<!-- BARBER: carousel 3D, data dari GET api/barber/publik.php -->
<section class="blok biru tex" id="barber">
  <div class="wrap bh">
    <div><small class="kicker">TIM KAMI</small><h2>Barber Kami</h2></div>
    <!-- panah hanya tampil di desktop (>= 900px) -->
    <div class="navdesk" id="navDesk" hidden><button class="pan" id="bPrev" aria-label="Barber sebelumnya">&#8249;</button><button class="pan" id="bNext" aria-label="Barber berikutnya">&#8250;</button></div>
  </div>
  <div class="panggung" id="panggung" tabindex="0" aria-label="Daftar barber"></div>
  <p class="petunjuk" id="petunjuk" hidden>Geser ke samping untuk melihat barber lain</p>
</section>

<!-- LAYANAN: biru atas &amp; bawah menyatu, digunting, lalu terbuka. Data: GET api/layanan/publik.php -->
<section class="layanan" id="layanan">
  <div class="seam" aria-hidden="true">
    <svg class="garis" viewBox="0 1232 390 22" preserveAspectRatio="none"><polyline id="garis" points=""/></svg>
    <svg class="gunting" viewBox="0 0 50 24"><g class="b1"><circle cx="8" cy="6" r="4.6"/><path d="M12 8L48 12 21 14.5Z"/></g><g class="b2"><circle cx="8" cy="18" r="4.6"/><path d="M12 16L48 12 21 9.5Z"/></g></svg>
  </div>
  <div class="gap" id="gap">
    <svg class="tepi atas" viewBox="0 1232 390 22" preserveAspectRatio="none" aria-hidden="true"><path fill="#0C0D2E" fill-opacity=".45" d="M0 1699.8V1242.9L40.9 1241.4L93.1 1248.3L151.6 1239.5L183.2 1232.7L233.8 1243.6L282 1245.5L328.4 1244.1L352.8 1242.2L373.9 1244.1L390 1233.1V1699.8H0Z"/><path fill="#fff" d="M0 1699.8V1243.9L40.9 1242.4L93.1 1249.3L151.6 1240.5L183.2 1233.7L233.8 1244.6L282 1246.5L328.4 1245.1L352.8 1243.2L373.9 1245.1L390 1234.1V1699.8H0Z"/><path fill="#F3F4FA" d="M0 1699.8V1247.9L40.9 1246.4L93.1 1253.3L151.6 1244.5L183.2 1237.7L233.8 1248.6L282 1250.5L328.4 1249.1L352.8 1247.2L373.9 1249.1L390 1238.1V1699.8H0Z"/></svg>
    <div class="kertas">
      <div class="kepala"><small class="kicker k2">HARGA</small><h2>Layanan &amp; Harga</h2></div>
      <ul class="daftar" id="daftarLayanan"></ul>
    </div>
    <svg class="tepi bawah" viewBox="0 1675 390 45" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="gC" gradientUnits="userSpaceOnUse" x1="0" y1="1680.8" x2="0" y2="1719.4"><stop stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#B9BCFF" stop-opacity=".45"/></linearGradient><path id="pC" d="M0 1693.4L48.5 1687.8L102.1 1691.9L129.4 1689.3L189.3 1693.7L217.1 1685.1L263.9 1680.8L287.6 1691L337.9 1685.6L364 1689.8L390 1696.8V1714.3L364 1704.4L337.9 1716.7L287.6 1719.4L263.9 1715.9L217.1 1715.4L189.3 1712.7L129.4 1700.9L102.1 1701.9L48.5 1717.4L0 1705.4V1693.4Z"/></defs>
    <path fill="#0C0D2E" fill-opacity=".5" d="M0 1688.4L48.5 1682.8L102.1 1686.9L129.4 1684.3L189.3 1688.7L217.1 1680.1L263.9 1675.8L287.6 1686L337.9 1680.6L364 1684.8L390 1691.8V1709.3L364 1699.4L337.9 1711.7L287.6 1714.4L263.9 1710.9L217.1 1710.4L189.3 1707.7L129.4 1695.9L102.1 1696.9L48.5 1712.4L0 1700.4V1688.4Z"/>
    <use href="#pC" fill="#F3F4FA"/><use href="#pC" fill="url(#gC)"/>
    <path fill="#17186B" d="M0 2536.4V1705.4L48.5 1717.4L102.1 1701.9L129.4 1700.9L189.3 1712.7L217.1 1715.4L263.9 1715.9L287.6 1719.4L337.9 1716.7L364 1704.4L390 1714.3V2536.4H0Z"/></svg>
  </div>
</section>

<!-- SLOT DI BAWAH LAYANAN (kartu 6.6): diisi oleh info_usaha_slot.js; kosong bila belum diisi -->
<div class="slot" id="slotInfoUsaha"></div>
</main>

<footer class="foot">
  <svg class="foot-edge" fill="none" viewBox="0 2526 390 27" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="gF1" x1="2" y1="2520.19" x2="392" y2="2520.19" gradientUnits="userSpaceOnUse"> <stop stop-color="#3B3DA8"/> <stop offset="1" stop-color="#17186B"/> </linearGradient><linearGradient id="gF2" x1="197" y1="2546.08" x2="197" y2="2795.84" gradientUnits="userSpaceOnUse"> <stop stop-color="#101247"/> <stop offset="1" stop-color="#0C0D2E"/> </linearGradient></defs><path d="M0 2534.21L10.9 2534.98L23.5 2534.04L35.9 2528.99L44.6 2534.04L54.8 2533.18L60.7 2530.19L67.6 2530.28L77.2 2526.6L84 2527.97L96.3 2530.7L102.6 2530.79L108.7 2529.76L114.7 2526L126.7 2527.54L133.4 2532.58L145.4 2528.91L158.1 2531.13L168.5 2529.68L181 2533.44L193.8 2533.35L201.1 2532.33L207.5 2531.22L213 2532.24L222.8 2530.53L233.2 2532.58L240.7 2535.32L249.6 2531.99L258.4 2534.04L263.9 2535.41L269.1 2533.7L280.8 2528.57L292.1 2530.02L301.7 2527.28L307.1 2528.05L319.8 2527.54L330.8 2531.81L343.3 2528.05L351.2 2529.16L362.4 2526.86L373.4 2531.47L385.2 2527.37L394 2528.14V2828H0V2534.21Z" fill="url(#gF1)"/><path d="M2 2535.9L11.1 2539.5L16.6 2538.4L23.3 2539.4L32 2536.8L36.2 2540.6L42.8 2540.3L46.8 2538.7L55.2 2537.6L64.8 2540.9L69 2536.3L76.3 2540.8L82.5 2536.8L89.1 2535.6L94.4 2537.5L101.4 2536.1L106.8 2535.7L113.5 2535.8L117.7 2538.4L125 2537L130.1 2538.6L139.3 2533.8L145.3 2536.6L153.5 2537.5L160.1 2536.9L168.1 2534.2L175.6 2537.2L184.7 2535.4L192.2 2533.2L197.7 2537.3L204.2 2534.3L211.5 2537.4L219.5 2536.1L226.1 2537.1L234.8 2537.6L241.2 2537.7L245.3 2535.6L253.6 2540.8L261.1 2538L266.1 2538.7L276 2540.3L283.3 2540.9L288.7 2539.1L298.4 2539.3L305.1 2537.6L312.4 2541L316.5 2539.9L325.4 2540.1L333.8 2539.3L340.9 2537.7L347.5 2534.8L356.7 2537L361.9 2536.4L368.8 2535.3L374.9 2536L382.6 2536.1L389.4 2533L394.8 2533.6L396 2539.4" stroke-width="0.8" stroke-linejoin="round" stroke="#B9BCFF" stroke-opacity="0.25"/><path d="M0 2539.74L9.1 2542.13L14.6 2539.91L21.3 2542.22L30 2540.08L34.2 2543.33L40.8 2544.7L44.8 2542.56L53.2 2541.88L62.8 2544.95L67 2543.59L74.3 2547.26L80.5 2544.1L87.1 2542.05L92.4 2544.18L99.4 2543.5L104.8 2541.96L111.5 2541.88L115.7 2544.95L123 2543.59L128.1 2545.64L137.3 2541.53L143.3 2542.05L151.5 2543.59L158.1 2542.13L166.1 2539.05L173.6 2541.96L182.7 2538.88L190.2 2537L195.7 2539.39L202.2 2538.03L209.5 2540.68L217.5 2540.51L224.1 2541.45L232.8 2543.16L239.2 2544.36L243.3 2540.68L251.6 2545.64L259.1 2544.1L264.1 2545.3L274 2547.09L281.3 2547.61L286.7 2546.07L296.4 2546.24L303.1 2542.9L310.4 2546.32L314.5 2543.76L323.4 2544.61L331.8 2541.53L338.9 2540.08L345.5 2539.91L354.7 2540.93L359.9 2538.28L366.8 2538.88L372.9 2538.11L380.6 2540.51L387.4 2539.22L392.8 2538.45L394 2543.07V2832H0V2539.74Z" fill="#FFD900"/><path d="M0 2548.44L9.1 2551.47L14.6 2550.54L21.3 2551.38L30 2549.2L34.2 2552.39L40.8 2552.14L44.8 2550.79L53.2 2549.87L62.8 2552.64L67 2548.78L74.3 2552.56L80.5 2549.2L87.1 2548.19L92.4 2549.78L99.4 2548.61L104.8 2548.27L111.5 2548.35L115.7 2550.54L123 2549.36L128.1 2550.71L137.3 2546.67L143.3 2549.03L151.5 2549.78L158.1 2549.28L166.1 2547.01L173.6 2549.53L182.7 2548.02L190.2 2546.17L195.7 2549.62L202.2 2547.09L209.5 2549.7L217.5 2548.61L224.1 2549.45L232.8 2549.87L239.2 2549.95L243.3 2548.19L251.6 2552.56L259.1 2550.2L264.1 2550.79L274 2552.14L281.3 2552.64L286.7 2551.13L296.4 2551.3L303.1 2549.87L310.4 2552.73L314.5 2551.8L323.4 2551.97L331.8 2551.3L338.9 2549.95L345.5 2547.51L354.7 2549.36L359.9 2548.86L366.8 2547.93L372.9 2548.52L380.6 2548.61L387.4 2546L392.8 2546.5L394 2551.38V2832H0V2548.44Z" fill="url(#gF2)"/></svg>
  <div class="foot-main">
    <svg class="pole" viewBox="310 2562 90 166" aria-hidden="true"><defs><clipPath id="cpTiang"><path d="M373 2585.2H361C356.029 2585.2 352 2589.23 352 2594.2V2744.2C352 2749.17 356.029 2753.2 361 2753.2H373C377.971 2753.2 382 2749.17 382 2744.2V2594.2C382 2589.23 377.971 2585.2 373 2585.2Z"/></clipPath></defs><path d="M374 2573.2H360C357.791 2573.2 356 2574.99 356 2577.2V2578.2C356 2580.41 357.791 2582.2 360 2582.2H374C376.209 2582.2 378 2580.41 378 2578.2V2577.2C378 2574.99 376.209 2573.2 374 2573.2Z" fill="#3B3DA8"/><path d="M367 2575.7C370.59 2575.7 373.5 2572.79 373.5 2569.2C373.5 2565.61 370.59 2562.7 367 2562.7C363.41 2562.7 360.5 2565.61 360.5 2569.2C360.5 2572.79 363.41 2575.7 367 2575.7Z" fill="#3B3DA8"/><path d="M373 2585.2H361C356.029 2585.2 352 2589.23 352 2594.2V2744.2C352 2749.17 356.029 2753.2 361 2753.2H373C377.971 2753.2 382 2749.17 382 2744.2V2594.2C382 2589.23 377.971 2585.2 373 2585.2Z" fill="#1E2060"/><path clip-path="url(#cpTiang)" d="M342 2589.2L394 2571.2V2587.2L342 2605.2V2589.2ZM342 2623.2L394 2605.2V2621.2L342 2639.2V2623.2ZM342 2657.2L394 2639.2V2655.2L342 2673.2V2657.2ZM342 2691.2L394 2673.2V2689.2L342 2707.2V2691.2ZM342 2725.2L394 2707.2V2723.2L342 2741.2V2725.2ZM342 2759.2L394 2741.2V2757.2L342 2775.2V2759.2Z" fill="#3B3DA8"/><path d="M374 2810.2C408.242 2810.2 436 2782.44 436 2748.2C436 2713.96 408.242 2686.2 374 2686.2C339.758 2686.2 312 2713.96 312 2748.2C312 2782.44 339.758 2810.2 374 2810.2Z" fill="#17186B" fill-opacity="0.55"/></svg>
    <div class="wrap fgrid">
      <div class="fkiri">
        <div class="fbrand"><img class="logo-f" src="../assets/img/logo-kataji.png" alt="Logo Kataji"><i class="vbar"></i><strong>Kataji<span>Barbershop</span></strong></div>
        <div class="fsos"><p class="tag">Rapi, Nyaman, Tepercaya.</p>
          <svg class="ikons" fill="none" viewBox="25 2667 151 32" role="group" aria-label="Media sosial"><a href="#" aria-label="WhatsApp"><path d="M41.3998 2698.8C50.0154 2698.8 56.9998 2691.82 56.9998 2683.2C56.9998 2674.58 50.0154 2667.6 41.3998 2667.6C32.7842 2667.6 25.7998 2674.58 25.7998 2683.2C25.7998 2691.82 32.7842 2698.8 41.3998 2698.8Z" fill="#3B3DA8"/><path d="M39 2681.6C39 2684.6 42 2686.6 44 2686.4L44.4 2685L42.6 2684.2L41.8 2684.9C40.8 2684.4 40.2 2683.8 39.8 2682.8L40.5 2682L39.7 2680.2L39 2681.6Z" fill="white"/><path d="M36.2002 2688.6L37.2002 2685.6C36.5117 2684.43 36.2748 2683.04 36.534 2681.7C36.7931 2680.37 37.5305 2679.17 38.6082 2678.34C39.6858 2677.5 41.0299 2677.09 42.3888 2677.18C43.7478 2677.27 45.0285 2677.85 45.9914 2678.81C46.9543 2679.77 47.5334 2681.05 47.6202 2682.41C47.7071 2683.77 47.2958 2685.11 46.4633 2686.19C45.6308 2687.27 44.4342 2688.01 43.0974 2688.27C41.7605 2688.53 40.375 2688.29 39.2002 2687.6L36.2002 2688.6Z" stroke-width="1.3" stroke-linejoin="round" stroke="white"/></a><a href="#" aria-label="Instagram"><path d="M80.8998 2698.8C89.5154 2698.8 96.4998 2691.82 96.4998 2683.2C96.4998 2674.58 89.5154 2667.6 80.8998 2667.6C72.2842 2667.6 65.2998 2674.58 65.2998 2683.2C65.2998 2691.82 72.2842 2698.8 80.8998 2698.8Z" fill="#3B3DA8"/><path d="M78.8994 2678.2H82.8994C84.5563 2678.2 85.8994 2679.54 85.8994 2681.2V2685.2C85.8994 2686.86 84.5563 2688.2 82.8994 2688.2H78.8994C77.2426 2688.2 75.8994 2686.86 75.8994 2685.2V2681.2C75.8994 2679.54 77.2426 2678.2 78.8994 2678.2Z" stroke-width="1.3" stroke="white"/><path d="M84.0994 2680.7C84.486 2680.7 84.7994 2680.39 84.7994 2680C84.7994 2679.61 84.486 2679.3 84.0994 2679.3C83.7128 2679.3 83.3994 2679.61 83.3994 2680C83.3994 2680.39 83.7128 2680.7 84.0994 2680.7Z" fill="white"/><path d="M83.1996 2683.2C83.1996 2684.47 82.1699 2685.5 80.8996 2685.5C79.6294 2685.5 78.5996 2684.47 78.5996 2683.2C78.5996 2681.93 79.6294 2680.9 80.8996 2680.9C82.1699 2680.9 83.1996 2681.93 83.1996 2683.2Z" stroke-width="1.3" stroke="white"/></a><a href="#" aria-label="TikTok"><path d="M120.3 2698.8C128.916 2698.8 135.9 2691.82 135.9 2683.2C135.9 2674.58 128.916 2667.6 120.3 2667.6C111.685 2667.6 104.7 2674.58 104.7 2683.2C104.7 2691.82 111.685 2698.8 120.3 2698.8Z" fill="#3B3DA8"/><path d="M118.7 2683.1C118.185 2683.1 117.683 2683.25 117.255 2683.54C116.828 2683.82 116.494 2684.23 116.298 2684.7C116.101 2685.18 116.049 2685.7 116.15 2686.21C116.25 2686.71 116.498 2687.17 116.861 2687.54C117.225 2687.9 117.688 2688.15 118.192 2688.25C118.697 2688.35 119.22 2688.3 119.695 2688.1C120.17 2687.91 120.576 2687.57 120.861 2687.14C121.147 2686.72 121.3 2686.21 121.3 2685.7V2677.7C121.6 2679.8 122.9 2680.8 124.7 2680.8" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="white"/></a><a href="#" aria-label="Facebook"><path d="M159.8 2698.8C168.416 2698.8 175.4 2691.82 175.4 2683.2C175.4 2674.58 168.416 2667.6 159.8 2667.6C151.185 2667.6 144.2 2674.58 144.2 2683.2C144.2 2691.82 151.185 2698.8 159.8 2698.8Z" fill="#3B3DA8"/><path d="M165.4 2683.2C165.4 2686.29 162.893 2688.8 159.8 2688.8C156.707 2688.8 154.2 2686.29 154.2 2683.2C154.2 2680.11 156.707 2677.6 159.8 2677.6C162.893 2677.6 165.4 2680.11 165.4 2683.2Z" stroke-width="1.3" stroke="white"/><path d="M159.4 2688.8V2682.8M159.4 2682.8H160.8M159.4 2682.8H157M159.4 2682.8V2681.2C159.4 2679.9 160 2679.6 160.8 2679.6" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" stroke="white"/></a></svg></div>
      </div>
      <i class="gbar"></i>
      <nav class="fql" aria-label="Quick Links"><h4>Quick Links</h4><a href="#beranda" data-ga-event="public_navigation_click" data-ga-section="beranda" data-ga-action="footer_nav">Beranda</a><a href="#layanan" data-ga-event="public_navigation_click" data-ga-section="layanan" data-ga-action="footer_nav">Layanan</a><a href="#tentang" data-ga-event="public_navigation_click" data-ga-section="tentang" data-ga-action="footer_nav">Tentang Kami</a><a href="#lokasi" data-ga-event="public_navigation_click" data-ga-section="lokasi" data-ga-action="footer_nav">Kontak</a></nav>
    </div>
  </div>
  <div class="foot-bar"><i class="gr"></i><small>&copy; 2026 Kataji Barbershop. All rights reserved.</small><i class="gr"></i></div>
</footer>

<script src="publik.js?v=<?= filemtime(__DIR__ . '/publik.js') ?>"></script>
<script src="info_usaha_slot.js?v=<?= filemtime(__DIR__ . '/info_usaha_slot.js') ?>"></script>
</body>
</html>