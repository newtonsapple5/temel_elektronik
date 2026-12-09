/* ============================================================
   Temel Elektronik Kütüphanesi — ana sayfa mantığı
   ============================================================ */
(function () {
  "use strict";

  var SITE = window.SITE || { materials: [] };
  var MATERIALS = SITE.materials;

  var CATS = {
    ders:       { label: "Ders Notları",  short: "Ders Notu",   accent: "#2dd4bf", soft: "rgba(45, 212, 191, 0.13)" },
    simulasyon: { label: "Simülasyonlar", short: "Simülasyon",  accent: "#60a5fa", soft: "rgba(96, 165, 250, 0.14)" },
    soru:       { label: "Soru & Çözüm",  short: "Soru & Çözüm", accent: "#fbbf24", soft: "rgba(251, 191, 36, 0.13)" },
    uygulama:   { label: "Günlük Yaşam",  short: "Uygulama",    accent: "#a78bfa", soft: "rgba(167, 139, 250, 0.14)" }
  };

  var ICONS = {
    pdf: '<svg viewBox="0 0 24 24" fill="none"><path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 3v5h5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 13h6M9 16.5h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    interactive: '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M8 21h8M12 18v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="m10 8 4.4 2.6L10 13.2V8Z" fill="currentColor"/></svg>',
    open: '<svg viewBox="0 0 24 24" fill="none"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none"><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 4v11m0 0 4-4m-4 4-4-4M5 20h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none"><path d="M14 4h6v6M20 4l-9 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 14v5a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4 19V7a1.5 1.5 0 0 1 1.5-1.5H10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    empty: '<svg viewBox="0 0 24 24" fill="none" width="24" height="24"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.7"/><path d="m20 20-3.4-3.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
  };

  /* --------------------------- Kapak çizimleri --------------------------- */
  function art(kind) {
    var g = '<g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">';
    var body = "";

    switch (kind) {
      case "circuit":
        body = g +
          '<path d="M10 48h58l10-16 20 32 20-32 10 16h34" opacity=".95"/>' +
          '<path d="M10 112h44l14 14h30" opacity=".4"/>' +
          '<rect x="152" y="58" width="58" height="44" rx="7"/>' +
          '<path d="M152 70h-9M152 79h-9M152 89h-9M210 70h9M210 79h9M210 89h9" opacity=".7"/>' +
          '<path d="M168 73h24M168 83h16" opacity=".5"/>' +
          '<circle cx="78" cy="48" r="3.2" fill="currentColor" stroke="none"/>' +
          '<circle cx="152" cy="80" r="2.4" fill="currentColor" stroke="none" opacity=".75"/>' +
          '</g>';
        break;

      case "capacitor":
        body = g +
          '<path d="M14 80h56M96 80h48M170 80h56" opacity=".85"/>' +
          '<path d="M70 42v76M94 42v76" stroke-width="3"/>' +
          '<path d="M170 42v76M194 42v76" stroke-width="2.4" opacity=".4"/>' +
          '<g stroke-dasharray="4 5" opacity=".55">' +
            '<path d="M78 58h8M78 80h8M78 102h8"/>' +
            '<path d="M178 58h8M178 80h8M178 102h8"/>' +
          '</g>' +
          '<path d="M62 32v-12M56 26h12" opacity=".85"/>' +
          '<path d="M102 20h12" opacity=".85"/>' +
          '<path d="M132 52c18 18 18 38 0 56" opacity=".35"/>' +
          '</g>';
        break;

      case "waveform":
        body = g +
          '<path d="M16 124h208M16 22v102" opacity=".35"/>' +
          '<path d="M16 82c15-40 32-40 47 0s32 40 47 0 32-40 47 0 30 40 47 8 16-16 24-10" stroke-width="2.2"/>' +
          '<path d="M16 82c24 0 30 40 60 40s34-25 60-25 32 16 56 12" stroke-dasharray="5 6" opacity=".5"/>' +
          '<circle cx="63" cy="50" r="3" fill="currentColor" stroke="none"/>' +
          '<circle cx="157" cy="114" r="3" fill="currentColor" stroke="none" opacity=".7"/>' +
          '<path d="M28 34h34" opacity=".35"/>' +
          '</g>';
        break;

      case "wheatstone":
        body = g +
          '<path d="M120 20 198 82 120 144 42 82Z" stroke-width="1.8"/>' +
          '<path d="M42 82H14M198 82h28" opacity=".55"/>' +
          '<path d="M120 20V8M120 144v10" opacity=".35"/>' +
          '<g opacity=".95">' +
            '<rect x="66" y="45" width="28" height="11" rx="2" transform="rotate(-38 80 50)"/>' +
            '<rect x="146" y="45" width="28" height="11" rx="2" transform="rotate(38 160 50)"/>' +
            '<rect x="146" y="105" width="28" height="11" rx="2" transform="rotate(-38 160 110)"/>' +
            '<rect x="66" y="105" width="28" height="11" rx="2" transform="rotate(38 80 110)"/>' +
          '</g>' +
          '<circle cx="120" cy="82" r="19"/>' +
          '<path d="M120 82V67M113 91c3-3 11-3 14 0" opacity=".8"/>' +
          '<circle cx="120" cy="82" r="2.6" fill="currentColor" stroke="none"/>' +
          '<path d="M8 70v24M16 62v40" opacity=".7"/>' +
          '</g>';
        break;

      case "diode":
        body = g +
          '<path d="M14 80h38M96 80h26M148 80h78" stroke-width="1.6"/>' +
          '<path d="M52 54v52l44-26Z" fill="currentColor" fill-opacity=".16"/>' +
          '<path d="M96 54v52" stroke-width="2.6"/>' +
          '<path d="M118 80h30" opacity=".7"/>' +
          '<path d="M148 54v52M166 54v52" stroke-width="2.2" opacity=".45"/>' +
          '<path d="M16 122c8-20 16-20 24 0s16 20 24 0" opacity=".5" stroke-dasharray="4 5"/>' +
          '<path d="M164 122q10-20 20 0t20 0" opacity=".55"/>' +
          '<path d="M64 34h24M76 28v12" opacity=".4"/>' +
          '</g>';
        break;

      case "kirchhoff":
        body = g +
          '<circle cx="116" cy="82" r="5" fill="currentColor" stroke="none"/>' +
          '<path d="M116 82H34M116 82l56-40M116 82l56 40" stroke-width="1.8"/>' +
          '<path d="m42 74-8 8 8 8M164 34l10 2-2 10M164 130l10-2-2-10" opacity=".9"/>' +
          '<circle cx="34" cy="82" r="3.4" fill="currentColor" stroke="none"/>' +
          '<circle cx="178" cy="38" r="3.4" fill="currentColor" stroke="none"/>' +
          '<circle cx="178" cy="126" r="3.4" fill="currentColor" stroke="none"/>' +
          '<path d="M58 30a86 86 0 0 1 112 6" stroke-dasharray="5 7" opacity=".4"/>' +
          '<path d="M158 30l12 6-6 11" opacity=".4"/>' +
          '<text x="76" y="72" font-family="Cascadia Code, Consolas, monospace" font-size="11" fill="currentColor" stroke="none" opacity=".65">i1</text>' +
          '<text x="140" y="48" font-family="Cascadia Code, Consolas, monospace" font-size="11" fill="currentColor" stroke="none" opacity=".65">i2</text>' +
          '<text x="140" y="118" font-family="Cascadia Code, Consolas, monospace" font-size="11" fill="currentColor" stroke="none" opacity=".65">i3</text>' +
          '</g>';
        break;

      case "piezo":
        body = g +
          '<path d="M120 48 152 66v36l-32 18-32-18V66Z" stroke-width="1.9"/>' +
          '<path d="M120 40V16M106 30l14-16 14 16" opacity=".85"/>' +
          '<path d="M66 84q-12 8 0 16M56 72q-18 16 0 32" opacity=".45"/>' +
          '<path d="M174 84q12 8 0 16M184 72q18 16 0 32" opacity=".45"/>' +
          '<path d="M98 76h-8M98 90h-8M142 76h8M142 90h8" opacity=".55"/>' +
          '<path d="m134 120 0 14-8 12" opacity=".55"/>' +
          '<path d="M120 66v32" opacity=".35" stroke-dasharray="3 5"/>' +
          '<circle cx="120" cy="82" r="3" fill="currentColor" stroke="none"/>' +
          '</g>';
        break;

      case "hydro":
        body = g +
          '<path d="M82 22c17 25 29 43 29 59a29 29 0 0 1-58 0c0-16 12-34 29-59Z" stroke-width="1.8"/>' +
          '<path d="M82 118v18" opacity=".35" stroke-dasharray="4 5"/>' +
          '<circle cx="172" cy="94" r="30"/>' +
          '<g opacity=".6">' +
            '<path d="M172 64v60M142 94h60M151 73l42 42M193 73l-42 42"/>' +
          '</g>' +
          '<circle cx="172" cy="94" r="5" fill="currentColor" stroke="none"/>' +
          '<path d="M104 138c22-8 38-8 56 0" opacity=".45"/>' +
          '<path d="M126 34h18" opacity=".4"/>' +
          '</g>';
        break;

      case "door":
        body = g +
          '<rect x="48" y="34" width="74" height="96" rx="4" stroke-width="1.8"/>' +
          '<path d="M63 34v96" opacity=".4"/>' +
          '<circle cx="110" cy="84" r="3" fill="currentColor" stroke="none"/>' +
          '<path d="M142 68q16 16 0 32M154 56q28 30 0 58" opacity=".55"/>' +
          '<path d="M188 82h34" opacity=".4" stroke-dasharray="4 5"/>' +
          '<path d="m212 74 10 8-10 8"/>' +
          '<path d="M74 52h22M74 62h14" opacity=".35"/>' +
          '</g>';
        break;

      case "lab":
        body = g +
          '<rect x="34" y="76" width="172" height="50" rx="9" stroke-width="1.7"/>' +
          '<g fill="currentColor" stroke="none" opacity=".45">' +
            '<circle cx="54" cy="91" r="2.4"/><circle cx="74" cy="91" r="2.4"/><circle cx="94" cy="91" r="2.4"/><circle cx="114" cy="91" r="2.4"/><circle cx="134" cy="91" r="2.4"/><circle cx="154" cy="91" r="2.4"/><circle cx="174" cy="91" r="2.4"/><circle cx="54" cy="111" r="2.4"/><circle cx="74" cy="111" r="2.4"/><circle cx="94" cy="111" r="2.4"/><circle cx="114" cy="111" r="2.4"/><circle cx="134" cy="111" r="2.4"/><circle cx="154" cy="111" r="2.4"/><circle cx="174" cy="111" r="2.4"/>' +
          '</g>' +
          '<path d="M120 22v38M112 60h16" />' +
          '<path d="M120 96v16" opacity=".4"/>' +
          '<path d="M54 44h44M54 52h26" opacity=".35"/>' +
          '<path d="M148 34c8-14 16-14 24 0s16 14 24 0" opacity=".55"/>' +
          '</g>';
        break;

      case "notes":
        body = g +
          '<path d="M64 22h72l36 36v78a6 6 0 0 1-6 6H64a6 6 0 0 1-6-6V28a6 6 0 0 1 6-6Z" stroke-width="1.8"/>' +
          '<path d="M136 22v36h36"/>' +
          '<path d="M78 86h68M78 100h68M78 114h42" opacity=".5"/>' +
          '<path d="M78 52h36" opacity=".75"/>' +
          '<path d="M78 132h26" opacity=".3"/>' +
          '<circle cx="152" cy="122" r="12" opacity=".5"/>' +
          '<path d="m147 122 4 4 7-8" opacity=".7"/>' +
          '</g>';
        break;

      case "questions":
        body = g +
          '<rect x="42" y="42" width="106" height="86" rx="8" opacity=".35" transform="rotate(-5 95 85)"/>' +
          '<rect x="64" y="34" width="112" height="94" rx="8" stroke-width="1.8"/>' +
          '<path d="M96 72c0-11 8-17 18-17s18 6 18 16c0 8-6 11-11 15-4 3-5 5-5 10" stroke-width="2.6"/>' +
          '<circle cx="116" cy="110" r="3.4" fill="currentColor" stroke="none"/>' +
          '<path d="M76 118h22" opacity=".35"/>' +
          '<circle cx="196" cy="44" r="12" opacity=".4"/>' +
          '<path d="m190 44 4 4 8-9" opacity=".7"/>' +
          '</g>';
        break;

      case "battery":
        body = g +
          '<rect x="78" y="38" width="106" height="84" rx="9" stroke-width="1.8"/>' +
          '<path d="M78 54h106" opacity=".3"/>' +
          '<path d="M126 58 110 88h16l-8 26 26-36h-16Z" fill="currentColor" fill-opacity=".18" stroke-width="1.4"/>' +
          '<path d="M34 68v24M44 58v44M52 80h22" opacity=".7"/>' +
          '<path d="M44 42v-8M40 38h8" opacity=".6"/>' +
          '<path d="M92 66h8M92 76h8M92 86h8M92 96h8" opacity=".35"/>' +
          '<circle cx="160" cy="108" r="3" fill="currentColor" stroke="none" opacity=".5"/>' +
          '</g>';
        break;

      case "coil":
        body = g +
          '<path d="M16 80h20M152 80h70" stroke-width="1.6"/>' +
          '<path d="M36 80c0-22 26-22 26 0 0-22 26-22 26 0 0-22 26-22 26 0 0-22 26-22 26 0" stroke-width="1.8"/>' +
          '<path d="M44 68h84M44 92h84" opacity=".3"/>' +
          '<path d="M152 56v48M170 56v48" stroke-width="2.4"/>' +
          '<path d="M132 40c8-12 20-12 28 0" opacity=".4"/>' +
          '<path d="M126 50c14-22 38-22 52 0" opacity=".3"/>' +
          '</g>';
        break;

      case "conductor":
        body = g +
          '<g opacity=".4">' +
            '<path d="M62 58 102 38 142 58 142 98 102 118 62 98Z"/>' +
            '<path d="M102 38v80M62 58l80 40M142 58l-80 40"/>' +
          '</g>' +
          '<g fill="currentColor" stroke="none">' +
            '<circle cx="62" cy="58" r="4"/><circle cx="102" cy="38" r="4"/><circle cx="142" cy="58" r="4"/><circle cx="142" cy="98" r="4"/><circle cx="102" cy="118" r="4"/><circle cx="62" cy="98" r="4"/>' +
          '</g>' +
          '<circle cx="182" cy="78" r="4" fill="currentColor" stroke="none"/>' +
          '<path d="M182 78h34M206 70l10 8-10 8" opacity=".8"/>' +
          '<path d="M158 44c10-10 18-10 28 0" opacity=".35"/>' +
          '</g>';
        break;

      default:
        body = g + '<circle cx="120" cy="80" r="36"/><path d="M96 80h48M120 56v48" opacity=".5"/></g>';
    }

    return '<svg viewBox="0 0 240 160" fill="none" aria-hidden="true">' + body + '</svg>';
  }

  /* ------------------------------ Yardımcılar ------------------------------ */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function norm(str) {
    return String(str || "")
      .toLocaleLowerCase("tr-TR")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ı/g, "i")
      .replace(/ş/g, "s")
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c");
  }

  function viewerUrl(id) {
    return "materyal.html?m=" + encodeURIComponent(id);
  }

  function catOf(id) {
    return CATS[id] || CATS.ders;
  }

  /* -------------------------------- Durum -------------------------------- */
  var params = new URLSearchParams(window.location.search);
  var state = {
    query: params.get("q") || "",
    type: params.get("tur") === "pdf" || params.get("tur") === "interactive" ? params.get("tur") : "all",
    category: CATS[params.get("kategori")] ? params.get("kategori") : "all"
  };

  var els = {
    grid: document.getElementById("materialGrid"),
    chips: document.getElementById("categoryChips"),
    search: document.getElementById("searchInput"),
    clear: document.getElementById("searchClear"),
    results: document.getElementById("resultsLine"),
    reset: document.getElementById("resetBtn"),
    typeButtons: Array.prototype.slice.call(document.querySelectorAll(".seg-btn[data-type]"))
  };

  if (els.search) els.search.value = state.query;

  function filtered() {
    var q = norm(state.query).trim();
    var words = q ? q.split(/\s+/).filter(Boolean) : [];

    return MATERIALS.filter(function (m) {
      if (state.type !== "all" && m.type !== state.type) return false;
      if (state.category !== "all" && m.category !== state.category) return false;
      if (!words.length) return true;
      var hay = norm([
        m.title, m.desc, m.meta, m.format, m.type,
        catOf(m.category).label,
        (m.topics || []).join(" ")
      ].join(" "));
      return words.every(function (w) { return hay.indexOf(w) !== -1; });
    });
  }

  /* -------------------------------- Çipler -------------------------------- */
  function renderChips() {
    if (!els.chips) return;

    var counts = { all: MATERIALS.length };
    MATERIALS.forEach(function (m) { counts[m.category] = (counts[m.category] || 0) + 1; });

    var keys = ["all"].concat(Object.keys(CATS));
    els.chips.innerHTML = keys.map(function (key) {
      var label = key === "all" ? "Tümü" : CATS[key].label;
      return '<button class="chip' + (state.category === key ? " active" : "") + '" type="button" data-cat="' + key + '">' +
        esc(label) + '<span class="chip-count">' + (counts[key] || 0) + '</span></button>';
    }).join("");

    els.chips.querySelectorAll(".chip").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.category = btn.getAttribute("data-cat");
        renderChips();
        render();
      });
    });
  }

  /* -------------------------------- Kartlar -------------------------------- */
  function cardHTML(m, index) {
    var cat = catOf(m.category);
    var isPdf = m.type === "pdf";
    var topics = (m.topics || []).slice(0, 4);
    var extra = (m.topics || []).length - topics.length;
    var typeLabel = isPdf ? "PDF" : "İnteraktif";
    var metaLabel = isPdf ? "PDF belgesi" : "İnteraktif materyal";
    var secondary = isPdf
      ? '<a class="icon-btn" href="' + esc(m.file) + '" download title="PDF indir" aria-label="PDF indir">' + ICONS.download + '</a>'
      : '<a class="icon-btn" href="' + esc(m.file) + '" target="_blank" rel="noopener" title="Yeni sekmede aç" aria-label="Yeni sekmede aç">' + ICONS.external + '</a>';

    return '<article class="card" data-type="' + esc(m.type) + '" data-category="' + esc(m.category) + '" style="--accent:' + cat.accent + ';--accent-soft:' + cat.soft + '">' +
      '<a class="cover" href="' + esc(viewerUrl(m.id)) + '">' +
        '<span class="cover-art" aria-hidden="true">' + art(m.art) + '</span>' +
        '<span class="cover-type" aria-hidden="true">' + (isPdf ? ICONS.pdf : ICONS.interactive) + typeLabel + '</span>' +
        '<span class="cover-index" aria-hidden="true">' + String(index + 1).padStart(2, "0") + '</span>' +
        '<span class="cover-cat" aria-hidden="true">' + esc(cat.short) + '</span>' +
        '<span class="sr-only">' + esc(m.title) + '</span>' +
      '</a>' +
      '<div class="card-body">' +
        '<h3 class="card-title"><a href="' + esc(viewerUrl(m.id)) + '">' + esc(m.title) + '</a></h3>' +
        '<p class="card-desc">' + esc(m.desc) + '</p>' +
        '<div class="card-topics">' +
          topics.map(function (t) { return '<span class="topic">' + esc(t) + '</span>'; }).join("") +
          (extra > 0 ? '<span class="topic">+' + extra + '</span>' : "") +
        '</div>' +
        '<div class="card-foot">' +
          '<span class="card-meta" title="' + esc(metaLabel) + '"><span class="fmt">' + esc(m.format) + '</span>' + esc(m.size) + '</span>' +
          '<div class="card-actions">' +
            '<a class="btn-open" href="' + esc(viewerUrl(m.id)) + '">Görüntüle' + ICONS.play + '</a>' +
            secondary +
          '</div>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function emptyHTML() {
    return '<div class="empty-state">' +
      '<span class="empty-icon">' + ICONS.empty + '</span>' +
      '<h3>Sonuç bulunamadı</h3>' +
      '<p>Aramanızı kısaltmayı veya filtreleri sıfırlamayı deneyin.</p>' +
    '</div>';
  }

  function render() {
    if (!els.grid) return;
    var items = filtered();

    if (!items.length) {
      els.grid.innerHTML = emptyHTML();
    } else {
      els.grid.innerHTML = items.map(function (m) {
        return cardHTML(m, MATERIALS.indexOf(m));
      }).join("");
    }

    var active = state.query || state.type !== "all" || state.category !== "all";
    if (els.reset) els.reset.hidden = !active;

    if (els.results) {
      var label = items.length === 1 ? "materyal" : "materyal";
      els.results.innerHTML = '<span><strong>' + items.length + '</strong> ' + label + ' gösteriliyor' +
        (items.length !== MATERIALS.length ? ' · toplam ' + MATERIALS.length : '') + '</span>';
    }

    els.typeButtons.forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-type") === state.type);
    });

    if (els.clear) els.clear.classList.toggle("visible", !!state.query);

    syncURL();
  }

  function syncURL() {
    var p = new URLSearchParams();
    if (state.query) p.set("q", state.query);
    if (state.type !== "all") p.set("tur", state.type);
    if (state.category !== "all") p.set("kategori", state.category);
    var qs = p.toString();
    try {
      var hash = window.location.hash || "";
      history.replaceState(null, "", (qs ? "?" + qs : window.location.pathname) + hash);
    } catch (e) { /* file:// bazı tarayıcılarda kısıtlı olabilir */ }
  }

  /* ------------------------------- İstatistik ------------------------------- */
  function renderStats() {
    var total = MATERIALS.length;
    var interactive = MATERIALS.filter(function (m) { return m.type === "interactive"; }).length;
    var pdf = MATERIALS.filter(function (m) { return m.type === "pdf"; }).length;

    document.querySelectorAll('[data-stat="total"]').forEach(function (el) { el.textContent = total; });
    document.querySelectorAll('[data-stat="interactive"]').forEach(function (el) { el.textContent = interactive; });
    document.querySelectorAll('[data-stat="pdf"]').forEach(function (el) { el.textContent = pdf; });
  }

  /* -------------------------- Son görüntülenen -------------------------- */
  function renderLastViewed() {
    var lastId;
    try { lastId = localStorage.getItem("te-last"); } catch (e) { return; }
    if (!lastId) return;
    var m = MATERIALS.filter(function (x) { return x.id === lastId; })[0];
    if (!m) return;

    var host = document.querySelector(".hero-stats");
    if (!host) return;

    var a = document.createElement("a");
    a.className = "hero-last";
    a.href = viewerUrl(m.id);
    a.innerHTML = '<span class="hero-last-label">Son bıraktığınız yer</span><span class="hero-last-title">' + esc(m.title) + '</span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m0 0-5-5m5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    host.insertAdjacentElement("afterend", a);
  }

  /* -------------------------------- Olaylar -------------------------------- */
  function bind() {
    if (els.search) {
      els.search.addEventListener("input", function () {
        state.query = els.search.value;
        render();
      });
    }

    if (els.clear) {
      els.clear.addEventListener("click", function () {
        state.query = "";
        if (els.search) { els.search.value = ""; els.search.focus(); }
        render();
      });
    }

    els.typeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.type = btn.getAttribute("data-type") || "all";
        render();
      });
    });

    if (els.reset) {
      els.reset.addEventListener("click", function () {
        state.query = "";
        state.type = "all";
        state.category = "all";
        if (els.search) els.search.value = "";
        renderChips();
        render();
      });
    }

    document.addEventListener("keydown", function (e) {
      var tag = (document.activeElement && document.activeElement.tagName) || "";
      var typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        if (els.search) els.search.focus();
      }
      if (e.key === "Escape" && document.activeElement === els.search) {
        state.query = "";
        els.search.value = "";
        render();
        els.search.blur();
      }
    });

    var top = document.getElementById("backToTop");
    if (top) {
      top.addEventListener("click", function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* -------------------------------- Başlat -------------------------------- */
  function init() {
    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    renderStats();
    renderChips();
    render();
    renderLastViewed();
    bind();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
