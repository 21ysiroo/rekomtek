let modeSketsaSaatIni = 'tanpa_tiang';

const SKETSA_SVG_TEMPLATE = (isTiang, panjang, lebar, fb, saluran, desa, kab) => {
  // Helper untuk membuat arsiran tanah
  const createHatching = (x, y, width, height, step = 10) => {
    let lines = '';
    for (let i = -height; i < width; i += step) {
      lines += `<line x1="${x + i}" y1="${y}" x2="${x + i + height}" y2="${y + height}" stroke="#888" stroke-width="0.8" />`;
    }
    return `<g>${lines}</g>`;
  };

  return `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 550" width="100%" height="100%" style="background:#fff; font-family:Arial, sans-serif;">
    
    <!-- JUDUL & INFO -->
    <text x="500" y="40" font-size="20" font-weight="bold" text-anchor="middle" fill="#000">POTONGAN MELINTANG JEMBATAN DAN SALURAN IRIGASI</text>
    <text x="500" y="65" font-size="14" text-anchor="middle" fill="#333">Lokasi: ${saluran}, ${desa}, ${kab}</text>

    <!-- GARIS TANAH & SALURAN TRAPESIUM -->
    <path d="M 50 250 L 300 250 L 400 400 L 600 400 L 700 250 L 950 250" stroke="#000" stroke-width="2" fill="none" />
    
    <!-- ARSIRAN TANAH KIRI -->
    ${createHatching(50, 250, 250, 30, 15)}
    <!-- ARSIRAN TANAH KANAN -->
    ${createHatching(700, 250, 250, 30, 15)}

    <!-- ARSIRAN DASAR SALURAN -->
    <path d="M 400 400 L 600 400" stroke="#000" stroke-width="2" />
    ${createHatching(400, 400, 200, 20, 15)}

    <!-- AIR -->
    <polygon points="380,340 620,340 590,400 410,400" fill="#dbeafe" opacity="0.6" />
    <line x1="380" y1="340" x2="620" y2="340" stroke="#3b82f6" stroke-width="2" stroke-dasharray="8,4" />
    <text x="500" y="365" font-size="12" text-anchor="middle" fill="#1e3a8a" font-weight="bold">MUKA AIR NORMAL</text>

    <!-- JEMBATAN (DECK) -->
    <rect x="200" y="200" width="600" height="25" fill="#e5e7eb" stroke="#000" stroke-width="2" />
    <text x="500" y="217" font-size="12" text-anchor="middle" fill="#333" font-weight="bold">GELAGAR / DECK JEMBATAN</text>

    <!-- RAILING JEMBATAN -->
    <line x1="200" y1="175" x2="800" y2="175" stroke="#000" stroke-width="2" />
    <line x1="200" y1="200" x2="200" y2="175" stroke="#000" stroke-width="2" />
    <line x1="800" y1="200" x2="800" y2="175" stroke="#000" stroke-width="2" />
    ${Array.from({length: 20}).map((_, i) => `<line x1="${200 + (i*31.5)}" y1="200" x2="${200 + (i*31.5)}" y2="175" stroke="#000" stroke-width="1.5" />`).join('')}

    <!-- TIANG (JIKA ADA) -->
    ${isTiang ? `
    <rect x="480" y="225" width="40" height="175" fill="#9ca3af" stroke="#000" stroke-width="2" />
    <text x="500" y="315" font-size="12" text-anchor="middle" fill="#000" font-weight="bold" transform="rotate(-90 500 315)">TIANG PENYANGGA</text>
    ` : ''}

    <!-- DIMENSI PANJANG -->
    <line x1="200" y1="130" x2="800" y2="130" stroke="#dc2626" stroke-width="1.5" />
    <line x1="200" y1="120" x2="200" y2="140" stroke="#dc2626" stroke-width="1.5" />
    <line x1="800" y1="120" x2="800" y2="140" stroke="#dc2626" stroke-width="1.5" />
    <rect x="400" y="120" width="200" height="20" fill="#fff" />
    <text x="500" y="135" font-size="14" font-weight="bold" text-anchor="middle" fill="#dc2626">Panjang = ${panjang} m</text>

    <!-- DIMENSI LEBAR -->
    <line x1="250" y1="90" x2="750" y2="90" stroke="#dc2626" stroke-width="1.5" />
    <line x1="250" y1="80" x2="250" y2="100" stroke="#dc2626" stroke-width="1.5" />
    <line x1="750" y1="80" x2="750" y2="100" stroke="#dc2626" stroke-width="1.5" />
    <rect x="425" y="80" width="150" height="20" fill="#fff" />
    <text x="500" y="95" font-size="14" font-weight="bold" text-anchor="middle" fill="#dc2626">Lebar = ${lebar} m</text>

    <!-- DIMENSI FREBOARD -->
    <line x1="650" y1="225" x2="650" y2="340" stroke="#dc2626" stroke-width="1.5" />
    <line x1="640" y1="225" x2="660" y2="225" stroke="#dc2626" stroke-width="1.5" />
    <line x1="640" y1="340" x2="660" y2="340" stroke="#dc2626" stroke-width="1.5" />
    <rect x="660" y="270" width="90" height="30" fill="#fff" />
    <text x="670" y="285" font-size="12" font-weight="bold" fill="#dc2626">Freeboard</text>
    <text x="670" y="298" font-size="12" font-weight="bold" fill="#dc2626">= ${fb} cm</text>

    <!-- KETERANGAN -->
    <text x="120" y="230" font-size="12" font-weight="bold" fill="#333">TANGGUL</text>
    <line x1="150" y1="235" x2="200" y2="250" stroke="#333" stroke-width="1" />

    <text x="750" y="430" font-size="12" font-weight="bold" fill="#333">DASAR SALURAN</text>
    <line x1="700" y1="420" x2="600" y2="410" stroke="#333" stroke-width="1" />
    
  </svg>
  `;
};

function getSketsaDataUrl(isTiang, panjang, lebar, fb, saluran, desa, kab) {
  const svgString = SKETSA_SVG_TEMPLATE(isTiang, panjang, lebar, fb, saluran, desa, kab);
  // Encode SVG ke Base64 agar aman saat dicetak / dikirim ke GAS
  return "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgString)));
}

function updateSketsaUI() {
  const isTiang = getVal("tiangSaluran").includes("Ada Tiang");
  const panjang = getVal("panjangJembatan", "...");
  const lebar = getVal("lebarJembatan", "...");
  const fb = getVal("freeboard", "...");
  const saluran = getVal("namaSaluran", ".................");
  const desa = getVal("desaKec", "");
  const kab = getVal("kabupaten", "");

  const sketsaImg = document.getElementById("sketsaImg");
  if (sketsaImg) {
    sketsaImg.src = getSketsaDataUrl(isTiang, panjang, lebar, fb, saluran, desa, kab);
  }
}
