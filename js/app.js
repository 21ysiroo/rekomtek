/* ================================================================
   KONFIGURASI & STATE GLOBAL
   ================================================================ */
const CONFIG = {
  GAS_WEB_APP_URL: "https://script.google.com/macros/s/AKfycbymT9Gm4rC_bBWXDogTi7pTNYxLq0qJpiD--RM30BSv6Ipo7mEvSPG7ADy03iFSD97q/exec",
  STORAGE_KEY: "rekomtek_bbws_v5",
  CHECKLIST_KEY: "rekomtek_bbws_checklist_v1",
  FIELD_IDS: [
    "kementerian", "ditjen", "namaBalai", "alamatKantor", "tanggalSurat",
    "daerahIrigasi", "namaSaluran", "desaKec", "kabupaten", "koordinat",
    "namaPemilik", "nikPemilik", "pekerjaanPemilik", "hpPemilik", "alamatPemilik",
    "namaPetugas", "nipPetugas", "jabatanAtasan", "namaSaksi", "ketSaksi",
    "material", "peruntukan", "tiangSaluran", "panjangJembatan", "lebarJembatan", "freeboard",
    "wmCatatan"
  ],
  PU_LOGO_SVG: `<svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block"><rect width="1000" height="1000" fill="#2B3E70"/><path d="M0 0 H165 V50 C340 50 465 175 465 350 C465 525 340 650 165 650 H0 Z" fill="#FFCA1A"/><path d="M550 0 H1000 V675 H950 C950 790 860 875 750 875 C640 875 550 790 550 675 Z" fill="#FFCA1A"/><path d="M52 1000 C52 862 164 750 301 750 C438 750 550 862 550 1000 Z" fill="#FFCA1A"/></svg>`
};

let currentTab = 0;
let rawPhotoDataUrl = "";
let fotoDataUrl = "";

/* ================================================================
   UTILS / FUNGSI BANTU
   ================================================================ */
function escapeHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function val(id, fallback = "........................................") {
  const el = document.getElementById(id);
  if (!el) return fallback;
  const v = el.value.trim();
  return v ? escapeHtml(v) : fallback;
}

function getVal(id, fallback = "...") {
  const el = document.getElementById(id);
  return (el && el.value.trim() !== "") ? el.value.trim() : fallback;
}

function formatTanggalIndo(dateStr) {
  if (!dateStr) return ".................... 2026";
  const bulan = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  return `${parseInt(parts[2], 10)} ${bulan[parseInt(parts[1], 10) - 1]} ${parts[0]}`;
}

function getNowStampText() {
  const now = new Date();
  const hari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"][now.getDay()];
  const tgl = String(now.getDate()).padStart(2, "0") + "/" + String(now.getMonth() + 1).padStart(2, "0") + "/" + now.getFullYear();
  const jam = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
  return { hari, tgl, jam, full: `${hari}, ${tgl} • ${jam} WIB` };
}

function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text || "").split(" ");
  const lines = [];
  let current = "";
  for (let i = 0; i < words.length; i++) {
    const testLine = current ? current + " " + words[i] : words[i];
    if (ctx.measureText(testLine).width > maxWidth && current) {
      lines.push(current); current = words[i];
    } else { current = testLine; }
  }
  if (current) lines.push(current);
  return lines;
}

function showToast(msg) {
  const t = document.getElementById('toast');
  const msgEl = document.getElementById('toast-msg');
  if (!t || !msgEl) return;
  msgEl.textContent = msg;
  t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove('show'), 2300);
}

/* ================================================================
   LOCAL STORAGE & CHECKLIST
   ================================================================ */
function saveToLocal() {
  const data = {};
  CONFIG.FIELD_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) data[id] = el.value;
  });
  try { localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
}

function loadFromLocal() {
  try {
    const raw = localStorage.getItem(CONFIG.STORAGE_KEY);
    if (!raw) { document.getElementById('tanggalSurat').valueAsDate = new Date(); return; }
    const data = JSON.parse(raw);
    CONFIG.FIELD_IDS.forEach(id => {
      const el = document.getElementById(id);
      if (el && data[id] !== undefined) el.value = data[id];
    });
  } catch (e) { document.getElementById('tanggalSurat').valueAsDate = new Date(); }
}

function loadChecklist() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(CONFIG.CHECKLIST_KEY) || "{}"); } catch (e) {}
  document.querySelectorAll('.check-item').forEach(item => {
    const key = item.dataset.chk;
    const cb = item.querySelector('input[type="checkbox"]');
    const checked = Boolean(saved[key]);
    cb.checked = checked;
    item.classList.toggle('checked', checked);
  });
  updateChecklistCounter();
}

function toggleChecklist(cb) {
  const item = cb.closest('.check-item');
  if (item) item.classList.toggle('checked', cb.checked);
  const state = {};
  document.querySelectorAll('.check-item').forEach(row => {
    state[row.dataset.chk] = row.querySelector('input[type="checkbox"]').checked;
  });
  try { localStorage.setItem(CONFIG.CHECKLIST_KEY, JSON.stringify(state)); } catch (e) {}
  updateChecklistCounter();
}

function updateChecklistCounter() {
  const all = document.querySelectorAll('.check-item input[type="checkbox"]');
  const done = Array.from(all).filter(c => c.checked).length;
  const counter = document.getElementById('checklist-counter');
  if (counter) counter.textContent = `${done} / ${all.length} Selesai`;
}

function resetChecklist() {
  localStorage.removeItem(CONFIG.CHECKLIST_KEY);
  loadChecklist();
  showToast("Checklist direset");
}

