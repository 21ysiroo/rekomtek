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

      const balaiText = getRawVal("namaBalai", "BBWS BRANTAS").toUpperCase();
      const salText = getRawVal("namaSaluran", "");
      const desaText = getRawVal("desaKec", "");
      const kabText = getRawVal("kabupaten", "");
      const gpsText = getRawVal("koordinat", "Koordinat belum diambil");
      const wmCatatan = getRawVal("wmCatatan", "");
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
      const logoSvgWithSize = CONFIG.PU_LOGO_SVG.replace(
        'style="width:100%;height:100%;display:block"',
        `width="${logoSize}" height="${logoSize}"`
      );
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
