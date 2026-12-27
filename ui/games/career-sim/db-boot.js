/* 生涯模拟器 · 纯本地桥接、主题切换与快捷键透传 */
window.SUPPORTERS = [];
(function () {
  "use strict";
  window.KYM_GAME_ID = "career-sim";
  window.KYM_SWITCH_GAME = function (id) {
    try {
      if (window.parent && typeof window.parent.switchLocalGame === "function") {
        window.parent.switchLocalGame(id);
      }
    } catch (e) {}
  };

  function applySimTheme(mode) {
    var m = mode === "classic" ? "classic" : "pitch";
    document.documentElement.classList.toggle("bg-pitch", m === "pitch");
    try { localStorage.setItem("kym_csim_theme", m); } catch (e) {}
    var btn = document.getElementById("btn-sim-theme");
    if (btn) btn.textContent = m === "pitch" ? "🎨 切原版墨绿" : "🌿 切绿茵透明";
  }

  window.KYM_TOGGLE_SIM_THEME = function () {
    var cur = document.documentElement.classList.contains("bg-pitch") ? "pitch" : "classic";
    applySimTheme(cur === "pitch" ? "classic" : "pitch");
  };

  document.addEventListener("DOMContentLoaded", function () {
    var saved = "pitch";
    try { saved = localStorage.getItem("kym_csim_theme") || "pitch"; } catch (e) {}
    applySimTheme(saved);
  });

  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === "k") {
      e.preventDefault();
      try { if (window.parent?.DqdPro?.openCmdPalette) window.parent.DqdPro.openCmdPalette(); } catch (err) {}
    } else if (e.key === "F11") {
      e.preventDefault();
      try { if (window.parent?.DqdPro?.toggleFullscreen) window.parent.DqdPro.toggleFullscreen(); } catch (err) {}
    } else if (e.altKey && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      e.preventDefault();
      try {
        if (e.key === "ArrowLeft") window.parent?.hubGoBack?.();
        else window.parent?.hubGoForward?.();
      } catch (err) {}
    }
  });
})();
