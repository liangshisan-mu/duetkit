/* DuetKit shared helpers */
(function () {
  "use strict";

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("mobile-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  // Active nav state (also set server-side via aria-current where helpful)
  var path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a, .mobile-menu a").forEach(function (a) {
    var href = (a.getAttribute("href") || "").split("#")[0].split("/").pop();
    if (href && href === path) a.setAttribute("aria-current", "page");
  });

  if (!window.DUET_COUNTRIES) return;
  var raw = window.DUET_COUNTRIES;
  var supported = new Set(raw.supported);
  var excluded = new Set(raw.excluded);
  var eea = new Set(raw.eea);

  var nameOverrides = {
    US: "United States", GB: "United Kingdom", KR: "South Korea", KP: "North Korea",
    RU: "Russia", VN: "Vietnam", TR: "Türkiye (Turkey)", CI: "Côte d'Ivoire", CZ: "Czechia",
    CD: "DR Congo", CG: "Republic of the Congo", PS: "Palestine", TW: "Taiwan",
    VA: "Vatican City", AE: "United Arab Emirates", BO: "Bolivia", BN: "Brunei", LA: "Laos",
    MD: "Moldova", TZ: "Tanzania", VE: "Venezuela", IR: "Iran", SY: "Syria",
    HK: "Hong Kong", MO: "Macao", PR: "Puerto Rico"
  };
  var displayNames = null;
  try {
    displayNames = new Intl.DisplayNames(["en"], { type: "region" });
  } catch (e) { /* older browser */ }

  function niceName(c) {
    if (nameOverrides[c.code]) return nameOverrides[c.code];
    if (displayNames) {
      try { var n = displayNames.of(c.code); if (n && n !== c.code) return n; } catch (e) {}
    }
    return c.name;
  }

  var countries = raw.all.map(function (c) {
    var status = supported.has(c.code) ? "available" : (excluded.has(c.code) ? "excluded" : "other");
    var note = "";
    if (status === "available") note = "Included with Pro, Max, Ultra & Team";
    if (status === "excluded") note = eea.has(c.code) ? "EEA — Anthropic is working on this region" : "Anthropic is working on this region";
    if (status === "other") note = "Not on the official 153-country list";
    if (c.code === "UA" && status === "available") note = "Available except Crimea, Donetsk, Kherson, Luhansk & Zaporizhzhia";
    return { code: c.code, name: niceName(c), status: status, note: note };
  }).sort(function (a, b) { return a.name.localeCompare(b.name, "en"); });

  var aliases = {
    "uk": "GB", "u k": "GB", "britain": "GB", "great britain": "GB", "england": "GB", "scotland": "GB", "wales": "GB",
    "usa": "US", "us": "US", "u s": "US", "america": "US", "united states of america": "US",
    "uae": "AE", "u a e": "AE", "holland": "NL", "the netherlands": "NL",
    "korea": "KR", "republic of korea": "KR", "czech republic": "CZ",
    "ivory coast": "CI", "cote d ivoire": "CI", "vatican": "VA", "holy see": "VA",
    "russia": "RU", "turkey": "TR", "türkiye": "TR", "viet nam": "VN",
    "drc": "CD", "congo": "CG", "palestinian territories": "PS", "hong kong": "HK", "macau": "MO"
  };

  function normalize(s) {
    return (s || "").toString().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  }

  function matchCountries(query) {
    var q = normalize(query);
    if (!q) return [];
    var aliasCode = aliases[q];
    var out = [];
    countries.forEach(function (c) {
      var n = normalize(c.name);
      var code = c.code.toLowerCase();
      var score = -1;
      if (aliasCode && c.code === aliasCode) score = 100;
      else if (code === q) score = 95;
      else if (n === q) score = 90;
      else if (n.indexOf(q) === 0) score = 80;
      else if (n.indexOf(q) > -1) score = 60;
      else if (code.indexOf(q) === 0) score = 40;
      if (score >= 0) out.push({ c: c, score: score });
    });
    out.sort(function (a, b) { return b.score - a.score || a.c.name.localeCompare(b.c.name, "en"); });
    return out.map(function (x) { return x.c; });
  }

  function byCode(code) {
    return countries.find(function (c) { return c.code === code; });
  }

  function statusLabel(s) {
    if (s === "available") return "Available";
    if (s === "excluded") return "Not yet";
    return "Not listed";
  }

  window.DuetKit = {
    countries: countries,
    supportedCount: supported.size,
    excludedCount: excluded.size,
    matchCountries: matchCountries,
    byCode: byCode,
    normalize: normalize,
    statusLabel: statusLabel,
    usd: function (n) {
      return "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: n % 1 === 0 ? 0 : 2 });
    }
  };
})();