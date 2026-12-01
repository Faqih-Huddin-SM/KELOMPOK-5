/* Kataji Barbershop - Info Usaha di halaman publik (kartu 6.6.5, bagian tampilan)
   Dimuat SETELAH publik.css. Hanya menyentuh #tentang, #lokasi, dan elemen yang diatur info_usaha_slot.js.
   Ukuran diambil dari file desain Figma "Halaman Publik" (lebar HP 390px). */

/* atribut hidden harus menang atas display bawaan publik.css */
#tentang[hidden],.sobek[hidden],#lokasi[hidden],.kutip[hidden],#menu a[hidden],.flink a[hidden]{display:none}

#tentang .kicker,#lokasi .kicker{font-size:.75rem}       /* desain: 12px */

/* tekstur grain desain: berkasnya ada di folder ini (publik/), bukan publik/img/ seperti tertulis di publik.css */
#tentang.tex::before,#lokasi.tex::before{background-image:url(tekstur-putih.png)}

/* ---------- TENTANG KAMI ---------- */
#tentang .isi{white-space:pre-line}                      /* baris baru dari owner tetap terbaca */
@media(max-width:899.98px){
  #tentang{padding-top:2.5625rem;padding-bottom:2.25rem}                       /* tinggi bagian di desain HP: 281px */
  #tentang .isi{max-width:19.5rem;margin-top:.4rem;font-size:.9375rem;line-height:1.625}   /* desain HP: 15px, teks selebar ~312px */
}
@media(min-width:900px){.tg.tanpa-kutip{grid-template-columns:1fr}}              /* tanpa tagline, teks melebar */

/* ---------- LOKASI & KONTAK ---------- */
@media(max-width:899.98px){#lokasi{padding-top:3.625rem}}   /* jarak dari tepi sobek Layanan ke judul di desain HP: 66px */
/* kartu penanda peta (bukan peta tertanam) */
#lokasi .peta{display:flex;flex-direction:column;align-items:center;justify-content:center;height:11.875rem;margin:.75rem 0 1.25rem;padding-bottom:.0625rem;
  border-radius:1.375rem;background:linear-gradient(152deg,#3B3DA8,#1E2060);color:var(--ln);text-decoration:none}
#lokasi .peta svg{width:3.25rem;height:3.25rem;flex:none}
#lokasi .peta span{font-size:.5625rem;line-height:1rem;opacity:.9}   /* label kecil seperti desain (9px) */

/* Alamat dan Jam Buka: ikon bulat + judul + isi */
#lokasi .info{display:flex;align-items:flex-start;gap:1rem;margin:0 0 1.625rem;line-height:1.25;color:#fff}
#lokasi .iu-ik{flex:none;display:grid;place-items:center;width:2.5rem;height:2.5rem;border-radius:50%;background:var(--n2);color:var(--ln)}
#lokasi .iu-ik svg{width:1.5rem;height:1.5rem}
#lokasi .iu-tx{min-width:0;padding-right:1.75rem}        /* lebar teks desain HP ~260px: pemenggalan baris sama */
#lokasi .info b{display:block;padding-top:.0625rem;margin-bottom:.0625rem;font-size:.75rem;line-height:1rem;font-weight:700;color:var(--ln)}
#lokasi .iu-tx span{display:block;font-size:.875rem;line-height:1.25rem}

/* pil kontak: WhatsApp, Instagram, TikTok, Facebook */
#lokasi .iu-kontak{display:flow-root;padding-top:.375rem}
#lokasi .pil{display:flex;align-items:center;gap:.75rem;height:2.75rem;margin:0 0 .5rem;padding:0 1rem 0 .3125rem;border:1px solid var(--bd);
  border-radius:2rem;background:var(--kartu);color:#fff;font-size:.875rem;line-height:1.25;text-decoration:none}
#lokasi .iu-pik{flex:none;display:grid;place-items:center;width:2rem;height:2rem;border-radius:50%;background:var(--n2);color:var(--ln)}
#lokasi .iu-pik svg{width:1.5rem;height:1.5rem}
#lokasi .iu-pt{min-width:0;padding-top:.25rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

/* tombol utama */
#lokasi .maps{display:flex;align-items:center;justify-content:center;gap:.875rem;height:3.25rem;margin-top:.375rem;padding:0 1.375rem 0 0;
  border-radius:2rem;background:var(--y);color:var(--n0);font-size:1rem;line-height:1.5rem;font-weight:700;text-decoration:none}
#lokasi .maps svg{flex:none;width:1.5rem;height:1.5rem;margin:0 -1px 0 1px}
#lokasi .maps span{padding-top:.375rem}

/* interaksi */
#lokasi a:focus-visible{outline:2px solid var(--y);outline-offset:3px}
@media(prefers-reduced-motion:no-preference){#lokasi .peta,#lokasi .pil,#lokasi .maps{transition:filter .2s,border-color .2s}}
#lokasi .peta:hover,#lokasi .maps:hover{filter:brightness(1.08)}
#lokasi .pil:hover{border-color:var(--n3)}

@media(min-width:900px){
  #lokasi .lg .peta{height:100%;min-height:17rem;margin:0}
  #lokasi .lg.tanpa-peta{grid-template-columns:1fr;max-width:32rem}
}