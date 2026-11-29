function escapeHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function val(id, fallback = "........................................") {
  const el = document.getElementById(id);
  if (!el) return fallback;
  const v = el.value.trim();
  return v ? escapeHtml(v) : fallback;
}

function getRawVal(id, fallback = "...") {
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
  document.getElementById('toast-msg').textContent = msg;
  t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove('show'), 2300);
}
