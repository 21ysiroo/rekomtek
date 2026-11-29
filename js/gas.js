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
    const payload = {
      data: getAllFormData(),
      htmlDocument: buildPrintableHtmlForPdf()
    };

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
    lucide.createIcons();
  }
}
