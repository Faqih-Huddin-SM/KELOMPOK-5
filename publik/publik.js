(() => {
  'use strict';

  /* ============ PENGATURAN ============ */
  const BASE = '/KELOMPOK-5/';
  const REFRESH_MS = 5 * 60 * 1000;          // pembaruan otomatis 5 menit
  const API_BARBER = 'api/barber/publik.php';   // -> data: [{nama, spesialisasi, foto}]
  const API_LAYANAN = 'api/layanan/publik.php';  // -> data: [{nama_layanan, harga}]
  const MSG_429 = 'Terlalu banyak permintaan. Silakan coba lagi sebentar lagi';

  /* ====== FOTO CAROUSEL HERO ======
     Mau tambah foto? Copy satu baris lalu ganti nama file-nya.
     File ada di KELOMPOK-5/assets/img/. Jumlah titik (dots) otomatis mengikuti. */
  const HERO_SLIDES = [
    { src: 'assets/img/kosongan.png', alt: 'Foto Kataji 1' },
    { src: 'assets/img/suasana_barber.png', alt: 'Suasana barbershop Kataji' },
    // { src: 'assets/img/NAMA_FILE.png',   alt: 'Deskripsi foto' },
  ];

  /* ============ UTIL ============ */
  const $ = (s) => document.querySelector(s);
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const rupiah = (n) => 'Rp ' + String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  async function ambil(path) {
    const r = await fetch(BASE + path, { headers: { Accept: 'application/json' }, cache: 'no-store' });
    let b = null; try { b = await r.json(); } catch (e) { }
    if (!r.ok || !b || !Array.isArray(b.data)) {
      const err = new Error((b && b.message) || ''); err.status = r.status; throw err;
    }
    return b.data;
  }

  /* ============ KARTU CATATAN (kosong / gagal) ============ */
  const IK = {
    kursi: '<svg viewBox="357.15 1129.97 155.62 136.99" fill="none" style="width:7.4rem;height:auto"><path d="M420.487 1135.11L443.28 1134.56C446.777 1134.47 449.681 1137.24 449.766 1140.73L449.797 1142C449.883 1145.5 447.117 1148.4 443.621 1148.48L420.827 1149.04C417.331 1149.13 414.427 1146.36 414.341 1142.87L414.31 1141.6C414.225 1138.1 416.99 1135.2 420.487 1135.11Z" stroke-width="2.128" stroke-linecap="round" stroke-linejoin="round" stroke="#17186B"/><path d="M419.654 1152.87L444.98 1152.25C451.274 1152.1 456.501 1157.08 456.655 1163.37L457.212 1186.16C457.366 1192.46 452.388 1197.69 446.094 1197.84L420.768 1198.46C414.474 1198.61 409.247 1193.63 409.093 1187.34L408.536 1164.55C408.382 1158.25 413.36 1153.03 419.654 1152.87Z" stroke-width="2.128" stroke-linecap="round" stroke-linejoin="round" stroke="#17186B"/><path d="M410.7 1201.24L456.286 1200.12C460.482 1200.02 463.967 1203.34 464.069 1207.54L464.1 1208.8C464.203 1213 460.884 1216.48 456.688 1216.59L411.102 1217.7C406.906 1217.8 403.421 1214.48 403.319 1210.29L403.288 1209.02C403.185 1204.83 406.504 1201.34 410.7 1201.24Z" stroke-width="2.128" stroke-linecap="round" stroke-linejoin="round" stroke="#17186B"/><path d="M402.669 1183.7L390.006 1184.01L390.687 1211.86M463.45 1182.21L476.113 1181.9L476.794 1209.76" stroke-width="2.128" stroke-linecap="round" stroke-linejoin="round" stroke="#17186B"/><path d="M433.895 1217.14L434.421 1238.67M401.838 1253.4L467.685 1251.79L449.617 1238.3L419.226 1239.04L401.838 1253.4Z" stroke-width="2.128" stroke-linecap="round" stroke-linejoin="round" stroke="#17186B"/><path d="M361.647 1262.46L362.314 1262.44M508.27 1258.87L507.604 1258.89M368.312 1262.29L369.645 1262.26M375.643 1262.11L376.976 1262.08M382.974 1261.93L384.307 1261.9M390.305 1261.75L391.638 1261.72M397.637 1261.58L398.97 1261.54M404.968 1261.4L406.301 1261.36M412.299 1261.22L413.632 1261.18M419.63 1261.04L420.963 1261.01M426.961 1260.86L428.294 1260.83M434.292 1260.68L435.625 1260.65M441.623 1260.5L442.956 1260.47M448.955 1260.32L450.288 1260.29M456.286 1260.14L457.619 1260.11M463.617 1259.96L464.95 1259.93M470.948 1259.78L472.281 1259.75M478.279 1259.6L479.612 1259.57M485.61 1259.43L486.943 1259.39M492.941 1259.25L494.274 1259.21M500.273 1259.07L501.606 1259.03" stroke-width="2.66667" stroke-linecap="round" stroke="#FFD900"/></svg>',
    kosong: '<svg viewBox="137.08 1458.51 129.09 97.96" fill="none" style="width:7.8rem;height:auto"><path d="M141.579 1467.29L144.463 1467.22M216.556 1465.46L213.673 1465.53M151.191 1467.05L156.959 1466.91M163.688 1466.75L169.455 1466.61M176.184 1466.44L181.951 1466.3M188.68 1466.14L194.448 1466M201.176 1465.83L206.944 1465.69" stroke-width="3" stroke-linecap="round" stroke="#B9BCFF"/><path d="M230.183 1472.12L228.202 1468.73L227.669 1468.74L227.753 1472.18L225.531 1472.24L225.308 1463.12L229.038 1463.02C229.757 1463.01 230.371 1463.12 230.879 1463.36C231.397 1463.59 231.786 1463.93 232.049 1464.37C232.31 1464.79 232.448 1465.28 232.461 1465.81C232.476 1466.42 232.316 1466.97 231.981 1467.45C231.655 1467.94 231.16 1468.29 230.498 1468.5L232.692 1472.06L230.183 1472.12ZM227.631 1467.17L229.008 1467.13C229.415 1467.12 229.716 1467.02 229.911 1466.81C230.114 1466.61 230.211 1466.32 230.202 1465.96C230.193 1465.61 230.083 1465.34 229.87 1465.15C229.666 1464.95 229.36 1464.86 228.953 1464.87L227.575 1464.91L227.631 1467.17ZM236.079 1465.75C236.287 1465.41 236.58 1465.13 236.956 1464.91C237.332 1464.69 237.776 1464.58 238.287 1464.57C238.885 1464.55 239.43 1464.69 239.922 1464.98C240.415 1465.27 240.807 1465.7 241.098 1466.25C241.397 1466.81 241.556 1467.46 241.575 1468.21C241.593 1468.95 241.466 1469.61 241.194 1470.19C240.931 1470.76 240.56 1471.21 240.082 1471.53C239.605 1471.85 239.067 1472.01 238.469 1472.03C237.967 1472.04 237.518 1471.95 237.123 1471.75C236.737 1471.55 236.431 1471.29 236.206 1470.96L236.316 1475.43L234.093 1475.49L233.832 1464.78L236.054 1464.73L236.079 1465.75ZM239.313 1468.26C239.3 1467.71 239.133 1467.28 238.814 1466.97C238.503 1466.66 238.122 1466.51 237.671 1466.52C237.229 1466.53 236.856 1466.7 236.552 1467.03C236.257 1467.36 236.116 1467.8 236.13 1468.35C236.143 1468.91 236.305 1469.34 236.616 1469.65C236.936 1469.97 237.317 1470.12 237.759 1470.11C238.201 1470.1 238.574 1469.93 238.878 1469.6C239.182 1469.26 239.327 1468.81 239.313 1468.26ZM251.038 1466.13L251.083 1467.97L245.365 1468.11L245.319 1466.27L251.038 1466.13Z" fill="#B9BCFF" fill-opacity="0.8"/><path d="M142.165 1491.28L145.049 1491.21M217.143 1489.45L214.259 1489.52M151.778 1491.05L157.545 1490.91M164.274 1490.74L170.042 1490.6M176.77 1490.44L182.538 1490.29M189.267 1490.13L195.034 1489.99M201.763 1489.82L207.53 1489.68" stroke-width="3" stroke-linecap="round" stroke="#B9BCFF"/><path d="M230.77 1496.12L228.788 1492.72L228.255 1492.73L228.34 1496.18L226.117 1496.23L225.894 1487.11L229.624 1487.02C230.343 1487 230.957 1487.11 231.466 1487.35C231.983 1487.59 232.373 1487.92 232.635 1488.36C232.897 1488.79 233.034 1489.27 233.047 1489.81C233.062 1490.41 232.902 1490.96 232.567 1491.44C232.241 1491.93 231.747 1492.28 231.085 1492.49L233.278 1496.06L230.77 1496.12ZM228.217 1491.16L229.595 1491.13C230.002 1491.12 230.303 1491.01 230.497 1490.81C230.7 1490.6 230.797 1490.32 230.788 1489.95C230.78 1489.61 230.669 1489.34 230.456 1489.14C230.252 1488.95 229.947 1488.86 229.539 1488.87L228.162 1488.9L228.217 1491.16ZM236.665 1489.74C236.874 1489.4 237.166 1489.12 237.542 1488.9C237.918 1488.69 238.362 1488.57 238.873 1488.56C239.471 1488.54 240.016 1488.68 240.509 1488.97C241.001 1489.27 241.393 1489.69 241.684 1490.25C241.984 1490.8 242.143 1491.45 242.161 1492.2C242.179 1492.94 242.052 1493.61 241.78 1494.18C241.517 1494.75 241.146 1495.2 240.669 1495.52C240.191 1495.84 239.653 1496 239.055 1496.02C238.553 1496.03 238.104 1495.94 237.709 1495.74C237.323 1495.54 237.017 1495.28 236.793 1494.96L236.902 1499.43L234.68 1499.48L234.418 1488.77L236.64 1488.72L236.665 1489.74ZM239.9 1492.25C239.886 1491.7 239.72 1491.27 239.4 1490.97C239.089 1490.65 238.708 1490.5 238.258 1490.51C237.816 1490.52 237.443 1490.69 237.139 1491.02C236.843 1491.35 236.702 1491.79 236.716 1492.34C236.73 1492.9 236.892 1493.33 237.203 1493.65C237.523 1493.96 237.903 1494.11 238.345 1494.1C238.787 1494.09 239.16 1493.92 239.464 1493.59C239.768 1493.25 239.913 1492.81 239.9 1492.25ZM251.624 1490.12L251.669 1491.97L245.951 1492.11L245.906 1490.26L251.624 1490.12Z" fill="#B9BCFF" fill-opacity="0.8"/><path d="M142.727 1514.27L145.611 1514.2M217.705 1512.44L214.821 1512.51M152.34 1514.04L158.107 1513.9M164.836 1513.73L170.603 1513.59M177.332 1513.43L183.1 1513.29M189.828 1513.12L195.596 1512.98M202.325 1512.82L208.092 1512.68" stroke-width="3" stroke-linecap="round" stroke="#B9BCFF"/><path d="M231.356 1520.11L229.375 1516.71L228.842 1516.73L228.926 1520.17L226.704 1520.22L226.481 1511.1L230.211 1511.01C230.93 1510.99 231.544 1511.1 232.052 1511.34C232.57 1511.58 232.959 1511.92 233.221 1512.35C233.483 1512.78 233.621 1513.26 233.634 1513.8C233.649 1514.41 233.488 1514.95 233.154 1515.44C232.827 1515.92 232.333 1516.27 231.671 1516.49L233.864 1520.05L231.356 1520.11ZM228.803 1515.15L230.181 1515.12C230.588 1515.11 230.889 1515 231.083 1514.8C231.286 1514.59 231.384 1514.31 231.375 1513.95C231.366 1513.6 231.256 1513.33 231.043 1513.13C230.839 1512.94 230.533 1512.85 230.126 1512.86L228.748 1512.89L228.803 1515.15ZM237.252 1513.74C237.46 1513.39 237.752 1513.11 238.128 1512.9C238.505 1512.68 238.948 1512.56 239.459 1512.55C240.057 1512.54 240.602 1512.68 241.095 1512.97C241.588 1513.26 241.979 1513.68 242.271 1514.24C242.57 1514.8 242.729 1515.45 242.747 1516.19C242.766 1516.94 242.639 1517.6 242.367 1518.18C242.103 1518.75 241.733 1519.19 241.255 1519.52C240.777 1519.83 240.24 1520 239.642 1520.01C239.139 1520.02 238.691 1519.93 238.296 1519.73C237.909 1519.53 237.604 1519.27 237.379 1518.95L237.488 1523.42L235.266 1523.47L235.004 1512.76L237.227 1512.71L237.252 1513.74ZM240.486 1516.25C240.472 1515.69 240.306 1515.26 239.986 1514.96C239.675 1514.64 239.295 1514.49 238.844 1514.5C238.402 1514.52 238.029 1514.68 237.725 1515.01C237.43 1515.34 237.289 1515.78 237.302 1516.34C237.316 1516.89 237.478 1517.33 237.789 1517.64C238.109 1517.95 238.49 1518.1 238.932 1518.09C239.374 1518.08 239.746 1517.91 240.051 1517.58C240.354 1517.25 240.5 1516.8 240.486 1516.25ZM252.211 1514.11L252.256 1515.96L246.537 1516.1L246.492 1514.25L252.211 1514.11Z" fill="#B9BCFF" fill-opacity="0.8"/><path d="M203.218 1531.15L255.279 1516.81C257.196 1516.28 259.178 1517.4 259.706 1519.32L261.14 1524.53C261.668 1526.44 260.542 1528.43 258.625 1528.95L206.564 1543.29C204.647 1543.82 202.665 1542.7 202.137 1540.78L200.703 1535.57C200.175 1533.66 201.301 1531.67 203.218 1531.15Z" stroke-width="3.204" stroke-linecap="round" stroke-linejoin="round" stroke="#FFD900"/><path d="M206.564 1543.29L208.954 1551.97" stroke-width="3.204" stroke-linecap="round" stroke-linejoin="round" stroke="#FFD900"/><path d="M211.77 1541.86L214.16 1550.54" stroke-width="3.204" stroke-linecap="round" stroke-linejoin="round" stroke="#FFD900"/><path d="M216.976 1540.43L219.366 1549.1" stroke-width="3.204" stroke-linecap="round" stroke-linejoin="round" stroke="#FFD900"/><path d="M222.182 1538.99L224.572 1547.67" stroke-width="3.204" stroke-linecap="round" stroke-linejoin="round" stroke="#FFD900"/><path d="M227.388 1537.56L229.778 1546.24" stroke-width="3.204" stroke-linecap="round" stroke-linejoin="round" stroke="#FFD900"/><path d="M232.594 1536.12L234.984 1544.8" stroke-width="3.204" stroke-linecap="round" stroke-linejoin="round" stroke="#FFD900"/><path d="M237.8 1534.69L240.19 1543.37" stroke-width="3.204" stroke-linecap="round" stroke-linejoin="round" stroke="#FFD900"/><path d="M243.006 1533.26L245.396 1541.93" stroke-width="3.204" stroke-linecap="round" stroke-linejoin="round" stroke="#FFD900"/><path d="M248.213 1531.82L250.603 1540.5" stroke-width="3.204" stroke-linecap="round" stroke-linejoin="round" stroke="#FFD900"/><path d="M253.419 1530.39L255.809 1539.07" stroke-width="3.204" stroke-linecap="round" stroke-linejoin="round" stroke="#FFD900"/><path d="M258.625 1528.95L261.015 1537.63" stroke-width="3.204" stroke-linecap="round" stroke-linejoin="round" stroke="#FFD900"/></svg>',
    gagal: '<svg viewBox="135.23 1452.97 139.54 77.96" fill="none" style="width:8.6rem;height:auto"><path d="M182.67 1480.61L244.579 1457.57L250.502 1457.47L185.654 1487.71L182.67 1480.61Z" fill="#E9EAF8" stroke-width="1.375" stroke-linejoin="round" stroke="#B9BCFF"/><path d="M186.029 1485.76L160.032 1506.24" stroke-width="5.5" stroke-linecap="round" stroke="#FFD900"/><path d="M161.23 1510.51C163.466 1515.83 160.966 1521.95 155.646 1524.19C150.325 1526.43 144.199 1523.93 141.963 1518.61C139.726 1513.29 142.226 1507.16 147.547 1504.92C152.867 1502.69 158.993 1505.19 161.23 1510.51Z" stroke-width="5.5" stroke="#FFD900"/><path d="M201.119 1504.28L264.352 1523.39L270.27 1523.12L203.651 1497.01L201.119 1504.28Z" fill="#E9EAF8" stroke-width="1.375" stroke-linejoin="round" stroke="#B9BCFF"/><path d="M204.147 1498.93L176.916 1480.13" stroke-width="5.5" stroke-linecap="round" stroke="#FFD900"/><path d="M177.843 1475.79C179.741 1470.34 176.862 1464.39 171.411 1462.49C165.961 1460.59 160.004 1463.47 158.106 1468.92C156.208 1474.37 159.088 1480.33 164.538 1482.23C169.988 1484.12 175.945 1481.24 177.843 1475.79Z" stroke-width="5.5" stroke="#FFD900"/><path d="M192.461 1488.44L198.075 1483.06L194.614 1490.68L201.282 1487.52L196.699 1496.23" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" stroke="white"/><path d="M210.333 1475.61L215.386 1470.77" stroke-width="1.65" stroke-linecap="round" stroke="#FFD900"/><path d="M215.579 1487.82L222.177 1487.96" stroke-width="1.65" stroke-linecap="round" stroke="#FFD900"/><path d="M208.75 1498.68L213.045 1503.72" stroke-width="1.65" stroke-linecap="round" stroke="#FFD900"/><path d="M176.696 1505.71L171.105 1510" stroke-width="1.65" stroke-linecap="round" stroke="#FFD900"/></svg>',
  };
  const OMBAK = '<svg class="ombak" viewBox="130 1614 125 19" fill="none" aria-hidden="true"><path d="M132.94 1622.52C143.049 1617.4 153.047 1617.61 162.933 1623.15C172.819 1628.69 182.817 1628.9 192.927 1623.78C203.036 1618.66 213.034 1618.86 222.92 1624.41C232.806 1629.95 242.804 1630.16 252.913 1625.03" stroke-width="3.5" stroke-linecap="round" stroke="#FFD900"/></svg>';
  function catatan(warna, ikon, teks, kelas) {
    const d = el('div', 'catatan ' + warna + ' ' + (kelas || ''));
    d.innerHTML = '<i class="tp l"></i><i class="tp r"></i><div class="ik">' + ikon + '</div>';
    d.append(el('p', '', teks)); d.insertAdjacentHTML('beforeend', OMBAK); return d;
  }
  const banner = $('#banner');
  const tampilBanner = (t) => { $('#bannerTeks').textContent = t || MSG_429; banner.hidden = false; };

  /* ============ MENU ============ */
  const burger = $('#burger'), menu = $('#menu'), scrim = $('#scrim');
  function aturMenu(buka) {
    menu.classList.toggle('buka', buka); burger.setAttribute('aria-expanded', buka);
    document.body.classList.toggle('menu-buka', buka);       // memunculkan lapisan gelap
  }
  burger.addEventListener('click', () => aturMenu(!menu.classList.contains('buka')));
  scrim.addEventListener('click', () => aturMenu(false));    // klik area gelap = tutup menu
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') aturMenu(false); });
  matchMedia('(min-width: 900px)').addEventListener('change', (e) => { if (e.matches) aturMenu(false); });
  menu.addEventListener('click', (e) => {
    if (e.target.tagName !== 'A') return;
    menu.querySelectorAll('a').forEach((a) => a.classList.toggle('on', a === e.target));
    aturMenu(false);
  });

  /* ============ HERO CAROUSEL ============ */
  (() => {
    const wadah = $('#slides'), dots = $('#heroDots'); let i = 0, timer;
    const ikon = '<svg viewBox="0 0 24 24" fill="none" stroke="#8D90D8" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M4 18l5-4 4 3 3-2 4 3"/></svg>';
    HERO_SLIDES.forEach((s, n) => {
      const d = el('div', 'slide' + (n ? '' : ' on'));
      d.innerHTML = ikon; d.append(el('span', '', 'Foto carousel ' + (n + 1) + ' \u00B7 isi dengan foto Kataji'));
      const im = new Image(); im.alt = s.alt || ''; im.src = BASE + s.src;
      im.onload = () => { d.querySelector('svg').style.display = 'none'; d.querySelector('span').style.display = 'none'; d.prepend(im); };
      wadah.append(d);
      const b = el('button'); b.setAttribute('aria-label', 'Foto ' + (n + 1)); b.onclick = () => ke(n, true); dots.append(b);
    });
    const sl = wadah.children, dt = dots.children;
    function ke(n, manual) {
      i = (n + sl.length) % sl.length;
      [...sl].forEach((s, k) => s.classList.toggle('on', k === i));[...dt].forEach((d, k) => d.classList.toggle('on', k === i));
      if (manual) mulai();
    }
    function mulai() { clearInterval(timer); if (sl.length > 1 && !reduce) timer = setInterval(() => ke(i + 1), 6000); }
    $('#heroPrev').onclick = () => ke(i - 1, true); $('#heroNext').onclick = () => ke(i + 1, true);
    if (sl.length < 2) { $('#heroPrev').hidden = $('#heroNext').hidden = true; }
    ke(0); mulai();
  })();

  /* ============ BARBER: carousel 3D (geser pakai tangan; desktop = rata) ============ */
  const panggung = $('#panggung'), petunjuk = $('#petunjuk');
  const desktop = matchMedia('(min-width: 900px)');
  let kartu = [], pos = 0;                     // pos = posisi kartu di tengah (boleh pecahan saat digeser)
  const mod = (a, n) => ((a % n) + n) % n;

  function tagSpesialisasi(teks) {          // pisah "dan" (kata utuh) atau koma
    const lihat = new Set(), hasil = [];
    String(teks || '').split(/\s+dan\s+|,/i).forEach((t) => {
      t = t.trim(); const k = t.toLowerCase();
      if (t && !lihat.has(k)) { lihat.add(k); hasil.push(t); }
    });
    return hasil;
  }
  function buatKartu(b) {
    const k = el('article', 'kb'), foto = el('div', 'foto');
    const mono = () => { foto.replaceChildren(el('div', 'mono', (b.nama || '?').trim().charAt(0).toUpperCase())); };
    if (b.foto) { const im = new Image(); im.alt = 'Foto ' + b.nama; im.draggable = false; im.onerror = mono; im.src = BASE + b.foto; foto.append(im); } else mono();
    const bw = el('div', 'bawah'), tags = tagSpesialisasi(b.spesialisasi), h = el('h3', '', b.nama);
    h.title = b.nama; bw.append(h);
    if (tags.length) { const t = el('div', 'tags'); tags.forEach((x) => { const s = el('span', '', x); s.title = x; t.append(s); }); bw.append(t); }
    else bw.append(el('p', 'kosong', 'Spesialisasi belum diisi'));
    k.append(foto, bw); return k;
  }
  function posisi() {
    const n = kartu.length;
    kartu.forEach((k, i) => {
      let d = i - pos; if (n > 2) d = mod(d + n / 2, n) - n / 2;
      const a = Math.abs(d);
      k.style.transform = `translate(-50%,-50%) translateX(${d * 64}%) translateZ(${-a * 110}px) rotateY(${-d * 34}deg) scale(${1 - a * .07})`;
      k.style.zIndex = Math.round(10 - a); k.style.opacity = a > 2 ? 0 : 1 - a * .22; k.style.pointerEvents = a > 2 ? 'none' : 'auto';
      k.classList.toggle('aktif', a < .5);
    });
  }
  let x0 = null, p0 = 0, geserSudah = false, alvo = null, step = 1;
  const batas = (v) => (kartu.length <= 2 ? Math.min(Math.max(v, 0), kartu.length - 1) : v);
  panggung.addEventListener('pointerdown', (e) => {
    if (desktop.matches || kartu.length < 2 || e.button !== 0) return;   // klik kanan/tengah dibiarkan: menu gambar tetap muncul
    x0 = e.clientX; p0 = pos; geserSudah = false; alvo = e.target.closest('.kb'); step = kartu[0].offsetWidth * .64;
  });
  panggung.addEventListener('pointermove', (e) => {
    if (x0 == null) return; const dx = e.clientX - x0;
    if (!geserSudah && Math.abs(dx) > 6) { geserSudah = true; panggung.classList.add('menggeser'); try { panggung.setPointerCapture(e.pointerId); } catch (_) { } }
    if (geserSudah) { pos = batas(p0 - dx / step); posisi(); }
  });
  const lepas = () => {
    if (x0 == null) return; x0 = null; panggung.classList.remove('menggeser');
    if (geserSudah) pos = batas(Math.round(pos));
    else if (alvo) { const i = kartu.indexOf(alvo); let d = i - pos; if (kartu.length > 2) d = mod(d + kartu.length / 2, kartu.length) - kartu.length / 2; pos = batas(Math.round(pos + d)); }
    posisi();
  };
  panggung.addEventListener('pointerup', lepas); panggung.addEventListener('pointercancel', lepas);
  panggung.addEventListener('keydown', (e) => {
    if (kartu.length < 2) return;
    if (e.key === 'ArrowLeft') { pos = batas(Math.round(pos) - 1); posisi(); }
    if (e.key === 'ArrowRight') { pos = batas(Math.round(pos) + 1); posisi(); }
  });

  /* desktop: panah geser ke samping (carousel horizontal) */
  const navDesk = $('#navDesk'), bPrev = $('#bPrev'), bNext = $('#bNext');
  function perbaruiNav() {
    const ada = desktop.matches && kartu.length > 0; navDesk.hidden = !ada; if (!ada) return;
    const maks = panggung.scrollWidth - panggung.clientWidth - 2;
    const lebih = maks > 0;                       // redup hanya bila memang ada yang bisa digeser
    bPrev.disabled = lebih && panggung.scrollLeft <= 2; bNext.disabled = lebih && panggung.scrollLeft >= maks;
  }
  const langkah = () => (kartu[0] ? kartu[0].offsetWidth + (parseFloat(getComputedStyle(panggung).columnGap) || 0) : 0);
  bPrev.onclick = () => panggung.scrollBy({ left: -langkah(), behavior: 'smooth' });
  bNext.onclick = () => panggung.scrollBy({ left: langkah(), behavior: 'smooth' });
  panggung.addEventListener('scroll', perbaruiNav, { passive: true });
  addEventListener('resize', perbaruiNav); desktop.addEventListener('change', () => { posisi(); perbaruiNav(); });

  function tampilBarber(data) {
    const nama = kartu.length ? kartu[mod(Math.round(pos), kartu.length)].querySelector('h3').textContent : null;
    const urut = data.filter((b) => b && b.nama).sort((a, b) => a.nama.localeCompare(b.nama, 'id', { sensitivity: 'base' }));
    panggung.replaceChildren();
    if (!urut.length) return pesanBarber('Belum ada barber yang ditampilkan');
    kartu = urut.map(buatKartu); panggung.append(...kartu);
    const idx = urut.findIndex((b) => b.nama === nama); pos = idx >= 0 ? idx : 0;
    petunjuk.hidden = kartu.length < 2; posisi(); perbaruiNav();
  }
  function pesanBarber(t) { kartu = []; panggung.replaceChildren(catatan('terang', IK.kursi, t, 'baris')); petunjuk.hidden = true; perbaruiNav(); }

  /* ============ LAYANAN + animasi gunting zigzag ============ */
  const layanan = $('#layanan'), gap = $('#gap'), daftar = $('#daftarLayanan');
  const seam = $('.seam'), garis = $('#garis'), gunting = $('.gunting');
  let terbuka = false, sudahPotong = false;
  /* Garis potong = tepi atas kertas sobek (sama dengan bentuk tepi di desain), jadi hasil potongan cocok */
  const Z = [[0, 1242.9], [40.9, 1241.4], [93.1, 1248.3], [151.6, 1239.5], [183.2, 1232.7], [233.8, 1243.6], [282, 1245.5], [328.4, 1244.1], [352.8, 1242.2], [373.9, 1244.1], [390, 1233.1]];
  garis.setAttribute('points', Z.map((p) => p.join(',')).join(' '));

  function titik(t) {                          // t 0..1 -> posisi (px) dan sudut gunting di sepanjang zigzag
    const r = seam.getBoundingClientRect(), sx = r.width / 390, sy = r.height / 22, X = t * 390;
    let i = 0; while (i < Z.length - 2 && X > Z[i + 1][0]) i++;
    const [x1, y1] = Z[i], [x2, y2] = Z[i + 1], y = y1 + (y2 - y1) * ((X - x1) / (x2 - x1));
    return { x: X * sx, y: (y - 1232) * sy, a: Math.atan2((y2 - y1) * sy, (x2 - x1) * sx) * 180 / Math.PI };
  }
  function tinggiBuka() {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const isi = layanan.querySelector('.kepala').offsetHeight + daftar.scrollHeight + .6 * rem;
    return Math.min(isi, innerHeight * .62, 26 * rem) + 1.4 * rem + 2.9 * rem;   // + tepi atas + tepi bawah
  }
  function atur() { if (terbuka) gap.style.height = tinggiBuka() + 'px'; }
  function potong() {
    if (sudahPotong) return; sudahPotong = true;
    const buka = () => { terbuka = true; layanan.classList.add('selesai'); atur(); };
    if (reduce) { garis.parentNode.style.clipPath = 'none'; buka(); return; }
    layanan.classList.add('potong');
    const g = gunting.getBoundingClientRect(), px = g.width * .42, py = g.height * .5, dur = 2800, t0 = performance.now();
    (function langkah(now) {
      const t = Math.min((now - t0) / dur, 1), p = titik(t);
      gunting.style.transform = `translate(${p.x - px}px,${p.y - py}px) rotate(${p.a}deg)`;
      garis.parentNode.style.clipPath = `inset(-10px ${(1 - t) * 100}% -10px 0)`;
      if (t < 1) requestAnimationFrame(langkah); else setTimeout(buka, 250);
    })(t0);
  }
  new IntersectionObserver((es, ob) => {
    if (es.some((e) => e.isIntersecting)) { ob.disconnect(); potong(); }
  }, { rootMargin: '-40% 0px -40% 0px' }).observe(layanan);
  addEventListener('resize', atur);

  function tampilLayanan(data) {
    const y = daftar.scrollTop; daftar.replaceChildren();
    const ada = data.filter((l) => l && l.nama_layanan);
    if (!ada.length) return pesanLayanan('Daftar layanan belum tersedia', 'kosong');
    ada.forEach((l) => { const li = el('li'); li.append(el('b', '', l.nama_layanan), el('span', 'harga', rupiah(l.harga))); daftar.append(li); });
    daftar.scrollTop = y; atur();
  }
  function pesanLayanan(t, jenis) { const li = el('li', 'nl'); li.append(catatan('gelap', IK[jenis || 'gagal'], t, jenis === 'kosong' ? '' : 'gagal')); daftar.replaceChildren(li); atur(); }

  /* ============ MUAT + PEMBARUAN OTOMATIS ============ */
  const terakhir = { barber: null, layanan: null };
  let ulang429 = null;
  async function muat() {
    const tugas = [
      [API_BARBER, 'barber', tampilBarber, pesanBarber, 'Data barber gagal dimuat. Silakan coba lagi'],
      [API_LAYANAN, 'layanan', tampilLayanan, (t) => pesanLayanan(t, 'gagal'), 'Daftar layanan gagal dimuat. Silakan coba lagi'],
    ];
    let kena429 = false;
    await Promise.all(tugas.map(async ([path, kunci, tampil, galat, teks]) => {
      try {
        const data = await ambil(path), s = JSON.stringify(data);
        if (s !== terakhir[kunci]) { terakhir[kunci] = s; tampil(data); }     // tidak render ulang kalau sama
      } catch (err) {
        if (err.status === 429) { kena429 = true; tampilBanner(err.message); }
        if (terakhir[kunci] === null) galat(teks);                             // data lama dipertahankan bila gagal
      }
    }));
    if (!kena429) { banner.hidden = true; return; }
    if (!ulang429) ulang429 = setTimeout(() => { ulang429 = null; muat(); }, 65000);   // batas laju per menit: coba lagi otomatis di menit berikutnya
  }
  const loader = $('#loader');
  let loaderTutup = false;
  function tutupLoader() {
    if (loaderTutup || !loader) return; loaderTutup = true;
    loader.classList.add('hilang'); document.body.classList.remove('memuat');
    setTimeout(() => loader.remove(), 700);
  }
  const siapLoad = new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r)));
  const minTampil = new Promise((r) => setTimeout(r, 1600));           // animasi sempat terlihat
  Promise.all([muat(), siapLoad, minTampil]).then(tutupLoader);
  setTimeout(tutupLoader, 9000);                                        // pengaman bila ada yang macet
  setInterval(muat, REFRESH_MS);

  /* ============ KURSOR GUNTING + EFEK POTONGAN ============
     Hanya aktif di perangkat dengan mouse (bukan layar sentuh).
     Tidak suka? Ubah KURSOR_GUNTING menjadi false. */
  const KURSOR_GUNTING = true;
  (() => {
    if (!KURSOR_GUNTING || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const k = document.createElement('div'); k.className = 'kursor'; k.setAttribute('aria-hidden', 'true');
    k.innerHTML = '<svg viewBox="0 0 50 24"><g class="b1"><circle cx="8" cy="6" r="4.6"/><path d="M12 8L48 12 21 14.5Z"/></g><g class="b2"><circle cx="8" cy="18" r="4.6"/><path d="M12 16L48 12 21 9.5Z"/></g></svg>';
    document.body.append(k);
    const UJUNG_X = 30 * .96, UJUNG_Y = 7.2;           // ujung bilah = titik klik
    let mx = -99, my = -99, skala = 1, jalan = false;
    const gambar = () => { jalan = false; k.style.transform = `translate(${mx - UJUNG_X}px,${my - UJUNG_Y}px) rotate(225deg) scale(${skala})`; };
    const minta = () => { if (!jalan) { jalan = true; requestAnimationFrame(gambar); } };
    const SOROT = 'a,button,.kb,[role="button"],summary';
    addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      const t = e.target, di = t.closest ? t.closest(SOROT) : null;
      skala = di ? 1.15 : 1;
      if (!document.documentElement.classList.contains('kursor-gunting')) document.documentElement.classList.add('kursor-gunting');
      k.classList.toggle('on', t.tagName !== 'IFRAME');         // di dalam peta (iframe) pakai kursor biasa
      minta();
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => k.classList.remove('on'));
    document.documentElement.addEventListener('mouseenter', () => k.classList.add('on'));
    addEventListener('mousedown', (e) => { if (e.button !== 0) return; k.classList.add('tutup'); potong(e.clientX, e.clientY); });
    addEventListener('mouseup', () => k.classList.remove('tutup'));

    function potong(x, y) {                                 // efek potong rambut: helai rambut berjatuhan
      if (reduce) return;
      const warna = ['#000000', '#1E1E1E', '#242424', '#313131', '#3e3e3e', '#4b4b4b'];
      for (let i = 0; i < 6; i++) {
        const r = () => Math.random();
        const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        s.setAttribute('class', 'potongan'); s.setAttribute('width', '14'); s.setAttribute('height', '34'); s.setAttribute('viewBox', '0 0 14 34');
        const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        p.setAttribute('d', `M7 1C${2 + r() * 10} 9 ${2 + r() * 10} 22 ${5 + r() * 4} 33`);
        p.setAttribute('fill', 'none'); p.setAttribute('stroke', warna[i % warna.length]); p.setAttribute('stroke-width', (1.3 + r() * 1).toFixed(1)); p.setAttribute('stroke-linecap', 'round');
        s.append(p);
        s.style.left = (x - 7 + (r() - .5) * 26) + 'px'; s.style.top = (y - 6 + r() * 8) + 'px';
        document.body.append(s);
        const dx = (r() - .5) * 46, jatuh = 80 + r() * 90, putar = (r() - .5) * 220, goyang = (r() - .5) * 24, awal = (r() - .5) * 30;
        s.animate([
          { transform: `translate(0,0) rotate(${awal}deg)`, opacity: 1 },
          { transform: `translate(${dx * .4 + goyang}px,${jatuh * .3}px) rotate(${awal + putar * .4}deg)`, opacity: 1, offset: .3 },
          { transform: `translate(${dx * .8 - goyang}px,${jatuh * .65}px) rotate(${awal + putar * .8}deg)`, opacity: .9, offset: .65 },
          { transform: `translate(${dx}px,${jatuh}px) rotate(${awal + putar}deg)`, opacity: 0 }],
          { duration: 1100 + r() * 800, delay: r() * 90, easing: 'cubic-bezier(.35,.1,.55,1)', fill: 'both' }).onfinish = () => s.remove();
      }
    }
  })();

})();
