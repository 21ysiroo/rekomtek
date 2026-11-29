<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<meta name="theme-color" content="#2B3E70" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-status-bar-style" content="default" />
<meta name="apple-mobile-web-app-title" content="Rekomtek BBWS" />
<title>Rekomtek SDA — Pendataan Jembatan Irigasi (BBWS Brantas)</title>

<!-- PWA Manifest -->
<link rel="manifest" id="pwa-manifest" />
<link rel="apple-touch-icon" id="apple-icon" />

<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com"></script>
<!-- Lucide Icons -->
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>

<style>
  :root {
    --pu-navy: #2B3E70;
    --pu-yellow: #FFCA1A;
    --ios-blue: #007AFF;
    --ios-green: #34C759;
    --ios-red: #FF3B30;
    --ios-orange: #FF9500;
    --ios-purple: #AF52DE;
    --ios-gray: #8E8E93;
    --ios-bg: #F2F2F7;
    --ios-card: #FFFFFF;
    --ios-separator: rgba(60, 60, 67, 0.14);
    --safe-top: env(safe-area-inset-top, 0px);
    --safe-bottom: env(safe-area-inset-bottom, 0px);
  }

  * {
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
  }

  html, body {
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    background: var(--ios-bg);
    color: #1C1C1E;
    margin: 0;
    padding: 0;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  body {
    padding-bottom: calc(92px + var(--safe-bottom));
    min-height: 100vh;
  }

  .app-shell {
    max-width: 640px;
    margin: 0 auto;
    width: 100%;
  }

  /* Sticky Header */
  .ios-header {
    position: sticky;
    top: 0;
    z-index: 40;
    backdrop-filter: saturate(180%) blur(20px);
    -webkit-backdrop-filter: saturate(180%) blur(20px);
    background: rgba(255, 255, 255, 0.92);
    border-bottom: 0.5px solid var(--ios-separator);
    padding-top: var(--safe-top);
  }

  /* Progress Indicator Bar */
  .step-bar {
    display: flex;
    gap: 5px;
    padding: 0 16px 10px;
  }
  .step-pill {
    height: 4px;
    flex: 1;
    border-radius: 99px;
    background: rgba(120, 120, 128, 0.2);
    transition: background 0.25s ease;
  }
  .step-pill.active {
    background: var(--pu-navy);
  }
  .step-pill.done {
    background: var(--ios-green);
  }

  /* Page Title */
  .large-title {
    font-size: 26px;
    font-weight: 700;
    letter-spacing: -0.4px;
    line-height: 1.2;
    padding: 14px 16px 4px;
    color: #000;
  }
  .page-subtitle {
    font-size: 13.5px;
    color: #6D6D72;
    padding: 0 16px 14px;
    line-height: 1.4;
  }

  /* Grouped Form Card */
  .ios-group-title {
    font-size: 11.5px;
    color: #6D6D72;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    padding: 6px 20px 6px;
    font-weight: 600;
  }
  .ios-group {
    background: var(--ios-card);
    border-radius: 14px;
    margin: 0 16px 18px;
    overflow: hidden;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
    border: 0.5px solid rgba(0, 0, 0, 0.05);
  }

  /* Structured Mobile Row (Stacked Label + Input) */
  .field-row {
    display: flex;
    align-items: flex-start;
    padding: 11px 14px;
    gap: 12px;
    position: relative;
  }
  .field-row + .field-row::before {
    content: "";
    position: absolute;
    top: 0;
    left: 56px;
    right: 0;
    height: 0.5px;
    background: var(--ios-separator);
  }
  .field-icon {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 2px;
  }
  .field-body {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .field-label {
    font-size: 11.5px;
    font-weight: 600;
    color: #8E8E93;
    margin-bottom: 2px;
    letter-spacing: 0.1px;
  }
  .field-input {
    width: 100%;
    font-size: 15px;
    font-weight: 500;
    color: #1C1C1E;
    background: transparent;
    border: none;
    outline: none;
    padding: 2px 0;
    line-height: 1.35;
  }
  .field-input::placeholder {
    color: #C7C7CC;
    font-weight: 400;
  }
  .field-input:focus {
    color: var(--pu-navy);
  }

  textarea.field-input {
    resize: none;
    min-height: 42px;
  }

  select.field-input {
    appearance: none;
    -webkit-appearance: none;
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%238E8E93' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'/></svg>");
    background-repeat: no-repeat;
    background-position: right 2px center;
    padding-right: 22px;
  }

  .unit-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .unit-badge {
    font-size: 12px;
    font-weight: 600;
    color: #6D6D72;
    background: #F2F2F7;
    padding: 3px 8px;
    border-radius: 6px;
  }

  /* SOP & Checklist Cards */
  .sop-card {
    background: var(--ios-card);
    border-radius: 14px;
    margin: 0 16px 14px;
    padding: 14px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
    border: 0.5px solid rgba(0, 0, 0, 0.05);
  }
  .sop-step-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    border-radius: 99px;
    background: var(--pu-navy);
    color: #fff;
    font-size: 12px;
    font-weight: 700;
    flex-shrink: 0;
  }
  .check-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 9px 0;
    cursor: pointer;
    position: relative;
  }
  .check-item + .check-item {
    border-top: 0.5px solid var(--ios-separator);
  }
  .check-item input[type="checkbox"] {
    width: 19px;
    height: 19px;
    margin-top: 2px;
    accent-color: var(--pu-navy);
    cursor: pointer;
    flex-shrink: 0;
  }
  .check-item.checked .check-text {
    text-decoration: line-through;
    color: #8E8E93;
  }

  /* Evaluation Box */
  .eval-box {
    margin: 0 16px 18px;
    padding: 14px;
    border-radius: 14px;
    display: flex;
    gap: 12px;
    align-items: flex-start;
  }
  .eval-box.warn {
    background: #FFF8E6;
    color: #7A5800;
    border: 1px solid #F7D98C;
  }
  .eval-box.ok {
    background: #EAF9EF;
    color: #166534;
    border: 1px solid #B7EBC8;
  }

  /* Photo Preview */
  .photo-preview {
    margin: 0 16px 18px;
    border-radius: 14px;
    overflow: hidden;
    background: #E5E5EA;
    aspect-ratio: 16/10;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    border: 1px dashed #C7C7CC;
  }
  .photo-preview.has-img {
    border: none;
    background: #000;
  }
  .photo-preview img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* Buttons */
  .ios-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 14px 18px;
    border-radius: 13px;
    font-size: 15.5px;
    font-weight: 600;
    transition: transform 0.1s, opacity 0.15s;
    cursor: pointer;
    border: none;
    width: 100%;
  }
  .ios-btn:active {
    transform: scale(0.98);
    opacity: 0.88;
  }
  .ios-btn-primary { background: var(--pu-navy); color: white; box-shadow: 0 4px 12px rgba(43, 62, 112, 0.28); }
  .ios-btn-success { background: var(--ios-green); color: white; box-shadow: 0 4px 12px rgba(52, 199, 89, 0.25); }
  .ios-btn-ghost { background: #E5E5EA; color: #1C1C1E; }

  /* Segmented Control */
  .ios-segmented-wrap {
    padding: 0 16px 14px;
    overflow-x: auto;
  }
  .ios-segmented {
    display: flex;
    background: rgba(118, 118, 128, 0.14);
    border-radius: 10px;
    padding: 3px;
    min-width: 100%;
  }
  .ios-seg {
    flex: 1;
    padding: 7px 10px;
    font-size: 12.5px;
    font-weight: 600;
    text-align: center;
    border-radius: 8px;
    color: #3A3A3C;
    cursor: pointer;
    white-space: nowrap;
    transition: all 0.2s;
  }
  .ios-seg.active {
    background: white;
    color: #000;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  }

  /* Document Preview Cards on Mobile */
  .doc-preview-list {
    padding: 0 16px 24px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  .doc-item {
    background: #FFFFFF;
    border-radius: 12px;
    padding: 18px 16px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
    border: 0.5px solid rgba(0, 0, 0, 0.08);
    font-family: "Times New Roman", Times, serif;
    font-size: 10.5pt;
    line-height: 1.45;
    color: #000;
    overflow-x: auto;
  }
  .doc-badge-label {
    font-family: -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    color: var(--pu-navy);
    background: #EAEEF7;
    padding: 4px 10px;
    border-radius: 6px;
    display: inline-block;
    margin-bottom: 12px;
  }

  /* OFFICIAL KOP SURAT PU / BBWS BRANTAS */
  .kop-surat-wrap {
    border-bottom: 2.5px solid #000;
    padding-bottom: 5px;
    margin-bottom: 14px;
    position: relative;
  }
  .kop-surat-wrap::after {
    content: "";
    display: block;
    border-bottom: 0.8px solid #000;
    margin-top: 2px;
  }
  .kop-surat-inner {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .kop-logo-box {
    width: 54px;
    height: 54px;
    flex-shrink: 0;
    border: 1px solid #000;
  }
  .kop-text-box {
    flex: 1;
    text-align: center;
    font-family: Arial, Helvetica, sans-serif;
    color: #000;
    line-height: 1.18;
  }
  .kop-line-1 {
    font-size: 9.5pt;
    font-weight: 700;
    letter-spacing: 0.2px;
  }
  .kop-line-2 {
    font-size: 9pt;
    font-weight: 700;
    letter-spacing: 0.3px;
    margin-top: 1px;
  }
  .kop-line-3 {
    font-size: 10.5pt;
    font-weight: 900;
    letter-spacing: 0.2px;
    margin-top: 1px;
  }
  .kop-line-4 {
    font-size: 7.5pt;
    font-weight: 400;
    margin-top: 2px;
  }

  .doc-table {
    width: 100%;
    border-collapse: collapse;
    margin: 8px 0;
  }
  .doc-table td {
    vertical-align: top;
    padding: 2px 0;
  }
  .doc-table td:first-child {
    width: 38%;
    padding-right: 6px;
  }
  .doc-table td:nth-child(2) {
    width: 12px;
    text-align: center;
  }

  /* Bottom Tab Bar */
  .ios-tabbar {
    position: fixed;
    left: 0; right: 0; bottom: 0;
    z-index: 50;
    backdrop-filter: saturate(180%) blur(25px);
    -webkit-backdrop-filter: saturate(180%) blur(25px);
    background: rgba(255, 255, 255, 0.94);
    border-top: 0.5px solid var(--ios-separator);
    padding-bottom: var(--safe-bottom);
  }
  .ios-tab {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 7px 2px 5px;
    color: var(--ios-gray);
    cursor: pointer;
    user-select: none;
  }
  .ios-tab.active { color: var(--pu-navy); }
  .ios-tab svg { width: 21px; height: 21px; stroke-width: 2; }
  .ios-tab span {
    font-size: 10px;
    margin-top: 2px;
    font-weight: 600;
    white-space: nowrap;
  }

  /* Action Sheet Modal */
  .sheet-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 90;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding: 12px;
    padding-bottom: calc(12px + var(--safe-bottom));
    animation: fadeIn 0.2s ease;
  }
  .sheet-box {
    width: 100%;
    max-width: 480px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .sheet-group {
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(20px);
    border-radius: 14px;
    overflow: hidden;
  }
  .sheet-btn {
    width: 100%;
    padding: 15px;
    font-size: 16px;
    font-weight: 500;
    text-align: center;
    background: transparent;
    border: none;
    border-top: 0.5px solid var(--ios-separator);
    cursor: pointer;
    color: var(--pu-navy);
  }
  .sheet-btn:first-child { border-top: none; }
  .sheet-btn.danger { color: var(--ios-red); }
  .sheet-btn.cancel { font-weight: 700; }

  /* Toast */
  .ios-toast {
    position: fixed;
    top: calc(16px + var(--safe-top));
    left: 50%;
    transform: translateX(-50%) translateY(-140%);
    background: rgba(28, 28, 30, 0.94);
    color: white;
    padding: 10px 16px;
    border-radius: 99px;
    font-size: 13.5px;
    font-weight: 500;
    z-index: 100;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
    transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
    display: flex;
    align-items: center;
    gap: 8px;
    max-width: 92%;
    white-space: nowrap;
  }
  .ios-toast.show { transform: translateX(-50%) translateY(0); }

  .page { animation: fadeIn 0.22s ease-out; }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(4px); }
    to { opacity: 1; transform: translateY(0); }
  }

  ::-webkit-scrollbar { display: none; }
  * { scrollbar-width: none; }

  /* PRINT STYLES (A4 Official Format) */
  @media print {
    body {
      background: white !important;
      padding: 0 !important;
    }
    .no-print, .doc-badge-label {
      display: none !important;
    }
    .app-shell {
      max-width: 100% !important;
    }
    .print-wrap {
      display: block !important;
    }
    .doc-preview-list {
      padding: 0 !important;
      gap: 0 !important;
    }
    .doc-item {
      box-shadow: none !important;
      border: none !important;
      border-radius: 0 !important;
      margin: 0 !important;
      padding: 12mm 18mm !important;
      page-break-after: always;
      font-size: 11.5pt !important;
      line-height: 1.45 !important;
      overflow: visible !important;
    }
    .doc-item:last-child {
      page-break-after: auto;
    }
    .kop-logo-box {
      width: 68px !important;
      height: 68px !important;
    }
    .kop-line-1 { font-size: 12pt !important; }
    .kop-line-2 { font-size: 11.5pt !important; }
    .kop-line-3 { font-size: 13pt !important; }
    .kop-line-4 { font-size: 9pt !important; }
  }
</style>
</head>
<body>

<!-- APP HEADER (Mobile & Desktop) -->
<header class="ios-header no-print">
  <div class="app-shell">
    <div class="px-3.5 py-2.5 flex items-center justify-between gap-2.5">
      <div class="flex items-center gap-2.5 min-w-0">
        <!-- SVG Logo PU Resmi -->
        <div class="w-11 h-11 rounded-lg overflow-hidden shrink-0 shadow-sm border border-[#2B3E70]/20">
          <svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" class="w-full h-full block">
            <rect width="1000" height="1000" fill="#2B3E70"/>
            <path d="M0 0 H165 V50 C340 50 465 175 465 350 C465 525 340 650 165 650 H0 Z" fill="#FFCA1A"/>
            <path d="M550 0 H1000 V675 H950 C950 790 860 875 750 875 C640 875 550 790 550 675 Z" fill="#FFCA1A"/>
            <path d="M52 1000 C52 862 164 750 301 750 C438 750 550 862 550 1000 Z" fill="#FFCA1A"/>
          </svg>
        </div>
        <!-- Identitas Instansi Sesuai Kop Surat -->
        <div class="min-w-0 leading-tight">
          <div class="text-[9.5px] font-bold text-[#2B3E70] uppercase tracking-tight truncate">Kementerian Pekerjaan Umum dan Perumahan Rakyat</div>
          <div class="text-[9.5px] font-semibold text-gray-600 uppercase tracking-tight truncate">Direktorat Jenderal Sumber Daya Air</div>
          <div class="text-[12.5px] font-extrabold text-gray-900 uppercase tracking-tight truncate">Balai Besar Wilayah Sungai Brantas</div>
        </div>
      </div>
      <button onclick="openActionSheet()" aria-label="Menu Opsi" class="w-9 h-9 rounded-full bg-black/5 flex items-center justify-center active:bg-black/10 shrink-0">
        <i data-lucide="more-horizontal" style="width:20px;height:20px;color:#2B3E70"></i>
      </button>
    </div>
    <!-- Step Progress Bar (5 Tabs) -->
    <div class="step-bar">
      <div class="step-pill active" id="pill-0"></div>
      <div class="step-pill" id="pill-1"></div>
      <div class="step-pill" id="pill-2"></div>
      <div class="step-pill" id="pill-3"></div>
      <div class="step-pill" id="pill-4"></div>
    </div>
  </div>
</header>

<div class="app-shell">
  <!-- MAIN CONTENT -->
  <main class="no-print">

    <!-- PAGE 1: LOKASI -->
    <section id="page-0" class="page">
      <div class="large-title">Lokasi Saluran</div>
      <div class="page-subtitle">Identitas kop surat instansi & titik koordinat jembatan irigasi.</div>

      <div class="ios-group-title">Kop Surat Instansi</div>
      <div class="ios-group">
        <div class="field-row">
          <div class="field-icon" style="background:#EAEEF7"><i data-lucide="landmark" style="width:17px;height:17px;color:#2B3E70"></i></div>
          <div class="field-body">
            <label class="field-label" for="kementerian">Kementerian / Pemerintah</label>
            <input id="kementerian" type="text" value="KEMENTERIAN PEKERJAAN UMUM DAN PERUMAHAN RAKYAT" oninput="onDataChange()" class="field-input" />
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#E8F5E9"><i data-lucide="building-2" style="width:17px;height:17px;color:#34C759"></i></div>
          <div class="field-body">
            <label class="field-label" for="ditjen">Direktorat Jenderal / Dinas</label>
            <input id="ditjen" type="text" value="DIREKTORAT JENDERAL SUMBER DAYA AIR" oninput="onDataChange()" class="field-input" />
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#FFF8E1"><i data-lucide="briefcase" style="width:17px;height:17px;color:#FF9500"></i></div>
          <div class="field-body">
            <label class="field-label" for="namaBalai">Balai / Unit Pelaksana Teknis</label>
            <input id="namaBalai" type="text" value="BALAI BESAR WILAYAH SUNGAI BRANTAS" oninput="onDataChange()" class="field-input" />
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#F3E5F5"><i data-lucide="map-pin" style="width:17px;height:17px;color:#AF52DE"></i></div>
          <div class="field-body">
            <label class="field-label" for="alamatKantor">Alamat & Kontak Kantor</label>
            <textarea id="alamatKantor" rows="2" oninput="onDataChange()" class="field-input">Jl. Menganti No.312 Wiyung - Surabaya 60402 Telp. (031) 7523488, 7526631 Fax. 7523488</textarea>
          </div>
        </div>
      </div>

      <div class="ios-group-title">Data Titik Lapangan</div>
      <div class="ios-group">
        <div class="field-row">
          <div class="field-icon" style="background:#FFEBEE"><i data-lucide="calendar-days" style="width:17px;height:17px;color:#FF3B30"></i></div>
          <div class="field-body">
            <label class="field-label" for="tanggalSurat">Tanggal Pemeriksaan</label>
            <input id="tanggalSurat" type="date" oninput="onDataChange()" class="field-input" />
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#E0F7FA"><i data-lucide="droplets" style="width:17px;height:17px;color:#00ACC1"></i></div>
          <div class="field-body">
            <label class="field-label" for="daerahIrigasi">Daerah Irigasi (D.I.)</label>
            <input id="daerahIrigasi" type="text" oninput="onDataChange()" class="field-input" placeholder="Contoh: D.I. Mrican Kanan" />
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#EAEEF7"><i data-lucide="route" style="width:17px;height:17px;color:#2B3E70"></i></div>
          <div class="field-body">
            <label class="field-label" for="namaSaluran">Nama Saluran & Patok HM</label>
            <input id="namaSaluran" type="text" oninput="onDataChange()" class="field-input" placeholder="Contoh: Saluran Induk / Sekunder HM 12+50" />
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#FFF8E1"><i data-lucide="home" style="width:17px;height:17px;color:#FF9500"></i></div>
          <div class="field-body">
            <label class="field-label" for="desaKec">Desa / Kelurahan & Kecamatan</label>
            <input id="desaKec" type="text" oninput="onDataChange()" class="field-input" placeholder="Contoh: Desa Wiyung, Kec. Wiyung" />
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#E8F5E9"><i data-lucide="map" style="width:17px;height:17px;color:#34C759"></i></div>
          <div class="field-body">
            <label class="field-label" for="kabupaten">Kabupaten / Kota</label>
            <input id="kabupaten" type="text" oninput="onDataChange()" class="field-input" placeholder="Contoh: Kota Surabaya" />
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#F3E5F5"><i data-lucide="navigation" style="width:17px;height:17px;color:#AF52DE"></i></div>
          <div class="field-body">
            <label class="field-label" for="koordinat">Titik Koordinat (GPS)</label>
            <input id="koordinat" type="text" oninput="onDataChange()" class="field-input" placeholder="-7.314500, 112.695200" />
            <button type="button" onclick="ambilGPS()" class="mt-2 py-2 px-3 rounded-lg bg-[#2B3E70]/10 text-[#2B3E70] text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 active:bg-[#2B3E70]/20">
              <i data-lucide="crosshair" style="width:15px;height:15px"></i> Ambil Titik GPS Otomatis
            </button>
          </div>
        </div>
      </div>

      <div class="px-4 pb-6">
        <button type="button" onclick="switchTab(1)" class="ios-btn ios-btn-primary">
          Lanjut ke Data Pemilik
          <i data-lucide="arrow-right" style="width:18px;height:18px"></i>
        </button>
      </div>
    </section>

    <!-- PAGE 2: PEMILIK -->
    <section id="page-1" class="page hidden">
      <div class="large-title">Pemilik & Saksi</div>
      <div class="page-subtitle">Identitas penanggung jawab jembatan, petugas lapangan, dan saksi desa.</div>

      <div class="ios-group-title">Data Pemilik Jembatan</div>
      <div class="ios-group">
        <div class="field-row">
          <div class="field-icon" style="background:#EAEEF7"><i data-lucide="user" style="width:17px;height:17px;color:#2B3E70"></i></div>
          <div class="field-body">
            <label class="field-label" for="namaPemilik">Nama Lengkap Pemilik</label>
            <input id="namaPemilik" type="text" oninput="onDataChange()" class="field-input" placeholder="Sesuai KTP" />
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#E8F5E9"><i data-lucide="id-card" style="width:17px;height:17px;color:#34C759"></i></div>
          <div class="field-body">
            <label class="field-label" for="nikPemilik">Nomor Induk Kependudukan (NIK)</label>
            <input id="nikPemilik" type="text" inputmode="numeric" maxlength="16" oninput="onDataChange()" class="field-input" placeholder="16 digit angka NIK" />
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#FFF3E0"><i data-lucide="hammer" style="width:17px;height:17px;color:#FF9500"></i></div>
          <div class="field-body">
            <label class="field-label" for="pekerjaanPemilik">Pekerjaan</label>
            <input id="pekerjaanPemilik" type="text" oninput="onDataChange()" class="field-input" placeholder="Contoh: Petani / Wiraswasta" />
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#FFEBEE"><i data-lucide="phone" style="width:17px;height:17px;color:#FF3B30"></i></div>
          <div class="field-body">
            <label class="field-label" for="hpPemilik">Nomor Telepon / WhatsApp</label>
            <input id="hpPemilik" type="tel" oninput="onDataChange()" class="field-input" placeholder="08xxxxxxxxxx" />
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#F3E5F5"><i data-lucide="house" style="width:17px;height:17px;color:#AF52DE"></i></div>
          <div class="field-body">
            <label class="field-label" for="alamatPemilik">Alamat Lengkap Pemilik</label>
            <textarea id="alamatPemilik" rows="2" oninput="onDataChange()" class="field-input" placeholder="Dusun, RT/RW, Desa, Kecamatan"></textarea>
          </div>
        </div>
      </div>

      <div class="ios-group-title">Petugas & Saksi Pemeriksaan</div>
      <div class="ios-group">
        <div class="field-row">
          <div class="field-icon" style="background:#E0F7FA"><i data-lucide="hard-hat" style="width:17px;height:17px;color:#00ACC1"></i></div>
          <div class="field-body">
            <label class="field-label" for="namaPetugas">Nama Petugas Lapangan</label>
            <input id="namaPetugas" type="text" oninput="onDataChange()" class="field-input" placeholder="Nama lengkap & gelar" />
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#EAEEF7"><i data-lucide="badge-check" style="width:17px;height:17px;color:#2B3E70"></i></div>
          <div class="field-body">
            <label class="field-label" for="nipPetugas">NIP / Nomor Petugas (Opsional / Bisa Dikosongi)</label>
            <input id="nipPetugas" type="text" oninput="onDataChange()" class="field-input" placeholder="Boleh kosong atau isi NIP / Nomor Petugas" />
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#FFF8E1"><i data-lucide="crown" style="width:17px;height:17px;color:#FF9500"></i></div>
          <div class="field-body">
            <label class="field-label" for="jabatanAtasan">Tujuan Nota Dinas (Atasan)</label>
            <input id="jabatanAtasan" type="text" value="Kepala Balai Besar Wilayah Sungai Brantas" oninput="onDataChange()" class="field-input" placeholder="Jabatan Pimpinan" />
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#E8F5E9"><i data-lucide="users" style="width:17px;height:17px;color:#34C759"></i></div>
          <div class="field-body">
            <label class="field-label" for="namaSaksi">Nama Saksi (Perangkat Desa / Babinsa / Warga)</label>
            <input id="namaSaksi" type="text" oninput="onDataChange()" class="field-input" placeholder="Nama lengkap saksi" />
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#FFF3E0"><i data-lucide="info" style="width:17px;height:17px;color:#FF9500"></i></div>
          <div class="field-body">
            <label class="field-label" for="ketSaksi">Jabatan & Keterangan Saksi (NIP / No. HP)</label>
            <input id="ketSaksi" type="text" oninput="onDataChange()" class="field-input" placeholder="Contoh: Kepala Desa • No. HP 0812xxxx / NIP ..." />
          </div>
        </div>
      </div>

      <div class="px-4 pb-6 flex gap-2.5">
        <button type="button" onclick="switchTab(0)" class="ios-btn ios-btn-ghost" style="width:54px;padding:0;flex-shrink:0">
          <i data-lucide="arrow-left" style="width:20px;height:20px"></i>
        </button>
        <button type="button" onclick="switchTab(2)" class="ios-btn ios-btn-primary">
          Lanjut ke Spesifikasi Teknis
          <i data-lucide="arrow-right" style="width:18px;height:18px"></i>
        </button>
      </div>
    </section>

    <!-- PAGE 3: TEKNIS -->
    <section id="page-2" class="page hidden">
      <div class="large-title">Spesifikasi Teknis</div>
      <div class="page-subtitle">Dimensi konstruksi jembatan & unggah foto dokumentasi lapangan dengan watermark otomatis.</div>

      <div class="ios-group-title">Jenis Konstruksi & Peruntukan</div>
      <div class="ios-group">
        <div class="field-row">
          <div class="field-icon" style="background:#FFEBEE"><i data-lucide="blocks" style="width:17px;height:17px;color:#FF3B30"></i></div>
          <div class="field-body">
            <label class="field-label" for="material">Material Konstruksi</label>
            <select id="material" onchange="evaluasiTeknis(); onDataChange()" class="field-input">
              <option value="Beton Bertulang (Permanen)">Beton Bertulang (Permanen)</option>
              <option value="Konstruksi Baja / Besi">Konstruksi Baja / Besi</option>
              <option value="Kayu / Bambu (Semi Permanen)">Kayu / Bambu (Semi Permanen)</option>
            </select>
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#EAEEF7"><i data-lucide="signpost" style="width:17px;height:17px;color:#2B3E70"></i></div>
          <div class="field-body">
            <label class="field-label" for="peruntukan">Peruntukan Jembatan</label>
            <select id="peruntukan" onchange="onDataChange()" class="field-input">
              <option value="Akses Rumah Pribadi">Akses Rumah Pribadi</option>
              <option value="Jalan Umum / Lingkungan Warga">Jalan Umum / Lingkungan Warga</option>
              <option value="Jalan Usaha Tani">Jalan Usaha Tani</option>
              <option value="Akses Komersial / Tempat Usaha">Akses Komersial / Tempat Usaha</option>
            </select>
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#FFF3E0"><i data-lucide="anchor" style="width:17px;height:17px;color:#FF9500"></i></div>
          <div class="field-body">
            <label class="field-label" for="tiangSaluran">Keberadaan Tiang di Saluran</label>
            <select id="tiangSaluran" onchange="evaluasiTeknis(); onDataChange()" class="field-input">
              <option value="Tidak Ada (Bentang Penuh)">Tidak Ada (Bentang Penuh)</option>
              <option value="Ada Tiang di Badan Saluran">Ada Tiang di Badan Saluran</option>
            </select>
          </div>
        </div>
      </div>

      <div class="ios-group-title">Dimensi Pengukuran</div>
      <div class="ios-group">
        <div class="field-row">
          <div class="field-icon" style="background:#E0F7FA"><i data-lucide="ruler" style="width:17px;height:17px;color:#00ACC1"></i></div>
          <div class="field-body">
            <label class="field-label" for="panjangJembatan">Panjang Bentang Jembatan</label>
            <div class="unit-wrap">
              <input id="panjangJembatan" type="number" inputmode="decimal" step="0.1" oninput="onDataChange()" class="field-input" placeholder="0.0" />
              <span class="unit-badge">meter</span>
            </div>
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#E8F5E9"><i data-lucide="move-horizontal" style="width:17px;height:17px;color:#34C759"></i></div>
          <div class="field-body">
            <label class="field-label" for="lebarJembatan">Lebar Jembatan</label>
            <div class="unit-wrap">
              <input id="lebarJembatan" type="number" inputmode="decimal" step="0.1" oninput="onDataChange()" class="field-input" placeholder="0.0" />
              <span class="unit-badge">meter</span>
            </div>
          </div>
        </div>
        <div class="field-row">
          <div class="field-icon" style="background:#F3E5F5"><i data-lucide="arrow-up-from-line" style="width:17px;height:17px;color:#AF52DE"></i></div>
          <div class="field-body">
            <label class="field-label" for="freeboard">Freeboard (Tinggi Ruang Bebas Air)</label>
            <div class="unit-wrap">
              <input id="freeboard" type="number" inputmode="numeric" step="1" oninput="evaluasiTeknis(); onDataChange()" class="field-input" placeholder="0" />
              <span class="unit-badge">cm</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Evaluasi Teknis Card -->
      <div id="eval-box" class="eval-box ok">
        <i data-lucide="check-circle-2" id="eval-icon" style="width:20px;height:20px;flex-shrink:0;margin-top:2px"></i>
        <div>
          <div id="eval-title" class="font-bold text-[14px] mb-0.5">Status Teknis: Memenuhi Kriteria Dasar</div>
          <div id="eval-text" class="text-[13px] leading-snug opacity-90">Konstruksi bentang penuh tanpa tiang dan ruang bebas aliran memadai.</div>
        </div>
      </div>

      <div class="ios-group-title">Dokumentasi Foto & Watermark</div>
      <div class="ios-group">
        <div class="field-row">
          <div class="field-icon" style="background:#EAEEF7"><i data-lucide="type" style="width:17px;height:17px;color:#2B3E70"></i></div>
          <div class="field-body">
            <label class="field-label" for="wmCatatan">Catatan Tambahan Watermark Foto</label>
            <input id="wmCatatan" type="text" oninput="refreshWatermarkIfExists()" class="field-input" placeholder="Contoh: OPIII SP 444 / Tampak Hulu" />
          </div>
        </div>
        <label class="field-row items-center" style="cursor:pointer">
          <div class="field-icon" style="background:#FFEBEE;margin-top:0"><i data-lucide="camera" style="width:17px;height:17px;color:#FF3B30"></i></div>
          <div class="field-body">
            <div class="text-[15px] font-semibold text-[#2B3E70]">Ambil / Pilih Foto Jembatan</div>
            <div class="text-[12px] text-[#8E8E93]">Otomatis diberi watermark logo PU, waktu, lokasi & GPS</div>
          </div>
          <i data-lucide="chevron-right" style="width:18px;height:18px;color:#C7C7CC"></i>
          <input type="file" accept="image/*" capture="environment" onchange="handleFoto(event)" class="hidden" />
        </label>
      </div>

      <div id="photo-preview" class="photo-preview">
        <div class="text-center p-5 text-[#8E8E93] text-[13px]">
          <i data-lucide="image-plus" style="width:36px;height:36px;margin:0 auto 8px;display:block;opacity:0.5"></i>
          Belum ada foto lapangan dipilih
        </div>
      </div>

      <div class="px-4 pb-6 flex gap-2.5">
        <button type="button" onclick="switchTab(1)" class="ios-btn ios-btn-ghost" style="width:54px;padding:0;flex-shrink:0">
          <i data-lucide="arrow-left" style="width:20px;height:20px"></i>
        </button>
        <button type="button" onclick="switchTab(3)" class="ios-btn ios-btn-success">
          Pratinjau & Cetak Berkas
          <i data-lucide="file-text" style="width:18px;height:18px"></i>
        </button>
      </div>
    </section>

    <!-- PAGE 4: DOKUMEN HEADER & CONTROLS -->
    <section id="page-3" class="page hidden">
      <div class="large-title">Cetak Berkas PDF</div>
      <div class="page-subtitle">Pratinjau 5 dokumen resmi BBWS Brantas. Tekan tombol cetak untuk menyimpan PDF.</div>

      <div class="ios-segmented-wrap">
        <div class="ios-segmented">
          <div class="ios-seg active" onclick="filterDoc('all', this)">Semua (5)</div>
          <div class="ios-seg" onclick="filterDoc('doc-bap', this)">BAP</div>
          <div class="ios-seg" onclick="filterDoc('doc-pernyataan', this)">Pernyataan</div>
          <div class="ios-seg" onclick="filterDoc('doc-permohonan', this)">Permohonan</div>
          <div class="ios-seg" onclick="filterDoc('doc-nota', this)">Nota</div>
          <div class="ios-seg" onclick="filterDoc('doc-lampiran', this)">Foto</div>
        </div>
      </div>

      <div class="px-4 pb-4 space-y-2.5">
        <button type="button" onclick="window.print()" class="ios-btn ios-btn-primary">
          <i data-lucide="printer" style="width:18px;height:18px"></i>
          Cetak / Simpan Lokal Jadi PDF
        </button>

        <button type="button" id="btn-sync-gas" onclick="kirimKeGoogleDriveDanSheets()" class="ios-btn ios-btn-success">
          <i data-lucide="cloud-upload" style="width:18px;height:18px"></i>
          Simpan PDF ke Drive & Data ke Sheets
        </button>

        <div id="gas-result-box" class="hidden p-3 rounded-xl bg-white border border-gray-200 text-[13px] space-y-1.5">
          <div class="font-bold text-[#166534]">Berhasil Diunggah ke Google Workspace</div>
          <div id="gas-pdf-name" class="text-gray-700 break-all"></div>
          <a id="gas-pdf-link" href="#" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 font-semibold text-[#2B3E70] underline">
            Buka File PDF di Google Drive
          </a>
        </div>

        <div class="text-center text-[12px] text-[#6D6D72]">
          Pilih tujuan printer <b>"Save as PDF"</b> untuk cetak lokal, atau gunakan tombol hijau untuk kirim ke Drive & Sheets.
        </div>
      </div>
    </section>

    <!-- PAGE 5: SOP & CHECKLIST PETUGAS LAPANGAN -->
    <section id="page-4" class="page hidden">
      <div class="large-title">SOP & Checklist</div>
      <div class="page-subtitle">Acuan langkah prosedural, perlengkapan lapangan, dan syarat berkas pemohon.</div>

      <!-- Ringkasan Progres Checklist -->
      <div class="ios-group">
        <div class="p-3.5 flex items-center justify-between">
          <div>
            <div class="text-[12px] font-semibold text-[#8E8E93] uppercase">Progres Checklist Lapangan</div>
            <div id="checklist-counter" class="text-[16px] font-bold text-[#2B3E70] mt-0.5">0 / 12 Selesai</div>
          </div>
          <button type="button" onclick="resetChecklist()" class="py-1.5 px-3 rounded-lg bg-[#F2F2F7] text-[12px] font-semibold text-[#6D6D72] active:bg-gray-300">
            Reset Centang
          </button>
        </div>
      </div>

      <!-- 1. Kebutuhan Perlengkapan & Pendamping -->
      <div class="ios-group-title">Kebutuhan Wajib di Lapangan</div>
      <div class="sop-card">
        <div class="text-[14px] font-bold text-gray-900 mb-2 flex items-center gap-2">
          <i data-lucide="briefcase" style="width:16px;height:16px;color:#2B3E70"></i>
          Perlengkapan, Identitas & Pendamping
        </div>
        <label class="check-item" data-chk="chk-1">
          <input type="checkbox" onchange="toggleChecklist(this)" />
          <div class="check-text text-[13.5px] leading-snug"><b>Perangkat & Alat Ukur:</b> HP/tablet dengan GPS aktif, kamera, meteran/alat ukur panjang & tinggi ruang bebas (<i>freeboard</i>).</div>
        </label>
        <label class="check-item" data-chk="chk-2">
          <input type="checkbox" onchange="toggleChecklist(this)" />
          <div class="check-text text-[13.5px] leading-snug"><b>Identitas & Pendampingan:</b> Surat tugas/tanda pengenal dinas serta pendampingan aparat setempat (Kepala Dusun/RT/RW/Babinsa/perangkat desa).</div>
        </label>
        <label class="check-item" data-chk="chk-3">
          <input type="checkbox" onchange="toggleChecklist(this)" />
          <div class="check-text text-[13.5px] leading-snug"><b>Berkas & Blanko:</b> Aplikasi aktif dan/atau blanko cadangan BAP, Surat Pernyataan Kesanggupan, Nota Dinas, dan daftar syarat berkas pemilik.</div>
        </label>
      </div>

      <!-- 2. Langkah Demi Langkah Prosedur Lapangan -->
      <div class="ios-group-title">Langkah Demi Langkah Petugas</div>

      <div class="sop-card">
        <div class="flex items-center gap-2.5 mb-2">
          <span class="sop-step-badge">1</span>
          <div class="text-[14px] font-bold text-gray-900">Dokumentasi & Pendataan Lokasi</div>
        </div>
        <label class="check-item" data-chk="chk-4">
          <input type="checkbox" onchange="toggleChecklist(this)" />
          <div class="check-text text-[13.5px] leading-snug">Foto/video jembatan dari berbagai sudut (hulu, hilir, bawah/aliran air, dan tanggul) serta catat D.I., saluran, patok HM, dan titik koordinat GPS.</div>
        </label>
        <label class="check-item" data-chk="chk-5">
          <input type="checkbox" onchange="toggleChecklist(this)" />
          <div class="check-text text-[13.5px] leading-snug">Ukur panjang, lebar, <i>freeboard</i>, material, peruntukan, serta periksa ada/tidaknya tiang di saluran, hambatan aliran, atau akses alat berat.</div>
        </label>
        <label class="check-item" data-chk="chk-6">
          <input type="checkbox" onchange="toggleChecklist(this)" />
          <div class="check-text text-[13.5px] leading-snug">Catat identitas pemilik/penanggung jawab (nama, NIK, pekerjaan, no. HP, alamat) secara lengkap dan akurat.</div>
        </label>
      </div>

      <div class="sop-card">
        <div class="flex items-center gap-2.5 mb-2">
          <span class="sop-step-badge">2</span>
	<div class="text-[14px] font-bold text-gray-900">Sosialisasi Persuasif & Berkas Awal</div>
        </div>
        <label class="check-item" data-chk="chk-7">
          <input type="checkbox" onchange="toggleChecklist(this)" />
          <div class="check-text text-[13.5px] leading-snug">Temui pemilik bersama perangkat desa dengan bahasa solutif dan sopan; jelaskan aturan sempadan, risiko banjir/kerusakan saluran, serta alur Rekomtek/izin (tanpa menjamin hasil).</div>
        </label>
        <label class="check-item" data-chk="chk-8">
          <input type="checkbox" onchange="toggleChecklist(this)" />
          <div class="check-text text-[13.5px] leading-snug">Minta penandatanganan <b>BAP Lapangan</b> dan <b>Surat Pernyataan Kesanggupan</b> (bermeterai sesuai ketentuan) serta informasikan syarat berkas pemohon.</div>
        </label>
      </div>

      <div class="sop-card">
        <div class="flex items-center gap-2.5 mb-2">
          <span class="sop-step-badge">3</span>
          <div class="text-[14px] font-bold text-gray-900">Pelaporan Berjenjang & Arsip</div>
        </div>
        <label class="check-item" data-chk="chk-9">
          <input type="checkbox" onchange="toggleChecklist(this)" />
          <div class="check-text text-[13.5px] leading-snug">Ajukan <b>Nota Dinas / Laporan</b> ke atasan langsung melampirkan BAP, Surat Pernyataan, foto/koordinat, dan data teknis.</div>
        </label>
        <label class="check-item" data-chk="chk-10">
          <input type="checkbox" onchange="toggleChecklist(this)" />
          <div class="check-text text-[13.5px] leading-snug">Simpan arsip digital/salinan dokumen bertanda tangan dan foto ber-*timestamp*/koordinat sebagai bukti prosedur.</div>
        </label>
      </div>

      <div class="sop-card">
        <div class="flex items-center gap-2.5 mb-2">
          <span class="sop-step-badge">4</span>
          <div class="text-[14px] font-bold text-gray-900">Tindak Lanjut & Hal yang Dihindari</div>
        </div>
        <label class="check-item" data-chk="chk-11">
          <input type="checkbox" onchange="toggleChecklist(this)" />
          <div class="check-text text-[13.5px] leading-snug">Jika tidak kooperatif atau tidak memenuhi syarat teknis dan tidak diperbaiki, serahkan penindakan resmi kepada pimpinan & instansi berwenang (PPNS/Satpol PP/tim penertiban).</div>
        </label>
        <label class="check-item" data-chk="chk-12">
          <input type="checkbox" onchange="toggleChecklist(this)" />
          <div class="check-text text-[13.5px] leading-snug"><b>Larangan:</b> Dilarang membongkar sepihak tanpa perintah resmi maupun menerima pungutan/kesepakatan di luar aturan.</div>
        </label>
      </div>

      <!-- 3. Berkas yang Perlu Disiapkan Pemilik -->
      <div class="ios-group-title">Berkas yang Perlu Disiapkan Pemilik</div>
      <div class="sop-card">
        <ol class="list-decimal pl-5 space-y-1.5 text-[13.5px] text-gray-800 m-0">
          <li>Fotokopi KTP dan Kartu Keluarga (KK) pemohon/pemilik.</li>
          <li>Fotokopi bukti kepemilikan lahan/akses terkait (SHM/Letter C/SPPT PBB atau dokumen pendukung).</li>
          <li>Surat keterangan/pengantar dari Kepala Desa/Lurah setempat.</li>
          <li>Sketsa sederhana ukuran jembatan (panjang, lebar, tinggi ruang bebas) & foto kondisi terkini.</li>
          <li>Surat Pernyataan Kesanggupan bermeterai sesuai ketentuan.</li>
        </ol>
      </div>

      <div class="px-4 pb-6">
        <button type="button" onclick="switchTab(0)" class="ios-btn ios-btn-primary">
          Mulai / Kembali ke Formulir Pendataan
          <i data-lucide="arrow-right" style="width:18px;height:18px"></i>
        </button>
      </div>
    </section>

  </main>

  <!-- PRINT & PREVIEW AREA -->
  <div id="print-area" class="print-wrap hidden">
    <div id="rendered-documents" class="doc-preview-list"></div>
  </div>
</div>

<!-- BOTTOM TAB BAR (5 Tabs) -->
<nav class="ios-tabbar no-print">
  <div class="app-shell flex">
    <div class="ios-tab active" data-tab="0" onclick="switchTab(0)">
      <i data-lucide="map-pinned"></i>
      <span>Lokasi</span>
    </div>
    <div class="ios-tab" data-tab="1" onclick="switchTab(1)">
      <i data-lucide="users-round"></i>
      <span>Pemilik</span>
    </div>
    <div class="ios-tab" data-tab="2" onclick="switchTab(2)">
      <i data-lucide="ruler"></i>
      <span>Teknis</span>
    </div>
    <div class="ios-tab" data-tab="3" onclick="switchTab(3)">
      <i data-lucide="file-check-2"></i>
      <span>Dokumen</span>
    </div>
    <div class="ios-tab" data-tab="4" onclick="switchTab(4)">
      <i data-lucide="clipboard-list"></i>
      <span>SOP</span>
    </div>
  </div>
</nav>

<!-- iOS Action Sheet Modal -->
<div id="action-sheet" class="sheet-backdrop hidden no-print" onclick="closeActionSheet(event)">
  <div class="sheet-box" onclick="event.stopPropagation()">
    <div class="sheet-group">
      <div class="py-3 px-4 text-center text-[12px] font-semibold text-[#8E8E93]">Opsi Formulir Lapangan</div>
      <button type="button" onclick="isiContohData(); closeActionSheet()" class="sheet-btn">Isi Data Contoh (Demo)</button>
      <button type="button" onclick="resetFormData(); closeActionSheet()" class="sheet-btn danger">Hapus & Reset Semua Isian</button>
    </div>
    <div class="sheet-group">
      <button type="button" onclick="closeActionSheet()" class="sheet-btn cancel">Batal</button>
    </div>
  </div>
</div>

<!-- Toast Notification -->
<div id="toast" class="ios-toast no-print">
  <i data-lucide="check-circle-2" style="width:16px;height:16px;color:#34C759;flex-shrink:0"></i>
  <span id="toast-msg">Tersimpan</span>
</div>

<script>
  /* =========================
     SVG LOGO PU
     ========================= */
  const PU_LOGO_SVG = `<svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block">
    <rect width="1000" height="1000" fill="#2B3E70"/>
    <path d="M0 0 H165 V50 C340 50 465 175 465 350 C465 525 340 650 165 650 H0 Z" fill="#FFCA1A"/>
    <path d="M550 0 H1000 V675 H950 C950 790 860 875 750 875 C640 875 550 790 550 675 Z" fill="#FFCA1A"/>
    <path d="M52 1000 C52 862 164 750 301 750 C438 750 550 862 550 1000 Z" fill="#FFCA1A"/>
  </svg>`;

  /* =========================
     PWA SETUP WITH PU SVG ICON
     ========================= */
  const svgIconDataUri = "data:image/svg+xml;utf8," + encodeURIComponent(PU_LOGO_SVG);
  document.getElementById('apple-icon').href = svgIconDataUri;

  const manifest = {
    name: "Rekomtek SDA — BBWS Brantas",
    short_name: "Rekomtek BBWS",
    start_url: ".",
    display: "standalone",
    orientation: "portrait",
    background_color: "#F2F2F7",
    theme_color: "#2B3E70",
    icons: [{
      src: svgIconDataUri,
      sizes: "512x512",
      type: "image/svg+xml"
    }]
  };
  document.getElementById('pwa-manifest').href = URL.createObjectURL(new Blob([JSON.stringify(manifest)], { type: "application/json" }));

  /* =========================
     STATE & AUTO-SAVE
     ========================= */
  const STORAGE_KEY = "rekomtek_bbws_brantas_v3";
  const CHECKLIST_KEY = "rekomtek_bbws_checklist_v1";
  const FIELD_IDS = [
    "kementerian", "ditjen", "namaBalai", "alamatKantor",
    "tanggalSurat", "daerahIrigasi", "namaSaluran", "desaKec", "kabupaten", "koordinat",
    "namaPemilik", "nikPemilik", "pekerjaanPemilik", "hpPemilik", "alamatPemilik",
    "namaPetugas", "nipPetugas", "jabatanAtasan", "namaSaksi", "ketSaksi",
    "material", "peruntukan", "tiangSaluran", "panjangJembatan", "lebarJembatan", "freeboard",
    "wmCatatan"
  ];

  let rawPhotoDataUrl = "";
  let fotoDataUrl = "";
  let currentTab = 0;

  function saveToLocal() {
    const data = {};
    FIELD_IDS.forEach(id => {
      const el = document.getElementById(id);
      if (el) data[id] = el.value;
    });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function loadFromLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        document.getElementById('tanggalSurat').valueAsDate = new Date();
        return;
      }
      const data = JSON.parse(raw);
      FIELD_IDS.forEach(id => {
        const el = document.getElementById(id);
        if (el && data[id] !== undefined) el.value = data[id];
      });
    } catch (e) {
      document.getElementById('tanggalSurat').valueAsDate = new Date();
    }
  }

  function onDataChange() {
    saveToLocal();
    if (rawPhotoDataUrl) {
      applyWatermarkToPhoto(rawPhotoDataUrl).then(watermarked => {
        fotoDataUrl = watermarked;
        updatePhotoPreviewUI();
        if (currentTab === 3) renderDocs();
      });
    } else if (currentTab === 3) {
      renderDocs();
    }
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

  /* =========================
     CHECKLIST SOP LOGIC
     ========================= */
  function loadChecklist() {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(CHECKLIST_KEY) || "{}");
    } catch (e) {}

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
      const key = row.dataset.chk;
      const input = row.querySelector('input[type="checkbox"]');
      state[key] = input.checked;
    });
    try {
      localStorage.setItem(CHECKLIST_KEY, JSON.stringify(state));
    } catch (e) {}
    updateChecklistCounter();
  }

  function updateChecklistCounter() {
    const all = document.querySelectorAll('.check-item input[type="checkbox"]');
    const done = Array.from(all).filter(c => c.checked).length;
    const counter = document.getElementById('checklist-counter');
    if (counter) counter.textContent = `${done} / ${all.length} Selesai`;
  }

  function resetChecklist() {
    localStorage.removeItem(CHECKLIST_KEY);
    loadChecklist();
    showToast("Checklist direset");
  }

  /* =========================
     NAVIGATION
     ========================= */
  function switchTab(idx) {
    currentTab = idx;
    document.querySelectorAll('.page').forEach((p, i) => {
      p.classList.toggle('hidden', i !== idx);
    });
    document.querySelectorAll('.ios-tab').forEach(t => {
      t.classList.toggle('active', parseInt(t.dataset.tab) === idx);
    });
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

  /* =========================
     PHOTO WATERMARK & GPS
     ========================= */
  function getNowStampText() {
    const now = new Date();
    const hari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"][now.getDay()];
    const tgl = String(now.getDate()).padStart(2, "0") + "/" +
                String(now.getMonth() + 1).padStart(2, "0") + "/" +
                now.getFullYear();
    const jam = String(now.getHours()).padStart(2, "0") + ":" +
                String(now.getMinutes()).padStart(2, "0");
    return { hari, tgl, jam, full: `${hari}, ${tgl} • ${jam} WIB` };
  }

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

  function applyWatermarkToPhoto(base64Img) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = function () {
        const maxSide = 1280;
        let w = img.width;
        let h = img.height;
        if (w > maxSide || h > maxSide) {
          if (w >= h) {
            h = Math.round((h * maxSide) / w);
            w = maxSide;
          } else {
            w = Math.round((w * maxSide) / h);
            h = maxSide;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");

        // 1. Gambar foto asli
        ctx.drawImage(img, 0, 0, w, h);

        // 2. Diagonal subtle watermark teks di tengah
        const balaiText = (document.getElementById("namaBalai")?.value || "BBWS BRANTAS").trim().toUpperCase();
        const salText = (document.getElementById("namaSaluran")?.value || "").trim();
        const desaText = (document.getElementById("desaKec")?.value || "").trim();
        const kabText = (document.getElementById("kabupaten")?.value || "").trim();
        const gpsText = (document.getElementById("koordinat")?.value || "Koordinat belum diambil").trim();
        const wmCatatan = (document.getElementById("wmCatatan")?.value || "").trim();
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

        // 3. Logo PU SVG di pojok kanan atas
        const logoSize = Math.max(54, Math.min(104, Math.round(Math.min(w, h) * 0.11)));
        const pad = Math.max(14, Math.round(Math.min(w, h) * 0.022));
        const logoSvgWithSize = PU_LOGO_SVG.replace(
          'style="width:100%;height:100%;display:block"',
          `width="${logoSize}" height="${logoSize}"`
        );
        const logoImg = new Image();
        logoImg.onload = function () {
          ctx.save();
          ctx.shadowColor = "rgba(0,0,0,0.45)";
          ctx.shadowBlur = 8;
          ctx.shadowOffsetY = 2;
          ctx.drawImage(logoImg, w - logoSize - pad, pad, logoSize, logoSize);
          ctx.restore();

          // Badge instansi kecil di bawah logo kanan atas
          const badgeH = Math.max(20, Math.round(logoSize * 0.28));
          const badgeW = Math.min(w - pad * 2, Math.max(logoSize, Math.round(w * 0.24)));
          const badgeX = w - badgeW - pad;
          const badgeY = pad + logoSize + 6;
          ctx.fillStyle = "rgba(43, 62, 112, 0.88)";
          ctx.fillRect(badgeX, badgeY, badgeW, badgeH);
          ctx.fillStyle = "#FFCA1A";
          ctx.font = `700 ${Math.max(10, Math.round(badgeH * 0.56))}px Arial, sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("DOKUMENTASI RESMI", badgeX + badgeW / 2, badgeY + badgeH / 2 + 0.5);

          // 4. Panel informasi watermark di bagian bawah foto
          const lines = [];
          const headerInfo = wmCatatan ? `${wmCatatan}  |  ${stamp.full}` : `${balaiText}  |  ${stamp.full}`;
          lines.push({ text: headerInfo, bold: true, color: "#FFCA1A", size: Math.max(13, Math.round(w * 0.019)) });

          const lokasiGabung = [salText, desaText, kabText].filter(Boolean).join(", ");
          if (lokasiGabung) {
            lines.push({ text: lokasiGabung, bold: false, color: "#FFFFFF", size: Math.max(12, Math.round(w * 0.017)) });
          }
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

          // Garis aksen kiri kuning PU
          ctx.fillStyle = "#FFCA1A";
          ctx.fillRect(boxX, boxY, Math.max(4, Math.round(w * 0.006)), boxHeight);

          ctx.textAlign = "left";
          ctx.textBaseline = "top";
          let cursorY = boxY + innerPadY;
          wrappedLines.forEach(wl => {
            ctx.font = `${wl.bold ? "700" : "500"} ${wl.size}px Arial, sans-serif`;
            ctx.fillStyle = wl.color;
            ctx.fillText(wl.text, boxX + innerPadX + 4, cursorY);
            cursorY += lineHeight;
          });

          resolve(canvas.toDataURL("image/jpeg", 0.86));
        };
        logoImg.onerror = function () {
          resolve(canvas.toDataURL("image/jpeg", 0.86));
        };
        logoImg.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(logoSvgWithSize);
      };
      img.onerror = function () {
        resolve(base64Img);
      };
      img.src = base64Img;
    });
  }

  function updatePhotoPreviewUI() {
    const preview = document.getElementById('photo-preview');
    if (fotoDataUrl) {
      preview.classList.add('has-img');
      preview.innerHTML = `<img src="${fotoDataUrl}" alt="Foto Lapangan Ber-Watermark" />`;
    } else {
      preview.classList.remove('has-img');
      preview.innerHTML = `<div class="text-center p-5 text-[#8E8E93] text-[13px]"><i data-lucide="image-plus" style="width:36px;height:36px;margin:0 auto 8px;display:block;opacity:0.5"></i>Belum ada foto lapangan dipilih</div>`;
      lucide.createIcons();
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

  function ambilGPS() {
    if (!navigator.geolocation) {
      showToast("Perangkat tidak mendukung GPS");
      return;
    }
    showToast("Mencari koordinat satelit...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lon = pos.coords.longitude.toFixed(6);
        document.getElementById('koordinat').value = `${lat}, ${lon}`;
        onDataChange();
        showToast("Koordinat GPS berhasil diisi");
      },
      () => showToast("Izin lokasi ditolak / GPS tidak aktif"),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  /* =========================
     TECHNICAL EVALUATION
     ========================= */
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

  /* =========================
     DOCUMENT GENERATOR
     ========================= */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function val(id, fallback = "........................................") {
    const el = document.getElementById(id);
    if (!el) return fallback;
    const v = el.value.trim();
    return v ? escapeHtml(v) : fallback;
  }

  function formatTanggalIndo(dateStr) {
    if (!dateStr) return ".................... 2026";
    const bulan = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
    const parts = dateStr.split("-");
    if (parts.length !== 3) return dateStr;
    return `${parseInt(parts[2], 10)} ${bulan[parseInt(parts[1], 10) - 1]} ${parts[0]}`;
  }

  function getKopSurat() {
    return `<div class="kop-surat-wrap">
      <div class="kop-surat-inner">
        <div class="kop-logo-box">${PU_LOGO_SVG}</div>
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
    const petugas = val('namaPetugas'), nipRaw = (document.getElementById('nipPetugas')?.value || '').trim(), nip = nipRaw ? escapeHtml(nipRaw) : '', atasan = val('jabatanAtasan'), saksi = val('namaSaksi'), ketSaksiRaw = (document.getElementById('ketSaksi')?.value || '').trim(), ketSaksi = ketSaksiRaw ? escapeHtml(ketSaksiRaw) : '';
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
        <div style="height:150px;border:1px dashed #666;display:flex;align-items:center;justify-content:center;color:#666;font-size:10pt;margin-bottom:14px">[Area Sketsa Potongan Melintang]</div>
        <p style="margin-bottom:6px"><b>B. DOKUMENTASI FOTO KONDISI JEMBATAN (BER-WATERMARK)</b></p>
        ${fotoHtml}
        <p style="margin-top:10px;font-size:9.5pt">Lokasi: ${desa}, ${kab} | Koordinat: ${gps} | Tanggal: ${tgl}</p>
      </div>
    `;
    document.getElementById('rendered-documents').innerHTML = html;
  }

  function filterDoc(id, el) {
    document.querySelectorAll('.ios-seg').forEach(s => s.classList.remove('active'));
    if (el) el.classList.add('active');
    document.querySelectorAll('.doc-item').forEach(d => {
      if (id === 'all' || d.id === id) d.classList.remove('hidden');
      else d.classList.add('hidden');
    });
  }

  /* =========================
     ACTION SHEET & DEMO DATA
     ========================= */
  function openActionSheet() {
    document.getElementById('action-sheet').classList.remove('hidden');
  }
  function closeActionSheet() {
    document.getElementById('action-sheet').classList.add('hidden');
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = msg;
    t.classList.add('show');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => t.classList.remove('show'), 2300);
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
    localStorage.removeItem(STORAGE_KEY);
    const keepDefaults = ["kementerian", "ditjen", "namaBalai", "alamatKantor", "jabatanAtasan"];
    FIELD_IDS.forEach(id => {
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

  /* =========================
     GOOGLE APPS SCRIPT SYNC
     ========================= */
  const GAS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbymT9Gm4rC_bBWXDogTi7pTNYxLq0qJpiD--RM30BSv6Ipo7mEvSPG7ADy03iFSD97q/exec";

  function getAllFormData() {
    const obj = {};
    FIELD_IDS.forEach(id => {
      const el = document.getElementById(id);
      obj[id] = el ? el.value.trim() : "";
    });
    const evalTitle = document.getElementById("eval-title");
    obj.statusTeknis = evalTitle ? evalTitle.textContent.trim() : "";
    return obj;
  }

  function buildPrintableHtmlForPdf() {
    const container = document.getElementById("rendered-documents");
    if (!container.innerHTML.trim()) {
      renderDocs();
    }
    const clone = container.cloneNode(true);
    clone.querySelectorAll(".doc-badge-label").forEach(el => el.remove());

    return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<style>
  @page { size: A4; margin: 14mm 16mm; }
  body {
    font-family: "Times New Roman", Times, serif;
    font-size: 11pt;
    line-height: 1.45;
    color: #000;
    margin: 0;
    padding: 0;
  }
  .doc-item { page-break-after: always; }
  .doc-item:last-child { page-break-after: auto; }
  .kop-surat-wrap {
    border-bottom: 2.5px solid #000;
    padding-bottom: 5px;
    margin-bottom: 12px;
  }
  .kop-surat-wrap::after {
    content: "";
    display: block;
    border-bottom: 0.8px solid #000;
    margin-top: 2px;
  }
  .kop-surat-inner {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .kop-logo-box {
    width: 64px;
    height: 64px;
    flex-shrink: 0;
    border: 1px solid #000;
  }
  .kop-text-box {
    flex: 1;
    text-align: center;
    font-family: Arial, Helvetica, sans-serif;
    line-height: 1.2;
  }
  .kop-line-1 { font-size: 11pt; font-weight: 700; }
  .kop-line-2 { font-size: 10.5pt; font-weight: 700; }
  .kop-line-3 { font-size: 12pt; font-weight: 900; }
  .kop-line-4 { font-size: 8.5pt; }
  .doc-table {
    width: 100%;
    border-collapse: collapse;
    margin: 8px 0;
  }
  .doc-table td {
    vertical-align: top;
    padding: 2px 0;
  }
  .doc-table td:first-child { width: 38%; padding-right: 6px; }
  .doc-table td:nth-child(2) { width: 12px; text-align: center; }
</style>
</head>
<body>${clone.innerHTML}</body>
</html>`;
  }

  async function kirimKeGoogleDriveDanSheets() {
    const btn = document.getElementById("btn-sync-gas");
    const originalHtml = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span>Mengirim ke Drive & Sheets...</span>`;

    try {
      const payload = {
        data: getAllFormData(),
        htmlDocument: buildPrintableHtmlForPdf()
      };

      const response = await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      if (result.status !== "success") {
        throw new Error(result.message || "Gagal memproses di GAS");
      }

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
      lucide.createIcons();
    }
  }

  // Init
  loadFromLocal();
  loadChecklist();
  evaluasiTeknis();
  lucide.createIcons();
</script>
</body>
</html>
