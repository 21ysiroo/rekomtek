/**
 * ============================================
 * UTILS.JS — Kumpulan Fungsi Bantu
 * ============================================
 */

// 1. Escape HTML untuk mencegah XSS di dokumen
function escapeHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// 2. Ambil nilai input dengan fallback format titik-titik (untuk cetak dokumen)
function val(id, fallback = "........................................") {
  const el = document.getElementById(id);
  if (!el) return fallback;
  const v = el.value.trim();
  return v ? escapeHtml(v) : fallback;
}

// 3. Ambil nilai input mentah (tanpa escape HTML) untuk dipakai di Sketsa SVG / Watermark
function getVal(id, fallback = "...") {
  const el = document.getElementById(id);
  return (el && el.value.trim() !== "") ? el.value.trim() : fallback;
}

// Alias: Agar kompatibel jika ada file yang memanggil getRawVal
function getRawVal(id, fallback = "...") {
  return getVal(id, fallback);
}

// 4. Format tanggal dari input type="date" menjadi format Indonesia (contoh: 17 Agustus 2026)
function formatTanggalIndo(dateStr) {
  if (!dateStr) return ".................... 2026";
  const bulan = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  return `${parseInt(parts[2], 10)} ${bulan[parseInt(parts[1], 10) - 1]} ${parts[0]}`;
}

// 5. Generate timestamp realtime (untuk watermark foto)
function getNowStampText() {
  const now = new Date();
  const hari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"][now.getDay()];
  const tgl = String(now.getDate()).padStart(2, "0") + "/" + String(now.getMonth() + 1).padStart(2, "0") + "/" + now.getFullYear();
  const jam = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
  return { hari, tgl, jam, full: `${hari}, ${tgl} • ${jam} WIB` };
}

// 6. Wrap text otomatis di Canvas (untuk watermark foto)
function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text || "").split(" ");
  const lines = [];
  let current = "";
  for (let i = 0; i < words.length; i++) {
    const testLine = current ? current + " " + words[i] : words[i];
    if (ctx.measureText(testLine).width > maxWidth && current) {
      lines.push(current); 
      current = words[i];
    } else { 
      current = testLine; 
    }
  }
  if (current) lines.push(current);
  return lines;
}

// 7. Toast Notification (untuk feedback UI)
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  const msgEl = document.getElementById('toast-msg');
  if (msgEl) msgEl.textContent = msg;
  t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove('show'), 2300);
}
