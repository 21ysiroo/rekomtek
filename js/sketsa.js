let modeSketsaSaatIni = 'tanpa_tiang';
let gambarUploadCustom = null;

const SKETSA_SVG_TEMPLATE = (isTiang, panjang, lebar, fb, saluran) => {
  return `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" width="100%" height="100%" style="background:#fff;">
    <text x="500" y="40" font-family="Arial, sans-serif" font-size="20" font-weight="bold" text-anchor="middle">POTONGAN MELINTANG JEMBATAN DAN SALURAN IRIGASI</text>
    <text x="500" y="65" font-family="Arial, sans-serif" font-size="16" font-weight="bold" text-anchor="middle">(SKETSA TEKNIS)</text>
    <text x="500" y="90" font-family="Arial, sans-serif" font-size="14" text-anchor="middle" fill="#333">Lokasi: ${saluran}</text>

    <path d="M 100 250 L 350 250 L 450 380 L 550 380 L 650 250 L 900 250" stroke="#000" stroke-width="2" fill="none" />
    
    <g stroke="#666" stroke-width="1" opacity="0.6">
      <line x1="120" y1="250" x2="100" y2="280" />
      <line x1="150" y1="250" x2="130" y2="280" />
      <line x1="180" y1="250" x2="160" y2="280" />
      <line x1="210" y1="250" x2="190" y2="280" />
      <line x1="240" y1="250" x2="220" y2="280" />
      <line x1="270" y1="250" x2="250" y2="280" />
      <line x1="300" y1="250" x2="280" y2="280" />
      <line x1="330" y1="250" x2="310" y2="280" />
    </g>
    <g stroke="#666" stroke-width="1" opacity="0.6">
      <line x1="680" y1="250" x2="660" y2="280" />
      <line x1="710" y1="250" x2="690" y2="280" />
      <line x1="740" y1="250" x2="720" y2="280" />
      <line x1="770" y1="250" x2="750" y2="280" />
      <line x1="800" y1="250" x2="780" y2="280" />
      <line x1="830" y1="250" x2="810" y2="280" />
      <line x1="860" y1="250" x2="840" y2="280" />
      <line x1="890" y1="250" x2="870" y2="280" />
    </g>

    <polygon points="430,320 570,320 550,380 450,380" fill="#dbeafe" opacity="0.8" />
    <line x1="430" y1="320" x2="570" y2="320" stroke="#3b82f6" stroke-width="2" />
    <text x="500" y="340" font-family="Arial" font-size="12" text-anchor="middle" fill="#1e3a8a">Muka Air Normal</text>

    <rect x="250" y="200" width="500" height="20" fill="#e5e7eb" stroke="#000" stroke-width="2" />
    <text x="500" y="215" font-family="Arial" font-size="10" text-anchor="middle" fill="#333">GELAGAR / DECK JEMBATAN</text>

    <line x1="250" y1="180" x2="750" y2="180" stroke="#000" stroke-width="2" />
    <line x1="250" y1="200" x2="250" y2="180" stroke="#000" stroke-width="2" />
    <line x1="750" y1="200" x2="750" y2="180" stroke="#000" stroke-width="2" />
    ${Array.from({length: 16}).map((_, i) => `<line x1="${250 + (i*31)}" y1="200" x2="${250 + (i*31)}" y2="180" stroke="#000" stroke-width="2" />`).join('')}

    ${isTiang ? `
    <rect x="485" y="220" width="30" height="100" fill="#9ca3af" stroke="#000" stroke-width="2" />
    <text x="500" y="270" font-family="Arial" font-size="10" text-anchor="middle" fill="#000" transform="rotate(-90 500 270)">TIANG PENYANGGA</text>
    ` : ''}

    <line x1="250" y1="130" x2="750" y2="130" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,2" />
    <line x1="250" y1="120" x2="250" y2="140" stroke="#dc2626" stroke-width="1.5" />
    <line x1="750" y1="120" x2="750" y2="140" stroke="#dc2626" stroke-width="1.5" />
    <rect x="420" y="120" width="160" height="20" fill="#fff" />
    <text x="500" y="135" font-family="Arial, sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#dc2626">Panjang = ${panjang} m</text>

    <line x1="300" y1="100" x2="700" y2="100" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,2" />
    <line x1="300" y1="90" x2="300" y2="110" stroke="#dc2626" stroke-width="1.5" />
    <line x1="700" y1="90" x2="700" y2="110" stroke="#dc2626" stroke-width="1.5" />
    <rect x="440" y="90" width="120" height="20" fill="#fff" />
    <text x="500" y="105" font-family="Arial, sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#dc2626">Lebar = ${lebar} m</text>

    <line x1="600" y1="220" x2="600" y2="320" stroke="#dc2626" stroke-width="1.5" />
    <line x1="590" y1="220" x2="610" y2="220" stroke="#dc2626" stroke-width="1.5" />
    <line x1="590" y1="320" x2="610" y2="320" stroke="#dc2626" stroke-width="1.5" />
    <rect x="610" y="260" width="100" height="20" fill="#fff" />
    <text x="615" y="275" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#dc2626">Freeboard</text>
    <text x="615" y="290" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#dc2626">= ${fb} cm</text>

    <text x="150" y="230" font-family="Arial, sans-serif" font-size="12" fill="#333">TANGGUL</text>
    <line x1="180" y1="235" x2="250" y2="245" stroke="#333" stroke-width="1" />
    
    <text x="700" y="380" font-family="Arial, sans-serif" font-size="12" fill="#333">DASAR SALURAN</text>
    <line x1="650" y1="375" x2="550" y2="375" stroke="#333" stroke-width="1" />
  </svg>
  `;
};

function getSketsaDataUrl(isTiang, panjang, lebar, fb, saluran) {
  const svgString = SKETSA_SVG_TEMPLATE(isTiang, panjang, lebar, fb, saluran);
  return "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgString)));
}

function updateSketsaUI() {
  const isTiang = getVal("tiangSaluran").includes("Ada Tiang");
  const panjang = getVal("panjangJembatan", "...");
  const lebar = getVal("lebarJembatan", "...");
  const fb = getVal("freeboard", "...");
  const saluran = getVal("namaSaluran", ".................");

  const sketsaImg = document.getElementById("sketsaImg");
  if (sketsaImg) {
    sketsaImg.src = getSketsaDataUrl(isTiang, panjang, lebar, fb, saluran);
  }
}
