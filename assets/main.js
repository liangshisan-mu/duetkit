/* DuetKit shared helpers: theme toggle, analytics events, navigation, country data. */
(function () {
  "use strict";

  var api = window.DuetKit || {};

  // Analytics helper — safe no-op when gtag is blocked or absent.
  // Funnel: page_view -> country_check -> pricing_calc -> outbound_official
  api.track = function (name, params) {
    try {
      if (typeof window.gtag === "function") window.gtag("event", name, params || {});
    } catch (e) { /* never break the UI for analytics */ }
  };

  // ---------- Theme (light / dark) ----------
  var root = document.documentElement;
  var themeMeta = document.querySelector('meta[name="theme-color"]:not([media])');

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function syncToggleLabel() {
    var theme = currentTheme();
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      var next = theme === "dark" ? "light" : "dark";
      btn.setAttribute("aria-label", "Switch to " + next + " theme");
      btn.setAttribute("title", "Switch to " + next + " theme");
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    });
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (themeMeta) themeMeta.setAttribute("content", theme === "dark" ? "#061326" : "#1558e0");
    if (persist) {
      try { localStorage.setItem("duetkit-theme", theme); } catch (e) {}
    }
    syncToggleLabel();
  }

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      applyTheme(next, true);
      api.track("theme_toggle", { theme: next });
    });
  });
  syncToggleLabel();

  // ---------- Mobile navigation ----------
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("mobile-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
        toggle.focus();
      }
    });
  }

  // Active nav state (also set server-side via aria-current where helpful)
  var path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a, .mobile-menu a").forEach(function (a) {
    var href = (a.getAttribute("href") || "").split("#")[0].split("/").pop();
    if (href && href === path) a.setAttribute("aria-current", "page");
  });

  // ---------- Outbound official-link tracking ----------
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (!/^https?:\/\//i.test(href)) return;
    var host = "";
    try { host = new URL(href).hostname.replace(/^www\./, ""); } catch (err) { return; }
    if (/(^|\.)(claude\.com|claude\.ai|anthropic\.com)$/.test(host)) {
      api.track("outbound_official", {
        link_url: href,
        link_text: (a.textContent || "").trim().slice(0, 80),
        page_path: location.pathname
      });
    }
  });

  window.DuetKit = api;

  // ---------- WebMCP tools (browser agents) ----------
  function registerWebMcpTools() {
    if (window.__duetMcpRegistered) return;
    var mc = document.modelContext || (typeof navigator !== "undefined" && navigator.modelContext);
    if (!mc || typeof mc.registerTool !== "function") return;
    window.__duetMcpRegistered = true;
    var ANN = { readOnlyHint: true, untrustedContentHint: false, consequentialHint: false };
    var CHECKED = "2026-12-16";
    var OFFICIAL_COUNTRIES = "https://support.claude.com/en/articles/17631495-get-started-with-claude-duet";
    var OFFICIAL_PRICING = "https://claude.com/pricing";
    var SITE = "https://duetkit.is-an.ai";
    var NO_DATA = "Country data is not loaded on this page. Fetch " + SITE + "/api/countries.json or open " + SITE + "/countries.html.";

    function register(spec) {
      if (document.modelContext && typeof document.modelContext.registerTool === "function") {
        return document.modelContext.registerTool(spec);
      }
      if (typeof navigator !== "undefined" && navigator.modelContext && typeof navigator.modelContext.registerTool === "function") {
        return navigator.modelContext.registerTool(spec);
      }
    }

    var jobs = [
      {
        name: "check_duet_country_availability",
        description: "Check if Claude Duet is available in a country using DuetKit's 249-country dataset (153 available, 32 not yet, 64 not listed). Use when asked whether Claude Duet works in a country or billing country. Returns status, note, checked date and source.",
        inputSchema: {
          type: "object",
          additionalProperties: false,
          properties: {
            country: { type: "string", minLength: 1, description: "Country name, alias or ISO 3166-1 alpha-2 code, e.g. 'United Kingdom', 'UK', 'GB'." }
          },
          required: ["country"]
        },
        annotations: ANN,
        execute: function (args) {
          var q = String((args && args.country) || "").trim();
          if (!q) throw new Error("Provide a country name or ISO code.");
          if (typeof api.matchCountries !== "function") {
            throw new Error(NO_DATA);
          }
          var list = api.matchCountries(q);
          if (!list.length) {
            return { found: false, query: q, note: "No matching country or region in the 249-entry list. Try the full English name or ISO code.", checked: CHECKED, source: SITE + "/countries.html" };
          }
          var c = list[0];
          return {
            found: true,
            code: c.code,
            name: c.name,
            status: c.status,
            available: c.status === "available",
            label: api.statusLabel(c.status),
            note: c.note,
            checked: CHECKED,
            source: SITE + "/countries.html",
            official_source: OFFICIAL_COUNTRIES
          };
        }
      },
      {
        name: "search_duet_countries",
        description: "Search or filter the 249-country Claude Duet availability dataset by name, alias or status (available, excluded, other). Use for lists such as 'which EEA countries are excluded' or 'does Duet work in India, Japan or Brazil'.",
        inputSchema: {
          type: "object",
          additionalProperties: false,
          properties: {
            query: { type: "string", description: "Country name, alias or ISO code fragment. Leave empty to list by status." },
            status: { type: "string", enum: ["all", "available", "excluded", "other"], description: "Status filter: available, excluded (UK, Switzerland, EEA), other, or all.", default: "all" },
            limit: { type: "integer", minimum: 1, maximum: 50, description: "Maximum matches to return (1-50).", default: 10 }
          }
        },
        annotations: ANN,
        execute: function (args) {
          var q = String((args && args.query) || "").trim();
          var status = (args && args.status) || "all";
          var limit = Math.max(1, Math.min(50, parseInt(args && args.limit, 10) || 10));
          if (typeof api.matchCountries !== "function") {
            throw new Error(NO_DATA);
          }
          var list = q ? api.matchCountries(q) : api.countries.slice();
          if (status !== "all") list = list.filter(function (c) { return c.status === status; });
          return {
            query: q,
            status_filter: status,
            total_matches: list.length,
            matches: list.slice(0, limit).map(function (c) { return { code: c.code, name: c.name, status: c.status }; }),
            checked: CHECKED,
            source: SITE + "/api/countries.json"
          };
        }
      },
      {
        name: "estimate_claude_duet_cost",
        description: "Estimate the monthly or annual cost of a Claude plan and whether Claude Duet is included. Covers Free, Pro, Max, Ultra and Team Standard/Premium per seat. USD, excluding tax, checked December 16, 2026. Use for 'how much does Claude Duet cost' or 'cheapest plan with Duet'.",
        inputSchema: {
          type: "object",
          additionalProperties: false,
          properties: {
            plan: { type: "string", enum: ["free", "pro", "max", "ultra", "team-standard", "team-premium"], description: "Claude plan. free has no Claude Duet; team tiers are priced per seat." },
            billing: { type: "string", enum: ["monthly", "annual"], description: "Billing cadence. Annual is offered for Pro, Team Standard and Team Premium only.", default: "monthly" },
            seats: { type: "integer", minimum: 2, maximum: 150, description: "Seats for team plans (2-150). Ignored for individual plans.", default: 2 }
          },
          required: ["plan"]
        },
        annotations: ANN,
        execute: function (args) {
          var plan = String((args && args.plan) || "").toLowerCase();
          var billing = args && args.billing === "annual" ? "annual" : "monthly";
          var seats = parseInt(args && args.seats, 10) || 2;
          var out = { plan: plan, billing: billing, includes_duet: true, currency: "USD", excludes: "tax", checked: CHECKED, source: SITE + "/pricing.html", official_source: OFFICIAL_PRICING };
          if (plan === "free") {
            return Object.assign(out, { billing: "monthly", monthly_usd: 0, annual_upfront_usd: 0, includes_duet: false, note: "Claude Free does not include Claude Duet. The cheapest plan with Duet is Claude Pro at $20/month." });
          }
          if (plan === "pro") {
            if (billing === "annual") return Object.assign(out, { monthly_usd: 20, monthly_equivalent_usd: 16.67, annual_upfront_usd: 200, annual_savings_usd: 40, note: "Pro annual billing is $200 up front, equivalent to about $16.67/month." });
            return Object.assign(out, { monthly_usd: 20, annual_upfront_usd: 240, monthly_equivalent_usd: 20, note: "Pro billed monthly at $20; annual billing ($200 up front) drops it to about $16.67/month." });
          }
          if (plan === "max" || plan === "ultra") {
            var price = plan === "max" ? 100 : 200;
            return Object.assign(out, { billing: "monthly", monthly_usd: price, annual_upfront_usd: price * 12, monthly_equivalent_usd: price, note: "Billed monthly only. Excludes tax." });
          }
          if (plan === "team-standard" || plan === "team-premium") {
            if (!(seats >= 2 && seats <= 150)) throw new Error("Claude Team plans require 2 to 150 seats.");
            var isStd = plan === "team-standard";
            var monthlyRate = isStd ? 25 : 125;
            var annualRate = isStd ? 20 : 100;
            var rate = billing === "annual" ? annualRate : monthlyRate;
            var monthly = rate * seats;
            return Object.assign(out, {
              seats: seats,
              per_seat_monthly_usd: rate,
              monthly_usd: monthly,
              monthly_equivalent_usd: monthly,
              annual_upfront_usd: billing === "annual" ? monthly * 12 : monthly * 12,
              annual_savings_usd: billing === "annual" ? (monthlyRate - annualRate) * seats * 12 : 0,
              note: billing === "annual" ? "Annual billing is paid up front for 12 months." : "Billed monthly; switch to annual billing to save per seat."
            });
          }
          throw new Error("Unknown plan. Use free, pro, max, ultra, team-standard or team-premium.");
        }
      },
      {
        name: "get_claude_duet_quick_facts",
        description: "Return DuetKit's checked quick reference for Claude Duet: availability, prices, launch dates, key links and official Anthropic sources. Use for general questions like 'what is Claude Duet' or 'when did it launch'.",
        inputSchema: {
          type: "object",
          additionalProperties: false,
          properties: {
            section: { type: "string", enum: ["overview", "availability", "pricing", "sources"], description: "Quick-reference section to return.", default: "overview" }
          }
        },
        annotations: ANN,
        execute: function (args) {
          var section = (args && args.section) || "overview";
          var facts = {
            overview: { what: "Claude Duet is Anthropic's always-on work agent, generally available since Dec 10, 2026 (preview from Oct 21, 2026).", included: "Included with paid Pro, Max, Ultra and Team plans billed in a supported country; not on Free.", limits: "Shares the usage pool with Claude Chat and Claude Code.", team: "Team plans enable Duet by default on Dec 17, 2026 unless an owner opts out." },
            availability: { supported: 153, not_yet: "UK, Switzerland and EEA (32 countries total); no date announced.", total: 249, rule: "Eligibility follows the billing country of the paid plan.", data: SITE + "/api/countries.json" },
            pricing: { free: "$0, Duet not included", pro: "$20/mo, or $200/yr (about $16.67/mo), Duet included", max: "$100/mo, Duet included", ultra: "$200/mo, Duet included", team_standard: "$25/seat/mo or $20 annual, Duet included, 2-150 seats", team_premium: "$125/seat/mo or $100 annual, Duet included", currency: "USD excluding tax", data: SITE + "/api/pricing.json" },
            sources: { help_center: OFFICIAL_COUNTRIES, pricing: OFFICIAL_PRICING, waitlist: "https://claude.com/resources/articles/claude-duet-waitlist-lifted", pages: [SITE + "/countries.html", SITE + "/pricing.html", SITE + "/guide.html", SITE + "/compare.html"], llms: SITE + "/llms.txt", agent: SITE + "/agent.md", disclaimer: "Independent, not affiliated with Anthropic." }
          };
          if (!facts[section]) throw new Error("Unknown section. Use overview, availability, pricing or sources.");
          return { section: section, checked: CHECKED, data: facts[section] };
        }
      }
    ];

    var pending = [];
    for (var i = 0; i < jobs.length; i++) {
      try { pending.push(Promise.resolve(register(jobs[i]))); } catch (e) { /* never break the page */ }
    }
    if (typeof mc.waitForToolsUntil === "function") {
      try { mc.waitForToolsUntil(Promise.allSettled(pending)); } catch (e) { /* optional API */ }
    }
  }
  registerWebMcpTools();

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

  Object.assign(api, {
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
  });
  window.DuetKit = api;
})();