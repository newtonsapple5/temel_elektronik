/* ============================================================
   Materyal görüntüleyici
   ============================================================ */
(function () {
  "use strict";

  var SITE = window.SITE || { materials: [] };
  var MATERIALS = SITE.materials;

  var CATS = {
    ders: "Ders Notları",
    simulasyon: "Simülasyonlar",
    soru: "Soru & Çözüm",
    uygulama: "Günlük Yaşam"
  };

  var params = new URLSearchParams(window.location.search);
  var id = params.get("m");
  var index = MATERIALS.findIndex(function (m) { return m.id === id; });

  var shell = document.getElementById("viewerShell");
  var stage = document.getElementById("stage");
  var frame = document.getElementById("frame");
  var loader = document.getElementById("loader");
  var infoPanel = document.getElementById("infoPanel");
  var infoBtn = document.getElementById("infoBtn");
  var fullBtn = document.getElementById("fullBtn");
  var fullLabel = fullBtn ? fullBtn.querySelector(".label") : null;

  function setText(el, value) {
    if (el) el.textContent = value == null ? "" : value;
  }

  function fileName(path) {
    return String(path || "").split("/").pop();
  }

  function hideLoader() {
    if (loader) loader.classList.add("is-hidden");
  }

  function showError() {
    document.title = "Materyal bulunamadı · Temel Elektronik";
    setText(document.getElementById("vTitle"), "Materyal bulunamadı");
    setText(document.getElementById("vType"), "Hata");
    setText(document.getElementById("vSub"), "Bağlantı geçersiz veya materyal taşınmış olabilir");

    if (frame) frame.remove();
    if (loader) loader.remove();
    var hint = document.getElementById("pdfHint");
    if (hint) hint.remove();

    stage.innerHTML =
      '<div class="viewer-error">' +
        '<span class="viewer-error-icon" aria-hidden="true">' +
          '<svg viewBox="0 0 24 24" fill="none" width="30" height="30"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.7"/><path d="M12 8v5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="16.4" r="1.2" fill="currentColor"/></svg>' +
        '</span>' +
        '<h1>Materyal bulunamadı</h1>' +
        '<p>Adres çubuğundaki bağlantı geçersiz olabilir. Kütüphaneye dönüp materyali yeniden seçin.</p>' +
        '<a class="btn btn-primary" href="index.html#kutuphane">Kütüphaneye dön</a>' +
      '</div>';
  }

  function setupInfo(m) {
    setText(document.getElementById("infoTitle"), m.title);
    setText(document.getElementById("infoType"), m.type === "pdf" ? "PDF" : "İnteraktif");
    setText(document.getElementById("infoCat"), CATS[m.category] || "Materyal");
    setText(document.getElementById("infoSize"), m.format + " · " + m.size);
    setText(document.getElementById("infoDesc"), m.desc);

    var topics = document.getElementById("infoTopics");
    topics.innerHTML = (m.topics || []).map(function (t) {
      return '<span class="topic">' + escapeHTML(t) + '</span>';
    }).join("");

    ["infoOpen", "rawBtn", "hintOpen"].forEach(function (key) {
      var el = document.getElementById(key);
      if (el) el.href = m.file;
    });

    ["dlBtn", "infoDownload"].forEach(function (key) {
      var el = document.getElementById(key);
      if (!el) return;
      el.href = m.file;
      el.setAttribute("download", fileName(m.file));
      el.hidden = false;
    });

    var prev = MATERIALS[index - 1];
    var next = MATERIALS[index + 1];
    var prevLink = document.getElementById("prevLink");
    var nextLink = document.getElementById("nextLink");

    if (prev) {
      prevLink.href = "materyal.html?m=" + encodeURIComponent(prev.id);
      setText(document.getElementById("prevTitle"), prev.title);
    } else {
      prevLink.style.display = "none";
    }

    if (next) {
      nextLink.href = "materyal.html?m=" + encodeURIComponent(next.id);
      setText(document.getElementById("nextTitle"), next.title);
    } else {
      nextLink.style.display = "none";
    }
  }

  function escapeHTML(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function toggleInfo(force) {
    var open = typeof force === "boolean" ? force : !infoPanel.classList.contains("open");
    infoPanel.classList.toggle("open", open);
    infoBtn.classList.toggle("active", open);
    infoBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  var pseudoFull = false;

  function isFullscreen() {
    return document.fullscreenElement === shell;
  }

  function fullActive() {
    return isFullscreen() || pseudoFull;
  }

  function refreshFullUI() {
    var active = fullActive();
    fullBtn.classList.toggle("active", active);
    setText(fullLabel, active ? "Çık" : "Tam ekran");
  }

  function enterPseudoFull() {
    pseudoFull = true;
    shell.classList.add("is-pseudo-full");
    refreshFullUI();
  }

  function exitPseudoFull() {
    pseudoFull = false;
    shell.classList.remove("is-pseudo-full");
    refreshFullUI();
  }

  function toggleFullscreen() {
    if (isFullscreen()) {
      document.exitFullscreen();
      return;
    }
    if (pseudoFull) {
      exitPseudoFull();
      return;
    }
    if (document.fullscreenEnabled) {
      try {
        var promise = shell.requestFullscreen();
        if (promise && promise.catch) promise.catch(enterPseudoFull);
      } catch (e) {
        enterPseudoFull();
      }
    } else {
      enterPseudoFull();
    }
  }

  function onFullscreenChange() {
    refreshFullUI();
  }

  function navigate(delta) {
    var target = MATERIALS[index + delta];
    if (target) window.location.href = "materyal.html?m=" + encodeURIComponent(target.id);
  }

  function bind() {
    infoBtn.addEventListener("click", function () { toggleInfo(); });
    document.getElementById("infoClose").addEventListener("click", function () { toggleInfo(false); });
    fullBtn.addEventListener("click", toggleFullscreen);
    document.addEventListener("fullscreenchange", onFullscreenChange);

    document.addEventListener("keydown", function (e) {
      var tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowLeft") { navigate(-1); }
      else if (e.key === "ArrowRight") { navigate(1); }
      else if (e.key === "Escape") {
        if (pseudoFull) exitPseudoFull();
        toggleInfo(false);
      }
      else if (e.key.toLowerCase() === "f") { e.preventDefault(); toggleFullscreen(); }
      else if (e.key.toLowerCase() === "i") { e.preventDefault(); toggleInfo(); }
    });

    frame.addEventListener("load", hideLoader);
    setTimeout(hideLoader, 4500);
  }

  function init() {
    if (index < 0) {
      showError();
      return;
    }

    var m = MATERIALS[index];
    var isPdf = m.type === "pdf";

    document.title = m.title + " · Temel Elektronik";
    setText(document.getElementById("vTitle"), m.title);
    setText(document.getElementById("vType"), isPdf ? "PDF" : "İnteraktif");
    setText(document.getElementById("vSub"), (CATS[m.category] || "Materyal") + " · " + m.size);

    setupInfo(m);

    stage.classList.toggle("is-pdf", isPdf);
    var pdfHint = document.getElementById("pdfHint");
    if (pdfHint) pdfHint.hidden = !isPdf;

    frame.setAttribute("allowfullscreen", "");
    frame.src = isPdf ? m.file + "#view=FitH" : m.file;

    try { localStorage.setItem("te-last", m.id); } catch (e) { /* yok say */ }

    bind();

    if (isPdf) {
      var p = loader && loader.querySelector("p");
      if (p) p.textContent = "PDF hazırlanıyor…";
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
