/* 看转会猜球员 · 本地题库热加载桥接 & 桌面快捷键透传 */
(function () {
  "use strict";
  try {
    var raw = localStorage.getItem("kym_playerclubs_db_v1");
    if (raw) {
      var obj = JSON.parse(raw);
      if (obj && Array.isArray(obj.PLAYERS) && obj.PLAYERS.length >= 200 && obj.CLUBS) {
        window.CLUBS = obj.CLUBS;
        window.PLAYERS = obj.PLAYERS;
      }
    }
  } catch (e) {}

  window.KYM_GAME_ID = "playerclubs";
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
