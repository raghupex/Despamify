// ============================================================
//  Despamify — popup.js
// ============================================================

let currentSettings = {
  enabled: true,
  mode: "blur"
};

// ── DOM refs ─────────────────────────────────────────────────
const mainToggle     = document.getElementById("mainToggle");
const mainToggleCard = document.getElementById("mainToggleCard");
const mainToggleSub  = document.getElementById("mainToggleSub");
const statusPill     = document.getElementById("statusPill");
const statusText     = document.getElementById("statusText");
const statSpam       = document.getElementById("statSpam");
const statImages     = document.getElementById("statImages");
const modeTabs       = document.querySelectorAll(".mode-tab");
const resetBtn       = document.getElementById("resetBtn");

// ── Animated counter ─────────────────────────────────────────
function animateTo(el, target) {
  const start = parseInt(el.textContent) || 0;
  if (start === target) return;
  const duration = 600;
  const startTime = performance.now();
  function step(now) {
    const t = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(start + (target - start) * eased);
    if (t < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
  // bump animation
  el.classList.add("bump");
  setTimeout(() => el.classList.remove("bump"), 200);
}

// ── Update UI ─────────────────────────────────────────────────
function updateUI(enabled, mode, stats) {
  // Toggle
  mainToggle.checked = enabled;
  if (enabled) {
    mainToggleCard.classList.add("enabled");
    mainToggleSub.textContent = "Filtering active";
    statusPill.className = "status-pill active";
    statusText.textContent = "ACTIVE";
  } else {
    mainToggleCard.classList.remove("enabled");
    mainToggleSub.textContent = "Protection off";
    statusPill.className = "status-pill inactive";
    statusText.textContent = "PAUSED";
  }

  // Mode tabs
  modeTabs.forEach(tab => {
    tab.classList.toggle("active", tab.dataset.mode === mode);
  });

  // Stats
  if (stats) {
    animateTo(statSpam,   stats.spamBlocked   || 0);
    animateTo(statImages, stats.imagesFiltered || 0);
  }
}

// ── Persist + send to content script ─────────────────────────
function applySettings() {
  chrome.storage.local.set({
    enabled: currentSettings.enabled,
    mode:    currentSettings.mode
  });

  // Send to active tab's content script
  chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
    if (!tabs[0]) return;
    chrome.tabs.sendMessage(tabs[0].id, {
      type: "SETTINGS_UPDATED",
      settings: currentSettings
    }).catch(() => {/* content script might not be injected */});
  });

  updateUI(currentSettings.enabled, currentSettings.mode, null);
}

// ── Event listeners ──────────────────────────────────────────

// Main on/off
mainToggle.addEventListener("change", () => {
  currentSettings.enabled = mainToggle.checked;
  applySettings();
});

// Mode tabs
modeTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    currentSettings.mode = tab.dataset.mode;
    applySettings();
  });
});

// Reset stats
resetBtn.addEventListener("click", () => {
  chrome.storage.local.set({ stats: { spamBlocked: 0, imagesFiltered: 0 } });
  animateTo(statSpam, 0);
  animateTo(statImages, 0);
});

// ── Init ─────────────────────────────────────────────────────
chrome.storage.local.get(["enabled", "mode", "stats"], data => {
  if (data.enabled !== undefined) currentSettings.enabled = data.enabled;
  if (data.mode !== undefined)    currentSettings.mode    = data.mode;
  updateUI(currentSettings.enabled, currentSettings.mode, data.stats);
});

// ── Poll stats from content script ───────────────────────────
function pollStats() {
  chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
    if (!tabs[0]) return;
    chrome.tabs.sendMessage(tabs[0].id, { type: "GET_STATS" }, response => {
      if (chrome.runtime.lastError) return;
      if (response && response.stats) {
        animateTo(statSpam,   response.stats.spamBlocked   || 0);
        animateTo(statImages, response.stats.imagesFiltered || 0);
        // Persist
        chrome.storage.local.set({ stats: response.stats });
      }
    });
  });
}

pollStats();
setInterval(pollStats, 2000);
