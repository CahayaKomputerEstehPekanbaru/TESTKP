/* art.js - gambar SVG langsung di dalam kode + navbar + footer */
(function () {
  'use strict';
  let n = 0; const uid = () => 'g' + (++n);
  const NS = 'xmlns="http://www.w3.org/2000/svg"';

  const LAPTOPS = [
    { name: 'Gaming',    c: ['#7b2ff7', '#f107a3'], k: 2, d: 'Performa tinggi untuk game dan render.' },
    { name: 'Mahasiswa', c: ['#1d4eff', '#38bdf8'], k: 0, d: 'Ringan dan irit, pas untuk tugas kuliah.' },
    { name: 'Kantor',    c: ['#0f766e', '#34d399'], k: 1, d: 'Stabil untuk kerja dokumen seharian.' },
    { name: 'Desain',    c: ['#f97316', '#fbbf24'], k: 3, d: 'Layar nyaman untuk desain dan editing.' },
    { name: 'Ultrabook', c: ['#334155', '#64748b'], k: 4, d: 'Tipis dan ringkas, enak dibawa-bawa.' },
    { name: 'Terjangkau',c: ['#e11d48', '#fb7185'], k: 5, d: 'Harga ramah di kantong mahasiswa.' }
  ];
  const TEAS = [
    { name: 'Es Teh Original', c: ['#f59e0b', '#b45309'] },
    { name: 'Lemon Tea',       c: ['#facc15', '#ca8a04'], lemon: 1 },
    { name: 'Leci Tea',        c: ['#fb7185', '#be123c'] },
    { name: 'Markisa',         c: ['#fb923c', '#c2410c'] },
    { name: 'Melon',           c: ['#4ade80', '#15803d'] },
    { name: 'Taro',            c: ['#c084fc', '#7e22ce'] }
  ];
  const mod = (i, l) => ((i % l) + l) % l;

  function screen(k) {
    const w = 'fill="#fff"';
    switch (k) {
      case 0: return [0,1,2,3,4,5].map(i => `<rect x="${50 + (i % 3) * 10}" y="${28 + i * 14}" width="${60 + (i * 23) % 70}" height="6" rx="3" ${w} opacity="${i % 2 ? .45 : .85}"/>`).join('');
      case 1: return [0,1,2,3,4,5].map(i => { const h = 20 + (i * 17) % 50; return `<rect x="${52 + i * 24}" y="${104 - h}" width="16" height="${h}" rx="4" ${w} opacity=".8"/>`; }).join('') + '<polyline points="56,80 80,64 104,72 128,48 152,56 188,34" fill="none" stroke="#ffe29a" stroke-width="4" stroke-linecap="round"/>';
      case 2: return '<circle cx="165" cy="42" r="14" fill="#ffe29a"/><path d="M38 118V84l30-26 28 30 30-40 40 46v24z" fill="#1b2150" opacity=".55"/><path d="M96 70l8 18-8-4-8 4z" fill="#fff"/><circle cx="60" cy="38" r="2" fill="#fff"/><circle cx="130" cy="30" r="2" fill="#fff"/>';
      case 3: return '<circle cx="120" cy="74" r="26" fill="#fff" opacity=".9"/><path d="M38 118V96l36-22 30 24 34-30 64 34v16z" fill="#1b2150" opacity=".45"/>';
      case 4: return [[50,28],[122,28],[50,70],[122,70]].map(p => `<rect x="${p[0]}" y="${p[1]}" width="66" height="36" rx="6" ${w} opacity=".75"/>`).join('');
      default: return '<path d="M120 28l40 14v28c0 20-16 34-40 42-24-8-40-22-40-42V42z" fill="#fff" opacity=".9"/><path d="M102 72l12 12 24-26" fill="none" stroke="#e11d48" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
    }
  }
  function laptop(i) {
    const L = LAPTOPS[mod(i, 6)], a = uid(), b = uid();
    return `<svg ${NS} viewBox="0 0 240 160" role="img" aria-label="Laptop ${L.name}"><defs><linearGradient id="${a}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${L.c[0]}"/><stop offset="1" stop-color="${L.c[1]}"/></linearGradient><linearGradient id="${b}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1fb"/><stop offset="1" stop-color="#98a3c4"/></linearGradient></defs><ellipse cx="120" cy="150" rx="106" ry="7" fill="#1b2150" opacity=".15"/><rect x="30" y="8" width="180" height="118" rx="11" fill="#1b2150"/><rect x="38" y="16" width="164" height="102" rx="5" fill="url(#${a})"/>${screen(L.k)}<path d="M8 126h224l-10 14a8 8 0 0 1-7 4H25a8 8 0 0 1-7-4z" fill="url(#${b})"/><rect x="100" y="126" width="40" height="5" rx="2.5" fill="#7f8aae"/></svg>`;
  }
  function tea(i) {
    const T = TEAS[mod(i, 6)], a = uid(), g = uid();
    const lemon = T.lemon ? '<circle cx="106" cy="40" r="19" fill="#fde047" stroke="#facc15" stroke-width="3"/><path d="M106 22v36M88 40h36M93 27l26 26M119 27L93 53" stroke="#fff" stroke-width="2" opacity=".8"/>' : '<path d="M104 30c14-4 24 4 24 14-14 4-24-4-24-14z" fill="#22c55e"/>';
    return `<svg ${NS} viewBox="0 0 140 210" role="img" aria-label="${T.name}"><defs><linearGradient id="${a}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.c[0]}"/><stop offset="1" stop-color="${T.c[1]}"/></linearGradient><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".5" stop-color="#fff" stop-opacity=".15"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></linearGradient></defs><ellipse cx="70" cy="203" rx="42" ry="5" fill="#000" opacity=".15"/><rect x="82" y="2" width="9" height="120" rx="4" fill="#ff5a7a" transform="rotate(14 86 60)"/><rect x="84" y="10" width="9" height="14" fill="#fff" opacity=".7" transform="rotate(14 86 60)"/><path d="M30 44h80l-9 150q-31 12-62 0z" fill="url(#${a})"/><path d="M30 44h80l-2 22q-38 10-76 0z" fill="#fff" opacity=".28"/><g fill="#fff" opacity=".55"><rect x="42" y="84" width="26" height="26" rx="6" transform="rotate(-14 55 97)"/><rect x="74" y="112" width="26" height="26" rx="6" transform="rotate(12 87 125)"/><rect x="46" y="140" width="24" height="24" rx="6" transform="rotate(8 58 152)"/></g><path d="M30 44h80l-9 150q-31 12-62 0z" fill="url(#${g})" stroke="#fff" stroke-opacity=".8" stroke-width="3"/>${lemon}</svg>`;
  }
  const art = { laptop, tea, LAPTOPS, TEAS };
  window.Art = art;

  function fill(root) {
    (root || document).querySelectorAll('[data-art]:not([data-done])').forEach(el => {
      const [t, v] = el.getAttribute('data-art').split(':');
      el.innerHTML = t === 'tea' ? tea(+v || 0) : laptop(+v || 0);
      el.setAttribute('data-done', '1');
    });
  }
  art.fill = fill;

  const wave = '<svg class="wave" viewBox="0 0 1440 80" preserveAspectRatio="none" ' + NS + '><path d="M0 40c240 60 480 60 720 20s480-50 720 0v20H0z" fill="#f4f7ff"/></svg>';
  art.wave = wave;

  function nav() {
    const el = document.getElementById('site-nav'); if (!el) return;
    const act = el.getAttribute('data-active');
    const L = (h, t, k) => `<a href="${h}" class="${act === k ? 'active' : ''}">${t}</a>`;
    el.outerHTML = `<header class="nav"><div class="nav-in"><a class="brand" href="index.html"><span class="logo">${laptop(1)}</span>Cahaya Komputer</a><nav class="links">${L('index.html','Beranda','home')}${L('produk_dan_perbaikan.html','Produk &amp; Perbaikan','produk')}${L('esteh.html','Minuman','tea')}</nav><div class="login-container"><a id="login-btn" href="keamanan.html">Login</a></div></div></header>`;
  }
  function footer() {
    const el = document.getElementById('kontak-kami'); if (!el) return;
    el.innerHTML = `<h2>Kontak Kami</h2><p><b>Cahaya Komputer</b></p><p>Nomor Pemilik: 081370795925</p><p>Jl. Binakrida UNRI, Simpang Baru, Kec. Tampan, Kota Pekanbaru, Riau 28292</p>
    <div class="social-media"><a href="https://wa.me/6281370795925" target="_blank" title="WhatsApp"><i class="fab fa-whatsapp"></i></a><a href="https://www.instagram.com/cahayakomputerpekanbaru?igsh=MWt6bTBland4aWhuMg==" target="_blank" title="Instagram"><i class="fab fa-instagram"></i></a><a href="https://www.facebook.com/share/17iC6K633s/" target="_blank" title="Facebook"><i class="fab fa-facebook"></i></a></div>
    <h2>Lokasi Toko Kami</h2><iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15957.513560742197!2d101.3789512!3d0.5090123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31d5ac919d71c1b1%3A0xf695786d7730e150!2sJl.%20Binakrida%2C%20Simpang%20Baru%2C%20Kec.%20Tampan%2C%20Kota%20Pekanbaru%2C%20Riau!5e0!3m2!1sid!2sid!4v1700678229411!5m2!1sid!2sid" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    <div class="copyright">© 2025 Cahaya Komputer. Semua hak dilindungi.</div>`;
  }
  nav(); footer(); fill();
})();
