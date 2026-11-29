function getKopSurat() {
  // Logo PU dalam format SVG inline
  const logoSvg = `<svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block">
    <rect width="1000" height="1000" fill="#2B3E70"/>
    <path d="M0 0 H165 V50 C340 50 465 175 465 350 C465 525 340 650 165 650 H0 Z" fill="#FFCA1A"/>
    <path d="M550 0 H1000 V675 H950 C950 790 860 875 750 875 C640 875 550 790 550 675 Z" fill="#FFCA1A"/>
    <path d="M52 1000 C52 862 164 750 301 750 C438 750 550 862 550 1000 Z" fill="#FFCA1A"/>
  </svg>`;

  return `<div class="kop-surat-wrap">
    <div class="kop-surat-inner">
      <div class="kop-logo-box">${logoSvg}</div>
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
      <div style="margin-top:24px;display:flex;justify-content:space-between;gap:8px;font-size:10pt">
        <div style="text-align:center;flex:1">Pemilik / Penanggung Jawab<br/><br/><br/><br/>(<b>${pemilik}</b>)</div>
        <div style="text-align:center;flex:1">Petugas Lapangan<br/><br/><br/><br/>(<b>${petugas}</b>)${nipLineBap}</div>
        <div style="text-align:center;flex:1">Mengetahui / Saksi<br/><br/><br/><br/>(<b>${saksi}</b>)${saksiKetLine}</div>
      </div>
    </div>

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
      <div style="margin-top:24px;display:flex;justify-content:flex-end">
        <div style="text-align:center;width:210px">
          ${kab}, ${tgl}<br/>Yang Membuat Pernyataan,<br/><br/><span style="font-size:8.5pt;color:#555">[Meterai Rp10.000]</span><br/><br/>(<b>${pemilik}</b>)
        </div>
      </div>
    </div>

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
      <div style="margin-top:24px;display:flex;justify-content:flex-end">
        <div style="text-align:center;width:210px">
          ${kab}, ${tgl}<br/>Hormat saya,<br/>Pemohon,<br/><br/><br/>(<b>${pemilik}</b>)
        </div>
      </div>
    </div>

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
      <div style="margin-top:24px;display:flex;justify-content:flex-end">
        <div style="text-align:center;width:210px">
          Petugas Lapangan,<br/><br/><br/><br/>(<b>${petugas}</b>)${nipLineNota}
        </div>
      </div>
    </div>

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

  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<style>
  @page { size: A4; margin: 14mm 16mm; }
  body { font-family: "Times New Roman", Times, serif; font-size: 11pt; line-height: 1.45; color: #000; margin: 0; padding: 0; }
  .doc-item { page-break-after: always; }
  .doc-item:last-child { page-break-after: auto; }
  .kop-surat-wrap { border-bottom: 2.5px solid #000; padding-bottom: 5px; margin-bottom: 12px; }
  .kop-surat-wrap::after { content: ""; display: block; border-bottom: 0.8px solid #000; margin-top: 2px; }
  .kop-surat-inner { display: flex; align-items: center; gap: 10px; }
  .kop-logo-box { width: 64px; height: 64px; flex-shrink: 0; border: 1px solid #000; }
  .kop-text-box { flex: 1; text-align: center; font-family: Arial, Helvetica, sans-serif; line-height: 1.2; }
  .kop-line-1 { font-size: 11pt; font-weight: 700; }
  .kop-line-2 { font-size: 10.5pt; font-weight: 700; }
  .kop-line-3 { font-size: 12pt; font-weight: 900; }
  .kop-line-4 { font-size: 8.5pt; }
  .doc-table { width: 100%; border-collapse: collapse; margin: 8px 0; }
  .doc-table td { vertical-align: top; padding: 2px 0; }
  .doc-table td:first-child { width: 38%; padding-right: 6px; }
  .doc-table td:nth-child(2) { width: 12px; text-align: center; }
  .sketsa-img { display: block !important; width: 100%; max-width: 100%; margin: 8px auto; }
</style>
</head>
<body>${clone.innerHTML}</body>
</html>`;
}
