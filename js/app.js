function onDataChange() {
  saveToLocal();
  if (currentTab === 3) renderDocs();
}

function switchTab(idx) {
  currentTab = idx;
  document.querySelectorAll('.page').forEach((p, i) => p.classList.toggle('hidden', i !== idx));
  document.querySelectorAll('.ios-tab').forEach(t => t.classList.toggle('active', parseInt(t.dataset.tab) === idx));
  for (let i = 0; i < 5; i++) {
    const pill = document.getElementById(`pill-${i}`);
    pill.classList.remove('active', 'done');
    if (i < idx) pill.classList.add('done');
    if (i === idx) pill.classList.add('active');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (idx === 3) {
    document.getElementById('print-area').classList.remove('hidden');
    renderDocs();
  } else {
    document.getElementById('print-area').classList.add('hidden');
  }
  lucide.createIcons();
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
  lucide.createIcons();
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
  lucide.createIcons();
  showToast("Formulir berhasil direset");
}

document.addEventListener('DOMContentLoaded', () => {
  loadFromLocal();
  loadChecklist();
  evaluasiTeknis();
  lucide.createIcons();
});