/* ================================================================
   LOGIKA APLIKASI (NAVIGASI, EVALUASI, GPS)
   ================================================================ */
function onDataChange() {
  saveToLocal();
  if (currentTab === 3) renderDocs();
}

function switchTab(idx) {
  currentTab = idx;
  document.querySelectorAll('.page').forEach((p, i) => p.classList.toggle('hidden', i !== idx));
  document.querySelectorAll('.ios-tab').forEach(t => t.classList.toggle('active', parseInt(t.dataset.tab) === idx));
  
  // Update Progress Bar (Hanya manipulasi lebar, warna diurus CSS)
  for (let i = 0; i < 5; i++) {
    const pill = document.getElementById(`pill-${i}`);
    if (!pill) continue;
    
    if (i < idx) {
      pill.style.width = "100%";
      pill.style.opacity = "1";
    } else if (i === idx) {
      pill.style.width = "50%"; // Sedang di sini (setengah berjalan)
      pill.style.opacity = "1";
    } else {
      pill.style.width = "0%";
      pill.style.opacity = "0.5";
    }
  }
  
  window.scrollTo({ top: 0, behavior: 'smooth' });
  
  if (idx === 3) {
    document.getElementById('print-area').classList.remove('hidden');
    renderDocs();
  } else {
    document.getElementById('print-area').classList.add('hidden');
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function evaluasiTeknis() {
  const tiang = document.getElementById('tiangSaluran').value;
  const fb = parseFloat(document.getElementById('freeboard').value || 0);
  const box = document.getElementById('eval-box');
  const title = document.getElementById('eval-title');
  const text = document.getElementById('eval-text');
  const icon = document.getElementById('eval-icon');

  if (tiang.includes("Ada Tiang") || (fb > 0 && fb < 30)) {
    box.className = "eval-box warn";
    icon.setAttribute("data-lucide", "alert-triangle");
    title.textContent = "Peringatan Teknis: Perlu Modifikasi";
    text.textContent = "Terdapat tiang di badan saluran atau freeboard < 30 cm. Pemilik wajib menandatangani pernyataan kesanggupan pembongkaran/peninggian.";
  } else {
    box.className = "eval-box ok";
    icon.setAttribute("data-lucide", "check-circle-2");
    title.textContent = "Status Teknis: Memenuhi Kriteria Dasar";
    text.textContent = "Konstruksi bentang penuh tanpa tiang di badan saluran dan ruang bebas aliran memadai.";
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function ambilGPS() {
  if (!navigator.geolocation) { showToast("Perangkat tidak mendukung GPS"); return; }
  showToast("Mencari koordinat satelit...");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      document.getElementById('koordinat').value = `${pos.coords.latitude.toFixed(6)}, ${pos.coords.longitude.toFixed(6)}`;
      onDataChange();
      showToast("Koordinat GPS berhasil diisi");
    },
    () => showToast("Izin lokasi ditolak / GPS tidak aktif"),
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

function openActionSheet() { document.getElementById('action-sheet').classList.remove('hidden'); }
function closeActionSheet(event) {
  if (event && event.target !== event.currentTarget) return;
  document.getElementById('action-sheet').classList.add('hidden');
}

function isiContohData() {
  document.getElementById('daerahIrigasi').value = "D.I. Mrican Kanan";
  document.getElementById('namaSaluran').value = "Saluran Sekunder Warujayeng (Patok HM 12+50)";
  document.getElementById('desaKec').value = "Desa Tanjunganom, Kec. Tanjunganom";
  document.getElementById('kabupaten').value = "Kabupaten Nganjuk";
  document.getElementById('koordinat').value = "-7.601250, 112.010480";
  document.getElementById('namaPemilik').value = "Ahmad Fauzi";
  document.getElementById('nikPemilik').value = "3518081205800003";
  document.getElementById('pekerjaanPemilik').value = "Wiraswasta";
  document.getElementById('hpPemilik').value = "081234567890";
  document.getElementById('alamatPemilik').value = "Dusun Krajan RT 02 RW 01, Desa Tanjunganom";
  document.getElementById('namaPetugas').value = "Agus Setiawan, S.T.";
  document.getElementById('nipPetugas').value = "19860415 201503 1 004";
  document.getElementById('namaSaksi').value = "Budi Santoso";
  document.getElementById('ketSaksi').value = "Kepala Dusun Krajan • No. HP 081345678910";
  document.getElementById('panjangJembatan').value = "5.5";
  document.getElementById('lebarJembatan').value = "3.0";
  document.getElementById('freeboard').value = "45";
  document.getElementById('wmCatatan').value = "OPIII SP 444 • Pemeriksaan Lapangan";
  evaluasiTeknis();
  onDataChange();
  showToast("Data contoh berhasil diisi");
}

function resetFormData() {
  localStorage.removeItem(CONFIG.STORAGE_KEY);
  const keepDefaults = ["kementerian", "ditjen", "namaBalai", "alamatKantor", "jabatanAtasan"];
  CONFIG.FIELD_IDS.forEach(id => {
    if (!keepDefaults.includes(id)) {
      const el = document.getElementById(id);
      if (el) el.value = "";
    }
  });
  document.getElementById('tanggalSurat').valueAsDate = new Date();
  rawPhotoDataUrl = "";
  fotoDataUrl = "";
  updatePhotoPreviewUI();
  evaluasiTeknis();
  onDataChange();
  if (typeof lucide !== 'undefined') lucide.createIcons();
  showToast("Formulir berhasil direset");
}

/* ================================================================
   PHOTO & WATERMARK
   ================================================================ */
function applyWatermarkToPhoto(base64Img) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = function () {
      const maxSide = 1280;
      let w = img.width, h = img.height;
      if (w > maxSide || h > maxSide) {
        if (w >= h) { h = Math.round((h * maxSide) / w); w = maxSide; }
        else { w = Math.round((w * maxSide) / h); h = maxSide; }
      }
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);

      const balaiText = getVal("namaBalai", "BBWS BRANTAS").toUpperCase();
      const salText = getVal("namaSaluran", "");
      const desaText = getVal("desaKec", "");
      const kabText = getVal("kabupaten", "");
      const gpsText = getVal("koordinat", "Koordinat belum diambil");
      const wmCatatan = getVal("wmCatatan", "");
      const stamp = getNowStampText();

      ctx.save();
      ctx.translate(w * 0.5, h * 0.5);
      ctx.rotate(-0.42);
      ctx.font = `700 ${Math.max(18, Math.round(w * 0.028))}px Arial, sans-serif`;
      ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const diagLabel = `${balaiText} • ${stamp.tgl} ${stamp.jam}`;
      for (let row = -3; row <= 3; row++) {
        ctx.fillText(diagLabel, 0, row * Math.max(65, Math.round(h * 0.14)));
      }
      ctx.restore();

      const logoSize = Math.max(54, Math.min(104, Math.round(Math.min(w, h) * 0.11)));
      const pad = Math.max(14, Math.round(Math.min(w, h) * 0.022));
      const logoSvgWithSize = CONFIG.PU_LOGO_SVG.replace('style="width:100%;height:100%;display:block"', `width="${logoSize}" height="${logoSize}"`);
      const logoImg = new Image();
      logoImg.onload = function () {
        ctx.save();
        ctx.shadowColor = "rgba(0,0,0,0.45)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2;
        ctx.drawImage(logoImg, w - logoSize - pad, pad, logoSize, logoSize);
        ctx.restore();

        const badgeH = Math.max(20, Math.round(logoSize * 0.28));
        const badgeW = Math.min(w - pad * 2, Math.max(logoSize, Math.round(w * 0.24)));
        const badgeX = w - badgeW - pad;
        const badgeY = pad + logoSize + 6;
        ctx.fillStyle = "rgba(43, 62, 112, 0.88)";
        ctx.fillRect(badgeX, badgeY, badgeW, badgeH);
        ctx.fillStyle = "#FFCA1A";
        ctx.font = `700 ${Math.max(10, Math.round(badgeH * 0.56))}px Arial, sans-serif`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("DOKUMENTASI RESMI", badgeX + badgeW / 2, badgeY + badgeH / 2 + 0.5);

        const lines = [];
        const headerInfo = wmCatatan ? `${wmCatatan}  |  ${stamp.full}` : `${balaiText}  |  ${stamp.full}`;
        lines.push({ text: headerInfo, bold: true, color: "#FFCA1A", size: Math.max(13, Math.round(w * 0.019)) });
        const lokasiGabung = [salText, desaText, kabText].filter(Boolean).join(", ");
        if (lokasiGabung) lines.push({ text: lokasiGabung, bold: false, color: "#FFFFFF", size: Math.max(12, Math.round(w * 0.017)) });
        lines.push({ text: `GPS: ${gpsText}`, bold: false, color: "#E5E7EB", size: Math.max(11.5, Math.round(w * 0.016)) });

        const boxMargin = pad;
        const boxWidth = w - boxMargin * 2;
        const innerPadX = Math.max(10, Math.round(w * 0.016));
        const innerPadY = Math.max(8, Math.round(h * 0.014));

        const wrappedLines = [];
        lines.forEach(item => {
          ctx.font = `${item.bold ? "700" : "500"} ${item.size}px Arial, sans-serif`;
          const subLines = wrapCanvasText(ctx, item.text, boxWidth - innerPadX * 2);
          subLines.forEach(sl => wrappedLines.push({ ...item, text: sl }));
        });

        const lineHeight = Math.round(lines[0].size * 1.32);
        const boxHeight = wrappedLines.length * lineHeight + innerPadY * 2;
        const boxX = boxMargin;
        const boxY = h - boxHeight - boxMargin;

        ctx.fillStyle = "rgba(17, 24, 39, 0.78)";
        ctx.fillRect(boxX, boxY, boxWidth, boxHeight);
        ctx.fillStyle = "#FFCA1A";
        ctx.fillRect(boxX, boxY, Math.max(4, Math.round(w * 0.006)), boxHeight);

        ctx.textAlign = "left"; ctx.textBaseline = "top";
        let cursorY = boxY + innerPadY;
        wrappedLines.forEach(wl => {
          ctx.font = `${wl.bold ? "700" : "500"} ${wl.size}px Arial, sans-serif`;
          ctx.fillStyle = wl.color;
          ctx.fillText(wl.text, boxX + innerPadX + 4, cursorY);
          cursorY += lineHeight;
        });
        resolve(canvas.toDataURL("image/jpeg", 0.86));
      };
      logoImg.onerror = function () { resolve(canvas.toDataURL("image/jpeg", 0.86)); };
      logoImg.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(logoSvgWithSize);
    };
    img.onerror = function () { resolve(base64Img); };
    img.src = base64Img;
  });
}

