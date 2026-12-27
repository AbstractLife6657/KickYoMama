/* 足一把 · 本地题库热加载桥接 & 桌面快捷键透传 */
(function () {
  "use strict";
  try {
    var raw = localStorage.getItem("kym_zuyiba_db_v1");
    if (raw) {
      var arr = JSON.parse(raw);
      if (Array.isArray(arr) && arr.length >= 400) {
        window.PLAYERS = arr;
      }
    }
  } catch (e) { /* fallback to bundled offline players.js */ }

  window.KYM_GAME_ID = "zuyiba";
  window.KYM_OPEN_PROFILE = function (cnName, enName) {
    try {
      if (window.parent && typeof window.parent.openPlayerFromGame === "function") {
        window.parent.openPlayerFromGame(cnName || "", enName || "");
      }
    } catch (e) {}
  };
  window.KYM_SWITCH_GAME = function (id) {
    try {
      if (window.parent && typeof window.parent.switchLocalGame === "function") {
        window.parent.switchLocalGame(id);
      }
    } catch (e) {}
  };

  /* 将主软件桌面级快捷键（Ctrl+K / Alt+左右 / F11）从 iframe 内平滑透传到父窗口 */
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === "k") {
      e.preventDefault();
      try {
        if (window.parent && window.parent.DqdPro && typeof window.parent.DqdPro.openCmdPalette === "function") {
          window.parent.DqdPro.openCmdPalette();
        }
      } catch (err) {}
    } else if (e.key === "F11") {
      e.preventDefault();
      try {
        if (window.parent && window.parent.DqdPro && typeof window.parent.DqdPro.toggleFullscreen === "function") {
          window.parent.DqdPro.toggleFullscreen();
        }
      } catch (err) {}
    } else if (e.altKey && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      e.preventDefault();
      try {
        if (window.parent && typeof window.parent.hubGoBack === "function") {
          if (e.key === "ArrowLeft") window.parent.hubGoBack();
          else if (typeof window.parent.hubGoForward === "function") window.parent.hubGoForward();
        }
      } catch (err) {}
    }
  });
})();
