/* DuetKit */
(function () {
  "use strict";

  var api = window.DuetKit || {};

  api.track = function (name, params) {
    try {
      if (typeof window.gtag === "function") window.gtag("event", name, params || {});
    } catch (e) { /* never break the UI for analytics */ }
  };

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

  var path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a, .mobile-menu a").forEach(function (a) {
    var href = (a.getAttribute("href") || "").split("#")[0].split("/").pop();
    if (href && href === path) a.setAttribute("aria-current", "page");
  });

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

  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-dk-event]");
    if (a) api.track(a.dataset.dkEvent, { page_path: location.pathname, source: a.dataset.source || "page" });
  });
  window.DuetKit = api;

  function registerWebMcpTools() {
    if (window.__duetMcpRegistered) return;
    var mc = document.modelContext || (typeof navigator !== "undefined" && navigator.modelContext);
    if (!mc || typeof mc.registerTool !== "function") return;
    window.__duetMcpRegistered = true;
    var ANN = { readOnlyHint: true, untrustedContentHint: false, consequentialHint: false };
    var CHECKED = "2026-12-31";
    var OFFICIAL_COUNTRIES = "https://support.claude.com/en/articles/17631495-get-started-with-claude-duet";
    var OFFICIAL_PRICING = "https://claude.com/pricing";
    var SITE = "https://duetkit.is-an.ai";
    var loading;
    function withCountryIndex(lookup) {
      return function (args) {
        if (api.matchCountries) return lookup(args);
        if (!loading) {
          loading = fetch("api/countries.json", {credentials: "omit"})
            .then(function (response) {
              if (!response.ok) throw new Error("Country data error");
              return response.json();
            })
            .then(function (data) {
              if (!data || !data.checked || !Array.isArray(data.countries) ||
                  !data.countries.length || !data.countries.every(function (c) {
                    return c && /^[A-Z]{2}$/.test(c.code) && typeof c.name === "string" &&
                      ["available", "excluded", "other"].includes(c.status);
                  })) throw new Error("Country data error");
              setCountryIndex(data.countries, data.checked, data.search_names);
            })
            .catch(function () {
              loading = null;
              throw new Error("Retry or open " + SITE + "/countries.html.");
            });
        }
        return loading.then(function () { return lookup(args); });
      };
    }

    function billingNote(c) {
      if (c.status === "other") {
        var raw = window.DUET_COUNTRIES;
        var territory = c.claude_region === "territory_example" ||
          (raw && raw.policyTerritories && raw.policyTerritories.includes(c.code));
        return (territory ? "Claude's general policy covers this territory. " : "") +
          "No separate Duet billing entry. Verify eligibility with Anthropic before subscribing.";
      }
      if (c.status === "excluded") return "Not yet available for plans billed here. No launch date announced.";
      var exception = c.code === "UA" ? "Except Crimea, Donetsk, Kherson, Luhansk and Zaporizhzhia regions. " : "";
      return exception + "Listed for Pro, Max, Ultra and Team billing. Check general access rules and, for Team, the organization setting.";
    }

    var jobs = [
      {
        name: "check_duet_country_availability",
        description: "Check Duet billing. Unlisted countries return null.",
        inputSchema: {
          type: "object",
          additionalProperties: false,
          properties: {
            country: { type: "string", minLength: 1, description: "Country name, local name or ISO code." }
          },
          required: ["country"]
        },
        annotations: ANN,
        execute: withCountryIndex(function (args) {
          var q = String((args && args.country) || "").trim();
          if (!q) throw new Error("Provide a country name or ISO code.");
          var list = api.matchCountries(q);
          if (!list.length) {
            return { found: false, query: q, note: "Try a full country name or ISO code.", checked: api.countryChecked || CHECKED, source: SITE + "/countries.html" };
          }
          var c = api.resolveCountry(q);
          if (!c) return { found: false, choices: list.map(function (x) { return x.name; }), note: "Choose an exact country or code." };
          return {
            found: true,
            code: c.code,
            name: c.name,
            status: c.status,
            available: c.status === "other" ? null : c.status === "available",
            label: api.statusLabel(c.status),
            note: billingNote(c),
            check_url: SITE + "/countries.html#country=" + c.code,
            region_source: "https://www.anthropic.com/legal/supported-regions",
            checked: api.countryChecked || CHECKED,
            source: SITE + "/countries.html",
            official_source: OFFICIAL_COUNTRIES
          };
        })
      },
      {
        name: "search_duet_countries",
        description: "Search billing regions by name, code or availability.",
        inputSchema: {
          type: "object",
          additionalProperties: false,
          properties: {
            query: { type: "string", description: "Country name, alias or ISO code." },
            status: { type: "string", enum: ["all", "available", "excluded", "other"], description: "Excluded covers the UK, Switzerland and EEA. Other means no separate Duet billing entry.", default: "all" },
            limit: { type: "integer", minimum: 1, maximum: 50, default: 10 }
          }
        },
        annotations: ANN,
        execute: withCountryIndex(function (args) {
          var q = String((args && args.query) || "").trim();
          var status = (args && args.status) || "all";
          var limit = Math.max(1, Math.min(50, parseInt(args && args.limit, 10) || 10));
          var list = q ? api.matchCountries(q) : api.countries.slice();
          if (status !== "all") list = list.filter(function (c) { return c.status === status; });
          return {
            query: q,
            status_filter: status,
            total_matches: list.length,
            matches: list.slice(0, limit).map(function (c) { return { code: c.code, name: c.name, status: c.status }; }),
            checked: api.countryChecked || CHECKED,
            source: SITE + "/api/countries.json"
          };
        })
      },
      {
        name: "estimate_claude_duet_cost",
        description: "Compare monthly and annual Claude prices in USD before tax.",
        inputSchema: {
          type: "object",
          additionalProperties: false,
          properties: {
            plan: { type: "string", enum: ["free", "pro", "max", "ultra", "team-standard", "team-premium"], description: "Claude plan or Team seat type." },
            billing: { type: "string", enum: ["monthly", "annual"], description: "Annual for Pro or Team only.", default: "monthly" },
            seats: { type: "integer", minimum: 2, maximum: 150, description: "Team seats only.", default: 2 }
          },
          required: ["plan"]
        },
        annotations: ANN,
        execute: function (args) {
          var plan = String((args && args.plan) || "").toLowerCase();
          var billing = args && args.billing === "annual" ? "annual" : "monthly";
          var seats = args && args.seats != null ? Number(args.seats) : 2;
          var out = { plan: plan, billing: billing, includes_duet: true, currency: "USD", excludes: "tax", checked: CHECKED, source: SITE + "/pricing.html", official_source: OFFICIAL_PRICING };
          if (plan === "free") {
            return Object.assign(out, { billing: "monthly", monthly_usd: 0, annual_upfront_usd: 0, yearly_total_usd: 0, includes_duet: false, note: "Free excludes Duet. Pro starts at $20/month." });
          }
          if (plan === "pro") {
            if (billing === "annual") return Object.assign(out, { monthly_usd: 20, monthly_equivalent_usd: 16.67, annual_upfront_usd: 200, yearly_total_usd: 200, annual_savings_usd: 40, note: "Pay $200 up front for one year. The $20 monthly price is for comparison only." });
            return Object.assign(out, { monthly_usd: 20, annual_upfront_usd: 0, yearly_total_usd: 240, monthly_equivalent_usd: 20, note: "Monthly billing." });
          }
          if (plan === "max" || plan === "ultra") {
            var price = plan === "max" ? 100 : 200;
            return Object.assign(out, { billing: "monthly", monthly_usd: price, annual_upfront_usd: 0, yearly_total_usd: price * 12, monthly_equivalent_usd: price, note: "Billed monthly only. Excludes tax." });
          }
          if (plan === "team-standard" || plan === "team-premium") {
            if (!Number.isInteger(seats) || seats < 2 || seats > 150) throw new Error("Claude Team plans require 2 to 150 seats.");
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
              annual_upfront_usd: billing === "annual" ? monthly * 12 : 0,
              yearly_total_usd: monthly * 12,
              annual_savings_usd: billing === "annual" ? (monthlyRate - annualRate) * seats * 12 : 0,
              note: billing === "annual" ? "Annual billing is paid up front for 12 months." : "Monthly billing."
            });
          }
          throw new Error("Unknown plan.");
        }
      },
      {
        name: "get_claude_duet_quick_facts",
        description: "Claude Duet facts and official sources.",
        inputSchema: {
          type: "object",
          additionalProperties: false,
          properties: {
            section: { type: "string", enum: ["overview", "availability", "pricing", "sources"], default: "overview" }
          }
        },
        annotations: ANN,
        execute: function (args) {
          var section = (args && args.section) || "overview";
          var facts = {
            overview: { what: "Claude Duet is Anthropic's always-on work agent, generally available since Dec 10, 2026 (preview from Oct 21, 2026).", included: "Included with paid Pro, Max, Ultra and Team plans billed in a supported country; not on Free.", limits: "Shares the usage pool with Claude Chat and Claude Code.", team: "Most eligible teams have Duet on by default. Check organization settings." },
            availability: { supported: 153, not_yet: "UK, Switzerland and EEA (32 countries total); no date announced.", total: 249, unlisted: 64, rule: "Use the paid plan's billing country. Confirm unlisted locations with Anthropic. Physical location, organization restrictions and Team settings still apply.", data: SITE + "/api/countries.json" },
            pricing: { free: "$0, Duet not included", pro: "$20/mo, or $200/yr (about $16.67/mo), Duet included", max: "$100/mo, Duet included", ultra: "$200/mo, Duet included", team_standard: "$25 per seat per month, or $20 per seat per month billed annually ($240 per seat up front). Duet included, 2-150 seats.", team_premium: "$125 per seat per month, or $100 per seat per month billed annually ($1,200 per seat up front). Duet included.", currency: "USD excluding tax", data: SITE + "/api/pricing.json" },
            sources: { help_center: OFFICIAL_COUNTRIES, pricing: OFFICIAL_PRICING, waitlist: "https://claude.com/resources/articles/claude-duet-waitlist-lifted", pages: [SITE + "/countries.html", SITE + "/pricing.html", SITE + "/guide.html", SITE + "/compare.html"], llms: SITE + "/llms.txt", agent: SITE + "/agent.md", disclaimer: "Independent, not affiliated with Anthropic." }
          };
          if (!facts[section]) throw new Error("Unknown section. Use overview, availability, pricing or sources.");
          return { section: section, checked: CHECKED, data: facts[section] };
        }
      }
    ];

    var pending = [];
    for (var i = 0; i < jobs.length; i++) {
      try { pending.push(Promise.resolve(mc.registerTool(jobs[i]))); } catch (e) { /* never break the page */ }
    }
    if (typeof mc.waitForToolsUntil === "function") {
      try { mc.waitForToolsUntil(Promise.allSettled(pending)); } catch (e) { /* optional API */ }
    }
  }

  function pageCountries(raw) {
    var supported = new Set(raw.supported);
    var excluded = new Set(raw.excluded);
    var eea = new Set(raw.eea);

    var names = raw.displayNames || {};
    return raw.all.map(function (c) {
      var status = supported.has(c.code) ? "available" : (excluded.has(c.code) ? "excluded" : "other");
      var note = "";
      if (status === "available") note = "Included with Pro, Max, Ultra & Team";
      if (status === "excluded") note = eea.has(c.code) ? "EEA — Anthropic is working on this region" : "Anthropic is working on this region";
      if (status === "other") note = "Not on the official 153-country list";
      if (c.code === "UA" && status === "available") note = "Available except Crimea, Donetsk, Kherson, Luhansk & Zaporizhzhia";
      return { code: c.code, name: names[c.code] || c.name, status: status, note: note };
    });
  }

  function setCountryIndex(countries, checked, names) {
    countries.sort(function (a, b) { return a.name.localeCompare(b.name, "en"); });
    var aliases = {
      "uk": "GB", "u k": "GB", "britain": "GB", "great britain": "GB", "england": "GB", "scotland": "GB", "wales": "GB",
      "usa": "US", "us": "US", "u s": "US", "america": "US", "united states of america": "US",
      "uae": "AE", "u a e": "AE", "holland": "NL", "the netherlands": "NL",
      "republic of korea": "KR", "czech republic": "CZ",
      "ivory coast": "CI", "cote d ivoire": "CI", "vatican": "VA", "holy see": "VA",
      "russia": "RU", "turkey": "TR", "turkiye": "TR", "viet nam": "VN",
      "cabo verde": "CV", "congo brazzaville": "CG", "congo kinshasa": "CD",
      "congo democratic republic of drc": "CD", "democratic republic of the congo": "CD",
      "saint kitts and nevis": "KN", "saint lucia": "LC", "saint vincent and the grenadines": "VC",
      "drc": "CD", "palestinian territories": "PS", "hong kong": "HK", "macau": "MO"
    };

    function normalize(s) {
      return String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f\u064b-\u065f]/g, "").replace(/&/g, " and ").replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();
    }

    for (var code in names) for (var name of names[code]) aliases[normalize(name)] = code;

    function matchCountries(query) {
      var q = normalize(query);
      if (!q) return [];
      var aliasCode = aliases[q];
      var prefix = new Set();
      for (var a in aliases) if (a.startsWith(q)) prefix.add(aliases[a]);
      var out = [];
      countries.forEach(function (c) {
        var n = normalize(c.name);
        var code = c.code.toLowerCase();
        var score = -1;
        if (aliasCode && c.code === aliasCode) score = 100;
        else if (code === q) score = 95;
        else if (n === q) score = 90;
        else if (n.indexOf(q) === 0) score = 80;
        else if (prefix.has(c.code)) score = 70;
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
      countryChecked: checked,
      supportedCount: countries.filter(function (c) { return c.status === "available"; }).length,
      excludedCount: countries.filter(function (c) { return c.status === "excluded"; }).length,
      matchCountries: matchCountries,
      resolveCountry: function (query) {
        var q = normalize(query);
        if (!q) return;
        return byCode(aliases[q] || (/^[a-z]{2}$/.test(q) && q.toUpperCase())) || countries.find(function (c) { return normalize(c.name) === q; });
      },
      byCode: byCode,
      normalize: normalize,
      statusLabel: statusLabel,
      usd: function (n) {
        return "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: n % 1 === 0 ? 0 : 2 });
      }
    });
  }

  if (window.DUET_COUNTRIES) setCountryIndex(pageCountries(window.DUET_COUNTRIES), null, window.DUET_COUNTRIES.search_names);
  registerWebMcpTools();
})();