function updatePhotoPreviewUI() {
  const preview = document.getElementById('photo-preview');
  if (!preview) return;
  if (fotoDataUrl) {
    preview.classList.add('has-img');
    preview.innerHTML = `<img src="${fotoDataUrl}" alt="Foto Lapangan Ber-Watermark" />`;
  } else {
    preview.classList.remove('has-img');
    preview.innerHTML = `<div class="text-center p-5 text-[#8E8E93] text-[13px]"><i data-lucide="image-plus" style="width:36px;height:36px;margin:0 auto 8px;display:block;opacity:0.5"></i>Belum ada foto lapangan dipilih</div>`;
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
}

function handleFoto(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async function(e) {
    rawPhotoDataUrl = e.target.result;
    fotoDataUrl = await applyWatermarkToPhoto(rawPhotoDataUrl);
    updatePhotoPreviewUI();
    if (currentTab === 3) renderDocs();
    showToast("Foto diberi watermark otomatis");
  };
  reader.readAsDataURL(file);
}

function refreshWatermarkIfExists() {
  saveToLocal();
  if (rawPhotoDataUrl) {
    applyWatermarkToPhoto(rawPhotoDataUrl).then(watermarked => {
      fotoDataUrl = watermarked;
      updatePhotoPreviewUI();
      if (currentTab === 3) renderDocs();
    });
  }
}

/* ================================================================
   SKETSA SVG GENERATOR
   ================================================================ */
let modeSketsaSaatIni = 'tanpa_tiang';

const SKETSA_SVG_TEMPLATE = (isTiang, panjang, lebar, fb, saluran, desa, kab) => {
  // Helper untuk membuat arsiran tanah (hatching)
  const createHatching = (x, y, width, height, step = 12) => {
    let lines = '';
    for (let i = -height; i < width; i += step) {
      lines += `<line x1="${x + i}" y1="${y}" x2="${x + i + height}" y2="${y + height}" stroke="#64748b" stroke-width="0.8" opacity="0.6" />`;
    }
    return `<g>${lines}</g>`;
  };

  return `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 550" width="100%" height="100%" style="background:#fff; font-family:Arial, Helvetica, sans-serif;">
    
    <!-- JUDUL & INFO -->
    <text x="500" y="35" font-size="20" font-weight="bold" text-anchor="middle" fill="#0f172a">POTONGAN MELINTANG JEMBATAN DAN SALURAN IRIGASI</text>
    <text x="500" y="60" font-size="13" text-anchor="middle" fill="#475569">Lokasi: ${saluran}, ${desa}, ${kab}</text>
    <line x1="100" y1="75" x2="900" y2="75" stroke="#0f172a" stroke-width="1.5" />

    <!-- GARIS TANAH & SALURAN TRAPESIUM -->
    <!-- Garis tanah kiri -->
    <path d="M 50 220 L 300 220 L 400 420 L 600 420 L 700 220 L 950 220" stroke="#0f172a" stroke-width="2.5" fill="none" />
    
    <!-- ARSIRAN TANAH KIRI & KANAN -->
    ${createHatching(50, 220, 250, 40, 15)}
    ${createHatching(700, 220, 250, 40, 15)}
    
    <!-- ARSIRAN DASAR SALURAN -->
    <path d="M 400 420 L 600 420" stroke="#0f172a" stroke-width="2.5" />
    ${createHatching(400, 420, 200, 25, 15)}

    <!-- AIR -->
    <polygon points="370,340 630,340 590,420 410,420" fill="#bae6fd" opacity="0.5" />
    <line x1="370" y1="340" x2="630" y2="340" stroke="#0284c7" stroke-width="2" stroke-dasharray="10,5" />
    <text x="500" y="370" font-size="12" text-anchor="middle" fill="#0369a1" font-weight="bold">MUKA AIR NORMAL</text>

    <!-- JEMBATAN (DECK) -->
    <rect x="200" y="180" width="600" height="30" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.5" />
    <text x="500" y="200" font-size="12" text-anchor="middle" fill="#0f172a" font-weight="bold">GELAGAR / DECK JEMBATAN</text>

    <!-- RAILING JEMBATAN -->
    <line x1="200" y1="150" x2="800" y2="150" stroke="#0f172a" stroke-width="2" />
    <line x1="200" y1="180" x2="200" y2="150" stroke="#0f172a" stroke-width="2" />
    <line x1="800" y1="180" x2="800" y2="150" stroke="#0f172a" stroke-width="2" />
    ${Array.from({length: 20}).map((_, i) => `<line x1="${200 + (i*31.5)}" y1="180" x2="${200 + (i*31.5)}" y2="150" stroke="#0f172a" stroke-width="1.5" />`).join('')}

    <!-- TIANG PENYANGGA (JIKA ADA) -->
    ${isTiang ? `
    <rect x="475" y="210" width="50" height="210" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5" />
    <line x1="475" y1="230" x2="525" y2="230" stroke="#0f172a" stroke-width="1.5" />
    <line x1="475" y1="400" x2="525" y2="400" stroke="#0f172a" stroke-width="1.5" />
    <text x="500" y="330" font-size="12" text-anchor="middle" fill="#0f172a" font-weight="bold" transform="rotate(-90 500 330)">TIANG PENYANGGA</text>
    ` : ''}

    <!-- DIMENSI PANJANG BENTANG -->
    <line x1="200" y1="110" x2="800" y2="110" stroke="#dc2626" stroke-width="1.5" />
    <line x1="200" y1="100" x2="200" y2="120" stroke="#dc2626" stroke-width="1.5" />
    <line x1="800" y1="100" x2="800" y2="120" stroke="#dc2626" stroke-width="1.5" />
    <rect x="400" y="100" width="200" height="20" fill="#fff" />
    <text x="500" y="115" font-size="14" font-weight="bold" text-anchor="middle" fill="#dc2626">Panjang = ${panjang} m</text>

    <!-- DIMENSI LEBAR JEMBATAN -->
    <line x1="250" y1="80" x2="750" y2="80" stroke="#dc2626" stroke-width="1.5" />
    <line x1="250" y1="70" x2="250" y2="90" stroke="#dc2626" stroke-width="1.5" />
    <line x1="750" y1="70" x2="750" y2="90" stroke="#dc2626" stroke-width="1.5" />
    <rect x="425" y="70" width="150" height="20" fill="#fff" />
    <text x="500" y="85" font-size="14" font-weight="bold" text-anchor="middle" fill="#dc2626">Lebar = ${lebar} m</text>

    <!-- DIMENSI FREBOARD -->
    <line x1="650" y1="210" x2="650" y2="340" stroke="#dc2626" stroke-width="1.5" />
    <line x1="640" y1="210" x2="660" y2="210" stroke="#dc2626" stroke-width="1.5" />
    <line x1="640" y1="340" x2="660" y2="340" stroke="#dc2626" stroke-width="1.5" />
    <rect x="660" y="260" width="100" height="30" fill="#fff" />
    <text x="665" y="275" font-size="12" font-weight="bold" fill="#dc2626">Freeboard</text>
    <text x="665" y="290" font-size="12" font-weight="bold" fill="#dc2626">= ${fb} cm</text>

    <!-- KETERANGAN TANGGUL & DASAR -->
    <text x="120" y="205" font-size="12" font-weight="bold" fill="#0f172a">TANGGUL</text>
    <line x1="150" y1="210" x2="200" y2="220" stroke="#0f172a" stroke-width="1.5" />

    <text x="720" y="450" font-size="12" font-weight="bold" fill="#0f172a">DASAR SALURAN</text>
    <line x1="680" y1="440" x2="600" y2="425" stroke="#0f172a" stroke-width="1.5" />

    <!-- SKALA & KETERANGAN GAMBAR -->
    <text x="950" y="530" font-size="11" text-anchor="end" fill="#475569">Skala: Tanpa Skala</text>
    <text x="50" y="530" font-size="11" fill="#475569">Sumber: Hasil Pengukuran Lapangan</text>

  </svg>`;
};

function getSketsaDataUrl(isTiang, panjang, lebar, fb, saluran, desa, kab) {
  const svgString = SKETSA_SVG_TEMPLATE(isTiang, panjang, lebar, fb, saluran, desa, kab);
  // Encode SVG ke Base64 untuk menghindari masalah CORS & agar bisa dicetak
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

/* ================================================================
   DOCUMENT GENERATOR
   ================================================================ */
function getKopSurat() {
  return `<div class="kop-surat-wrap">
    <div class="kop-surat-inner">
      <div class="kop-logo-box">${CONFIG.PU_LOGO_SVG}</div>
      <div class="kop-text-box">
        <div class="kop-line-1">${val('kementerian')}</div>
        <div class="kop-line-2">${val('ditjen')}</div>
        <div class="kop-line-3">${val('namaBalai')}</div>
        <div class="kop-line-4">${val('alamatKantor')}</div>
      </div>
    </div>
  </div>`;
}

function renderDocs() {
  const tgl = formatTanggalIndo(document.getElementById('tanggalSurat').value);
  const di = val('daerahIrigasi'), sal = val('namaSaluran'), desa = val('desaKec'), kab = val('kabupaten'), gps = val('koordinat');
  const pemilik = val('namaPemilik'), nik = val('nikPemilik'), kerja = val('pekerjaanPemilik'), hp = val('hpPemilik'), alamat = val('alamatPemilik');
  const petugas = val('namaPetugas');
  const nipRaw = (document.getElementById('nipPetugas')?.value || '').trim();
  const nip = nipRaw ? escapeHtml(nipRaw) : '';
  const atasan = val('jabatanAtasan'), saksi = val('namaSaksi');
  const ketSaksiRaw = (document.getElementById('ketSaksi')?.value || '').trim();
  const ketSaksi = ketSaksiRaw ? escapeHtml(ketSaksiRaw) : '';
  const nipLineBap = nip ? `<br/>${nip}` : '';
  const nipLineNota = nip ? `<br/>${nip}` : '';
  const saksiKetLine = ketSaksi ? `<br/><span style="font-size:9pt">${ketSaksi}</span>` : '';
  const mat = val('material'), peruntukan = val('peruntukan'), tiang = val('tiangSaluran');
  const pjg = val('panjangJembatan','...'), lbr = val('lebarJembatan','...'), fb = val('freeboard','...');
  const fotoHtml = fotoDataUrl
    ? `<div style="text-align:center"><img src="${fotoDataUrl}" style="max-height:260px;max-width:100%;border:1px solid #333" /></div>`
    : `<div style="height:140px;border:1px dashed #666;display:flex;align-items:center;justify-content:center;color:#666;font-size:10pt">[Tempelkan Foto Kondisi Jembatan]</div>`;

  const html = `
    <!-- 1. BAP -->
    <div class="doc-item" id="doc-bap">
      <div class="doc-badge-label">1. Berita Acara Pemeriksaan (BAP)</div>
      ${getKopSurat()}
      <div style="text-align:center;margin:12px 0"><b>BERITA ACARA PEMERIKSAAN LAPANGAN</b><br/>PEMANFAATAN BAGIAN-BAGIAN JARINGAN IRIGASI / SUMBER DAYA AIR</div>
      <p style="margin-bottom:8px">Pada hari ini tanggal <b>${tgl}</b>, kami yang bertanda tangan di bawah ini selaku petugas lapangan dari <b>${val('namaBalai')}</b> - ${val('ditjen')} telah melaksanakan pemeriksaan lapangan atas bangunan jembatan di atas saluran irigasi dengan rincian sebagai berikut:</p>
      <table class="doc-table">
        <tr><td>1. Daerah Irigasi (D.I.)</td><td>:</td><td>${di}</td></tr>
        <tr><td>2. Nama Saluran / Patok HM</td><td>:</td><td>${sal}</td></tr>
        <tr><td>3. Lokasi Administrasi</td><td>:</td><td>${desa}, ${kab}</td></tr>
        <tr><td>4. Titik Koordinat (GPS)</td><td>:</td><td>${gps}</td></tr>
        <tr><td>5. Nama Pemilik Bangunan</td><td>:</td><td><b>${pemilik}</b> (NIK: ${nik})</td></tr>
        <tr><td>6. Alamat / No. HP Pemilik</td><td>:</td><td>${alamat} (${hp})</td></tr>
        <tr><td>7. Konstruksi & Dimensi</td><td>:</td><td>${mat} | Ukuran: ${pjg} m x ${lbr} m</td></tr>
        <tr><td>8. Kondisi Terhadap Aliran</td><td>:</td><td>${tiang}, Freeboard ± ${fb} cm</td></tr>
        <tr><td>9. Peruntukan Jembatan</td><td>:</td><td>${peruntukan}</td></tr>
      </table>
      <p style="margin:8px 0 4px"><b>Hasil Pemeriksaan dan Kesepakatan Lapangan:</b></p>
      <ol style="padding-left:20px;margin:0">
        <li>Bangunan jembatan didirikan di atas jaringan irigasi kewenangan Pemerintah Pusat sebelum diterbitkannya Izin Pengusahaan / Penggunaan Sumber Daya Air (Rekomtek).</li>
        <li>Petugas lapangan telah memberikan sosialisasi persuasif mengenai ketentuan garis sempadan serta mekanisme pengurusan izin resmi.</li>
        <li>Pemilik bangunan bersikap kooperatif dan bersedia mengajukan permohonan Rekomtek serta mematuhi seluruh hasil evaluasi teknis.</li>
      </ol>
      
      <!-- Blok Tanda Tangan -->
      <div class="ttd-block" style="margin-top:24px;display:flex;justify-content:space-between;gap:8px;font-size:10pt">
        <div style="text-align:center;flex:1">Pemilik / Penanggung Jawab<br/><br/><br/><br/>(<b>${pemilik}</b>)</div>
        <div style="text-align:center;flex:1">Petugas Lapangan<br/><br/><br/><br/>(<b>${petugas}</b>)${nipLineBap}</div>
        <div style="text-align:center;flex:1">Mengetahui / Saksi<br/><br/><br/><br/>(<b>${saksi}</b>)${saksiKetLine}</div>
      </div>
    </div>

    <!-- 2. Surat Pernyataan -->
    <div class="doc-item" id="doc-pernyataan">
      <div class="doc-badge-label">2. Surat Pernyataan Kesanggupan</div>
      ${getKopSurat()}
      <div style="text-align:center;margin:12px 0"><b>SURAT PERNYATAAN KESANGGUPAN</b></div>
      <p style="margin-bottom:6px">Saya yang bertanda tangan di bawah ini:</p>
      <table class="doc-table">
        <tr><td>Nama Lengkap</td><td>:</td><td><b>${pemilik}</b></td></tr>
        <tr><td>NIK</td><td>:</td><td>${nik}</td></tr>
        <tr><td>Pekerjaan</td><td>:</td><td>${kerja}</td></tr>
        <tr><td>Alamat</td><td>:</td><td>${alamat}</td></tr>
        <tr><td>Nomor Telepon/HP</td><td>:</td><td>${hp}</td></tr>
      </table>
      <p style="margin:8px 0">Selaku pemilik/penanggung jawab bangunan jembatan (${mat}, ukuran ${pjg} m x ${lbr} m) yang berlokasi di atas <b>${sal}</b>, <b>${di}</b>, ${desa}, ${kab} (Koordinat: ${gps}), dengan ini menyatakan dengan sesungguhnya bahwa:</p>
      <ol style="padding-left:20px;margin:0">
        <li>Saya mengakui bahwa pembangunan jembatan dilaksanakan sebelum terbitnya Rekomendasi Teknis (Rekomtek) dan Izin Penggunaan Sumber Daya Air.</li>
        <li>Saya bersedia segera mengajukan permohonan Rekomtek dan perizinan resmi kepada Kepala ${val('namaBalai')}.</li>
        <li>Saya sanggup mematuhi seluruh hasil kajian tim teknis, termasuk modifikasi, peninggian lantai jembatan, atau pembongkaran tiang atas biaya sendiri.</li>
        <li>Saya bertanggung jawab penuh atas biaya perbaikan apabila terjadi kerusakan saluran/tanggul irigasi akibat keberadaan jembatan.</li>
        <li>Saya bersedia membongkar bangunan secara sukarela tanpa menuntut ganti rugi apabila lahan dibutuhkan pemerintah.</li>
      </ol>
      
      <!-- Blok Tanda Tangan -->
      <div class="ttd-block" style="margin-top:24px;display:flex;justify-content:flex-end">
        <div style="text-align:center;width:210px">
          ${kab}, ${tgl}<br/>Yang Membuat Pernyataan,<br/><br/><span style="font-size:8.5pt;color:#555">[Meterai Rp10.000]</span><br/><br/>(<b>${pemilik}</b>)
        </div>
      </div>
    </div>

    <!-- 3. Surat Permohonan -->
    <div class="doc-item" id="doc-permohonan">
      <div class="doc-badge-label">3. Surat Permohonan Rekomtek</div>
      ${getKopSurat()}
      <table class="doc-table" style="margin:8px 0">
        <tr><td style="width:20%">Perihal</td><td>:</td><td><b>Permohonan Rekomendasi Teknis (Rekomtek)</b><br/>Penggunaan Bagian Jaringan Irigasi (Jembatan)</td></tr>
        <tr><td>Lampiran</td><td>:</td><td>1 (satu) berkas</td></tr>
      </table>
      <p style="margin:8px 0">Kepada Yth.<br/>Kepala ${val('namaBalai')}<br/>${val('ditjen')}<br/>di - Surabaya</p>
      <p style="margin-bottom:6px">Dengan hormat,</p>
      <p style="margin-bottom:8px">Yang bertanda tangan di bawah ini, saya <b>${pemilik}</b> (NIK: ${nik}), bertempat tinggal di ${alamat}, dengan ini mengajukan permohonan penerbitan Rekomtek untuk bangunan jembatan yang telah terbangun di atas jaringan irigasi:</p>
      <table class="doc-table">
        <tr><td>1. Daerah Irigasi (D.I.)</td><td>:</td><td>${di}</td></tr>
        <tr><td>2. Nama Saluran / Patok HM</td><td>:</td><td>${sal}</td></tr>
        <tr><td>3. Lokasi Administrasi</td><td>:</td><td>${desa}, ${kab}</td></tr>
        <tr><td>4. Titik Koordinat GPS</td><td>:</td><td>${gps}</td></tr>
        <tr><td>5. Dimensi & Konstruksi</td><td>:</td><td>${mat} (${pjg} m x ${lbr} m)</td></tr>
        <tr><td>6. Peruntukan Jembatan</td><td>:</td><td>${peruntukan}</td></tr>
      </table>
      <p style="margin:8px 0 4px">Sebagai bahan pertimbangan, bersama ini kami lampirkan:</p>
      <ol style="padding-left:20px;margin:0">
        <li>Fotokopi KTP dan KK Pemohon;</li>
        <li>Fotokopi Bukti Kepemilikan Lahan;</li>
        <li>Surat Keterangan dari Kepala Desa/Lurah;</li>
        <li>Surat Pernyataan Kesanggupan bermeterai;</li>
        <li>Sketsa ukuran dan dokumentasi foto;</li>
        <li>Berita Acara Pemeriksaan Lapangan (BAP).</li>
      </ol>
      <p style="margin-top:8px">Demikian permohonan ini kami ajukan. Atas perhatian Bapak/Ibu, kami ucapkan terima kasih.</p>
      
      <!-- Blok Tanda Tangan -->
      <div class="ttd-block" style="margin-top:24px;display:flex;justify-content:flex-end">
        <div style="text-align:center;width:210px">
          ${kab}, ${tgl}<br/>Hormat saya,<br/>Pemohon,<br/><br/><br/>(<b>${pemilik}</b>)
        </div>
      </div>
    </div>

    <!-- 4. Nota Dinas -->
    <div class="doc-item" id="doc-nota">
      <div class="doc-badge-label">4. Nota Dinas Laporan</div>
      ${getKopSurat()}
      <div style="text-align:center;margin:12px 0"><b>NOTA DINAS / LAPORAN PEMERIKSAAN LAPANGAN</b></div>
      <table class="doc-table">
        <tr><td style="width:24%">Kepada Yth.</td><td>:</td><td>${atasan}</td></tr>
        <tr><td>Dari</td><td>:</td><td>${petugas} (Petugas Lapangan)</td></tr>
        <tr><td>Tanggal</td><td>:</td><td>${tgl}</td></tr>
        <tr><td>Sifat</td><td>:</td><td>Penting</td></tr>
        <tr><td>Lampiran</td><td>:</td><td>1 (satu) berkas</td></tr>
        <tr><td>Hal</td><td>:</td><td>Laporan Temuan Jembatan Tanpa Izin di ${sal} (${di})</td></tr>
      </table>
      <p style="margin:8px 0">Dengan hormat, bersama ini kami laporkan hasil inspeksi lapangan pada tanggal ${tgl} terkait keberadaan bangunan jembatan tanpa izin di wilayah kerja ${val('namaBalai')}:</p>
      <ol style="padding-left:20px;margin:0">
        <li><b>Lokasi & Identitas:</b> Jembatan terletak di <b>${sal}</b>, <b>${di}</b>, ${desa}, ${kab} (Koordinat: ${gps}), dibangun oleh Sdr. <b>${pemilik}</b> (${alamat}).</li>
        <li><b>Kondisi Teknis:</b> Konstruksi berupa ${mat} berukuran ${pjg} m x ${lbr} m untuk ${peruntukan}. Kondisi: ${tiang} dengan freeboard ± ${fb} cm.</li>
        <li><b>Langkah Penanganan:</b> Kami bersama saksi (${saksi}${ketSaksi ? ' - ' + ketSaksi : ''}) telah melakukan sosialisasi persuasif. Pemilik kooperatif dan telah menandatangani BAP serta Surat Pernyataan Kesanggupan bermeterai.</li>
      </ol>
      <p style="margin-top:8px">Mohon arahan dan tindak lanjut peninjauan oleh Tim Rekomtek ${val('namaBalai')}. Terima kasih.</p>
      
      <!-- Blok Tanda Tangan -->
      <div class="ttd-block" style="margin-top:24px;display:flex;justify-content:flex-end">
        <div style="text-align:center;width:210px">
          Petugas Lapangan,<br/><br/><br/><br/>(<b>${petugas}</b>)${nipLineNota}
        </div>
      </div>
    </div>

    <!-- 5. Lampiran -->
    <div class="doc-item" id="doc-lampiran">
      <div class="doc-badge-label">5. Lampiran Sketsa & Foto</div>
      ${getKopSurat()}
      <div style="text-align:center;margin:12px 0"><b>LAMPIRAN SKETSA & DOKUMENTASI LAPANGAN</b></div>
      <p style="margin-bottom:6px"><b>A. POTONGAN MELINTANG SALURAN & KONSTRUKSI JEMBATAN</b></p>
      <div class="sketsa-container">
        <img id="sketsaImg" class="sketsa-img" alt="Sketsa Teknis" />
      </div>
      <p style="margin-bottom:6px;margin-top:14px"><b>B. DOKUMENTASI FOTO KONDISI JEMBATAN (BER-WATERMARK)</b></p>
      ${fotoHtml}
      <p style="margin-top:10px;font-size:9.5pt">Lokasi: ${desa}, ${kab} | Koordinat: ${gps} | Tanggal: ${tgl}</p>
    </div>
  `;

  document.getElementById('rendered-documents').innerHTML = html;
  updateSketsaUI();
}

function filterDoc(id, el) {
  document.querySelectorAll('.ios-seg').forEach(s => s.classList.remove('active'));
  if (el) el.classList.add('active');
  document.querySelectorAll('.doc-item').forEach(d => {
    if (id === 'all' || d.id === id) d.classList.remove('hidden');
    else d.classList.add('hidden');
  });
}

function buildPrintableHtmlForPdf() {
  const container = document.getElementById("rendered-documents");
  if (!container.innerHTML.trim()) renderDocs();
  const clone = container.cloneNode(true);

  // Hapus elemen label/badge UI yang tidak perlu dicetak
  clone.querySelectorAll(".doc-badge-label").forEach(el => el.remove());

  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<style>
  @page { size: A4 portrait; margin: 15mm 20mm; }
  body { font-family: "Times New Roman", Times, serif; font-size: 11pt; line-height: 1.4; color: #000; margin: 0; padding: 0; }
  .doc-item { page-break-after: always; break-inside: avoid; }
  .doc-item:last-child { page-break-after: auto; }
  
  /* Kop Surat */
  .kop-surat-wrap { border-bottom: 2px solid #000; padding-bottom: 4px; margin-bottom: 10px; }
  .kop-surat-wrap::after { content: ""; display: block; border-bottom: 0.5px solid #000; margin-top: 2px; }
  .kop-surat-inner { display: flex; align-items: center; gap: 10px; }
  .kop-logo-box { width: 60px; height: 60px; flex-shrink: 0; border: none; }
  .kop-text-box { flex: 1; text-align: center; font-family: Arial, Helvetica, sans-serif; line-height: 1.2; }
  .kop-line-1 { font-size: 11pt; font-weight: bold; }
  .kop-line-2 { font-size: 10.5pt; font-weight: bold; }
  .kop-line-3 { font-size: 12pt; font-weight: 900; }
  .kop-line-4 { font-size: 8pt; }
  
  /* Tabel */
  .doc-table { width: 100%; border-collapse: collapse; margin: 6px 0; }
  .doc-table td { vertical-align: top; padding: 1px 0; font-size: 11pt; }
  .doc-table td:first-child { width: 38%; padding-right: 6px; }
  .doc-table td:nth-child(2) { width: 12px; text-align: center; }
  
  /* Tanda Tangan */
  .ttd-block { page-break-inside: avoid; break-inside: avoid; }
  
  /* Gambar */
  .sketsa-img { display: block !important; width: 100%; max-width: 100%; max-height: 300px; object-fit: contain; margin: 8px auto; }
  img { max-width: 100%; max-height: 200px; object-fit: contain; }
</style>
</head>
<body>${clone.innerHTML}</body>
</html>`;
}

/* ================================================================
   GOOGLE APPS SCRIPT SYNC
   ================================================================ */
function getAllFormData() {
  const obj = {};
  CONFIG.FIELD_IDS.forEach(id => {
    const el = document.getElementById(id);
    obj[id] = el ? el.value.trim() : "";
  });
  const evalTitle = document.getElementById("eval-title");
  obj.statusTeknis = evalTitle ? evalTitle.textContent.trim() : "";
  return obj;
}

async function kirimKeGoogleDriveDanSheets() {
  const btn = document.getElementById("btn-sync-gas");
  const originalHtml = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = `<span>Mengirim ke Drive & Sheets...</span>`;

  try {
    const payload = { data: getAllFormData(), htmlDocument: buildPrintableHtmlForPdf() };
    const response = await fetch(CONFIG.GAS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (result.status !== "success") throw new Error(result.message || "Gagal memproses di GAS");

    const box = document.getElementById("gas-result-box");
    const nameEl = document.getElementById("gas-pdf-name");
    const linkEl = document.getElementById("gas-pdf-link");

    nameEl.textContent = `File: ${result.pdfName}`;
    linkEl.href = result.pdfUrl;
    box.classList.remove("hidden");
    showToast("PDF & data tersimpan di Drive & Sheets");
  } catch (err) {
    showToast("Gagal kirim: " + (err.message || "Cek koneksi/URL GAS"));
  } finally {
    btn.disabled = false;
    btn.innerHTML = originalHtml;
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
}

/* ================================================================
   INIT
   ================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  loadFromLocal();
  loadChecklist();
  evaluasiTeknis();
  if (typeof lucide !== 'undefined') lucide.createIcons();
});
