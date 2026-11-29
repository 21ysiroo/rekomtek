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
