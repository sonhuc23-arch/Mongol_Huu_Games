/* =====================================================================
   MONGOL_HUU GAMES — MAIN SCRIPT
   ---------------------------------------------------------------------
   Builds the game cards, filters, detail pages, contact links and the
   mobile menu. Game data comes from js/games.js. Text comes from
   js/language.js.
   ===================================================================== */

/* =====================================================================
   SITE SETTINGS — EDIT HERE
   Put your real email address and social media links between the quotes.
   Anything left as "" is shown on the site as a clearly marked
   placeholder and is never clickable, so visitors never get a dead link.
   ===================================================================== */
var SITE = {
  email: "",        // Example: "hello@yourstudio.com"
  social: [
    { id: "facebook",  name: "Facebook",  url: "" },   // Example: "https://www.facebook.com/yourpage"
    { id: "instagram", name: "Instagram", url: "" },   // Example: "https://www.instagram.com/yourname"
    { id: "youtube",   name: "YouTube",   url: "" },   // Example: "https://www.youtube.com/@yourchannel"
    { id: "tiktok",    name: "TikTok",    url: "" },   // Example: "https://www.tiktok.com/@yourname"
    { id: "discord",   name: "Discord",   url: "" },   // Example: "https://discord.gg/yourinvite"
    { id: "github",    name: "GitHub",    url: "" }    // Example: "https://github.com/yourname"
  ]
};

(function () {
  "use strict";

  var I = window.MH_I18N;
  if (!I) return;
  var t = I.t;
  var pick = I.pick;

  var GENRE_ORDER = ["strategy", "action", "adventure", "survival", "puzzle", "simulation", "rpg", "platformer", "shooter", "historical", "experimental"];
  var PLATFORM_ORDER = ["windows", "browser"];
  var STATUSES = ["released", "early-access", "in-development", "coming-soon"];
  var REQ_ORDER = ["os", "processor", "memory", "graphics", "storage", "browser", "other"];
  var FALLBACK_IMAGE = "assets/images/placeholder-cover.svg";

  /* ------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------ */
  function esc(value) {
    return String(value === undefined || value === null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function toArray(value) {
    if (Array.isArray(value)) return value.filter(Boolean);
    return value ? [value] : [];
  }

  // Only relative paths or https:// images are allowed.
  function safeImage(path) {
    if (typeof path !== "string" || !path.trim()) return FALLBACK_IMAGE;
    var p = path.trim();
    if (/^https:\/\//i.test(p)) return p;
    if (/^[a-z][a-z0-9+.-]*:/i.test(p) || p.indexOf("//") === 0) return FALLBACK_IMAGE;
    return p.replace(/^\/+/, ""); // keep paths relative for GitHub project pages
  }

  // A real download must be a GitHub Releases link to a .zip file.
  var RELEASE_ZIP = /^https:\/\/github\.com\/[^\/\s]+\/[^\/\s]+\/releases\/(?:download\/[^\/\s]+|latest\/download)\/[^\/\s?#]+\.zip(?:[?#].*)?$/i;

  function downloadUrl(game) {
    var url = typeof game.downloadUrl === "string" ? game.downloadUrl.trim() : "";
    if (!url) return "";
    if (RELEASE_ZIP.test(url)) return url;
    if (window.console) {
      console.warn('[Mongol_Huu Games] "' + game.id + '": downloadUrl is not a GitHub Releases .zip link, so "Coming Soon" is shown instead. Expected format: https://github.com/USERNAME/REPOSITORY/releases/download/TAG/FILE.zip');
    }
    return "";
  }

  function playUrl(game) {
    var url = typeof game.playUrl === "string" ? game.playUrl.trim() : "";
    return /^https:\/\/[^\s]+$/i.test(url) ? url : "";
  }

  function label(prefix, id) {
    return I.has(prefix + id) ? t(prefix + id) : id;
  }

  function listLabel(prefix, ids) {
    return toArray(ids).map(function (id) { return label(prefix, id); }).join(", ");
  }

  function statusOf(game) {
    return STATUSES.indexOf(game.status) !== -1 ? game.status : "in-development";
  }

  function formatDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    if (!m) return "";
    var y = +m[1], mo = +m[2], d = +m[3];
    if (I.getLang() === "mn") return y + " оны " + mo + "-р сарын " + d;
    try {
      return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
        .format(new Date(Date.UTC(y, mo - 1, d)));
    } catch (e) {
      return iso;
    }
  }

  function detailHref(game) {
    return "game.html?id=" + encodeURIComponent(game.id);
  }

  function normalize(game) {
    return {
      raw: game,
      id: String(game.id),
      sample: !!game.sample,
      featured: !!game.featured,
      title: game.title,
      shortDescription: game.shortDescription,
      description: game.description,
      features: game.features,
      cover: safeImage(game.cover),
      screenshots: toArray(game.screenshots).map(safeImage),
      genre: toArray(game.genre),
      platform: toArray(game.platform),
      version: game.version ? String(game.version) : "",
      fileSize: game.fileSize ? String(game.fileSize) : "",
      releaseDate: game.releaseDate || "",
      status: statusOf(game),
      download: downloadUrl(game),
      play: playUrl(game),
      requirements: game.requirements || null
    };
  }

  var GAMES = (Array.isArray(window.MH_GAMES) ? window.MH_GAMES : [])
    .filter(function (g) { return g && g.id && g.title; })
    .map(normalize);

  /* ------------------------------------------------------------------
     Icons (inline SVG, no external requests)
     ------------------------------------------------------------------ */
  var ICON = {
    download: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 19h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    clock: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    play: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
    back: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    windows: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5l7.5-1v7H3zM11.5 4.4 21 3v8.5h-9.5zM3 12.5h7.5v7L3 18.5zM11.5 12.5H21V21l-9.5-1.4z" fill="currentColor"/></svg>',
    browser: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 9h18" stroke="currentColor" stroke-width="2"/><circle cx="6.2" cy="6.8" r=".9" fill="currentColor"/><circle cx="9" cy="6.8" r=".9" fill="currentColor"/></svg>',
    mail: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>'
  };

  var SOCIAL_ICON = {
    facebook: '<path d="M14 8.5V7c0-.8.5-1 1-1h2V2.5h-3c-3 0-4 2-4 4.3v1.7H7.5V12H10v9.5h4V12h2.7l.5-3.5z" fill="currentColor"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/>',
    youtube: '<path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8zM10 15V9l5.2 3z" fill="currentColor"/>',
    tiktok: '<path d="M16.5 3c.3 2.2 1.7 3.7 4 3.9v3.3a7.4 7.4 0 0 1-4-1.3v6.3a5.8 5.8 0 1 1-5.8-5.8c.3 0 .6 0 .9.1v3.4a2.5 2.5 0 1 0 1.6 2.3V3z" fill="currentColor"/>',
    discord: '<path d="M19 5.6A16 16 0 0 0 15 4.4l-.5 1a15 15 0 0 0-5 0l-.5-1a16 16 0 0 0-4 1.2C2.5 9.4 1.8 13 2.1 16.6a16 16 0 0 0 4.9 2.5l1-1.7a10 10 0 0 1-1.6-.8l.4-.3a11.5 11.5 0 0 0 10.4 0l.4.3-1.6.8 1 1.7a16 16 0 0 0 4.9-2.5c.4-4.2-.7-7.8-2.9-11zM8.8 14.4c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm6.4 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z" fill="currentColor"/>',
    github: '<path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.7c-2.7.6-3.2-1.2-3.2-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.1-.2-4.4-1.1-4.4-4.8 0-1 .4-1.9 1-2.6-.1-.3-.4-1.2.1-2.6 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.4.2 2.3.1 2.6.6.7 1 1.6 1 2.6 0 3.7-2.3 4.5-4.4 4.8.3.3.6.8.6 1.6v2.4c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z" fill="currentColor"/>'
  };

  function socialIcon(id) {
    return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (SOCIAL_ICON[id] || '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/>') + "</svg>";
  }

  /* ------------------------------------------------------------------
     Shared pieces
     ------------------------------------------------------------------ */
  function statusHTML(game) {
    return '<span class="status status--' + game.status + '"><span class="status__dot" aria-hidden="true"></span>' + esc(t("status." + game.status)) + "</span>";
  }

  function platformHTML(game) {
    return game.platform.map(function (p) {
      return '<span class="platform">' + (ICON[p] || "") + esc(label("platform.", p)) + "</span>";
    }).join("");
  }

  function sampleBadge(game) {
    return game.sample ? '<span class="badge-sample">' + esc(t("badge.sample")) + "</span>" : "";
  }

  function downloadButton(game, extraClass) {
    var cls = extraClass ? " " + extraClass : "";
    if (game.download) {
      var meta = "ZIP" + (game.fileSize ? ", " + game.fileSize : "");
      return '<a class="btn btn--primary' + cls + '" href="' + esc(game.download) + '" download rel="noopener">' +
        ICON.download + "<span>" + esc(t("btn.download")) + '</span><span class="btn__meta">' + esc(meta) + "</span></a>";
    }
    return '<span class="btn btn--soon' + cls + '" role="note" aria-disabled="true">' + ICON.clock + "<span>" + esc(t("btn.comingSoon")) + "</span></span>";
  }

  function imgTag(src, alt, eager) {
    return '<img src="' + esc(src) + '" alt="' + esc(alt) + '" width="1280" height="720" decoding="async"' +
      (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ">";
  }

  function metaList(game) {
    return '<dl class="meta-list">' +
      "<div><dt>" + esc(t("field.genre")) + "</dt><dd>" + esc(listLabel("genre.", game.genre) || t("field.unknown")) + "</dd></div>" +
      "<div><dt>" + esc(t("field.platform")) + "</dt><dd>" + esc(listLabel("platform.", game.platform) || t("field.unknown")) + "</dd></div>" +
      "<div><dt>" + esc(t("field.version")) + "</dt><dd>" + esc(game.version || t("field.unknown")) + "</dd></div>" +
      "<div><dt>" + esc(t("field.fileSize")) + "</dt><dd>" + esc(game.fileSize || t("field.unknown")) + "</dd></div>" +
      "</dl>";
  }

  function cardHTML(game) {
    var title = pick(game.title);
    return '<article class="game-card">' +
      '<a class="game-card__media" href="' + detailHref(game) + '" tabindex="-1" aria-hidden="true">' +
      imgTag(game.cover, "", false) + sampleBadge(game) + "</a>" +
      '<div class="game-card__body">' +
      statusHTML(game) +
      '<h3 class="game-card__title"><a href="' + detailHref(game) + '">' + esc(title) + "</a></h3>" +
      '<p class="game-card__desc">' + esc(pick(game.shortDescription)) + "</p>" +
      metaList(game) +
      '<div class="game-card__actions">' + downloadButton(game) +
      '<a class="btn btn--ghost" href="' + detailHref(game) + '">' + esc(t("btn.details")) + "</a></div>" +
      "</div></article>";
  }

  function featuredHTML(game, index) {
    var title = pick(game.title);
    return '<article class="feature">' +
      '<div class="feature__media">' + imgTag(game.cover, t("detail.coverAlt", { title: title }), index === 0) + sampleBadge(game) + "</div>" +
      '<div class="feature__body">' +
      statusHTML(game) +
      '<h3 class="feature__title"><a href="' + detailHref(game) + '">' + esc(title) + "</a></h3>" +
      '<p class="feature__desc">' + esc(pick(game.shortDescription)) + "</p>" +
      '<div class="feature__tags">' +
      game.genre.map(function (g) { return '<span class="tag">' + esc(label("genre.", g)) + "</span>"; }).join("") +
      platformHTML(game) + "</div>" +
      '<div class="feature__actions">' + downloadButton(game) +
      '<a class="btn btn--ghost" href="' + detailHref(game) + '">' + esc(t("btn.details")) + "</a></div>" +
      "</div></article>";
  }

  function rowHTML(game) {
    var title = pick(game.title);
    var date = formatDate(game.releaseDate);
    return '<li class="row">' +
      '<a class="row__thumb" href="' + detailHref(game) + '" tabindex="-1" aria-hidden="true">' + imgTag(game.cover, "", false) + "</a>" +
      '<div class="row__main">' +
      '<h3 class="row__title"><a href="' + detailHref(game) + '">' + esc(title) + "</a>" + sampleBadge(game) + "</h3>" +
      '<p class="row__meta">' + statusHTML(game) +
      '<span><span class="row__key">' + esc(t("field.version")) + "</span> " + esc(game.version || t("field.unknown")) + "</span>" +
      '<span><span class="row__key">' + esc(t("field.releaseDate")) + "</span> " + esc(date || t("field.unknown")) + "</span>" +
      "</p></div>" +
      '<div class="row__action">' + downloadButton(game, "btn--small") + "</div>" +
      "</li>";
  }

  /* ------------------------------------------------------------------
     Navigation, header and footer (every page)
     ------------------------------------------------------------------ */
  function initNav() {
    var body = document.body;
    var toggle = document.querySelector(".nav-toggle");
    var header = document.querySelector(".site-header");
    var page = body.getAttribute("data-page");

    Array.prototype.forEach.call(document.querySelectorAll("[data-nav]"), function (link) {
      if (link.getAttribute("data-nav") === page) link.setAttribute("aria-current", "page");
    });

    function setOpen(open) {
      body.classList.toggle("nav-open", open);
      if (toggle) {
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute("aria-label", t(open ? "nav.close" : "nav.menu"));
      }
    }

    if (toggle) {
      toggle.addEventListener("click", function () {
        setOpen(!body.classList.contains("nav-open"));
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && body.classList.contains("nav-open")) {
        setOpen(false);
        if (toggle) toggle.focus();
      }
    });

    Array.prototype.forEach.call(document.querySelectorAll(".site-nav a"), function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860 && body.classList.contains("nav-open")) setOpen(false);
    });

    document.addEventListener("mh:langchange", function () {
      setOpen(body.classList.contains("nav-open"));
    });

    if (header) {
      var ticking = false;
      var update = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
        ticking = false;
      };
      window.addEventListener("scroll", function () {
        if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
      }, { passive: true });
      update();
    }

    var year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function isEmail(value) {
    return typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  function socialLinks(list) {
    return list.map(function (s) {
      var url = typeof s.url === "string" ? s.url.trim() : "";
      if (/^https:\/\/[^\s]+$/i.test(url)) {
        return '<li><a class="social" href="' + esc(url) + '" target="_blank" rel="noopener" title="' + esc(s.name) + '">' + socialIcon(s.id) +
          '<span class="social__name">' + esc(s.name) + "</span></a></li>";
      }
      return '<li><span class="social social--placeholder" aria-disabled="true" title="' + esc(s.name + ": " + t("contact.linkMissing")) + '">' + socialIcon(s.id) +
        '<span class="social__name">' + esc(s.name) + '</span><span class="social__note">' + esc(t("contact.linkMissing")) + "</span></span></li>";
    }).join("");
  }

  function renderFooter() {
    var el = document.getElementById("footer-social");
    if (el) {
      el.innerHTML = socialLinks(SITE.social);
      I.apply(el);
    }
  }

  // Replace any image that fails to load with the neutral placeholder.
  document.addEventListener("error", function (e) {
    var img = e.target;
    if (img && img.tagName === "IMG" && img.getAttribute("src") !== FALLBACK_IMAGE && !img.hasAttribute("data-no-fallback")) {
      img.setAttribute("src", FALLBACK_IMAGE);
    }
  }, true);

  /* ------------------------------------------------------------------
     Home page: featured, latest, library with search and filters
     ------------------------------------------------------------------ */
  var filters = { q: "", genre: "all", platform: "all" };

  function searchText(game) {
    var parts = [game.id];
    I.languages.forEach(function (lang) {
      var title = game.title && typeof game.title === "object" ? game.title[lang] : game.title;
      var desc = game.shortDescription && typeof game.shortDescription === "object" ? game.shortDescription[lang] : game.shortDescription;
      parts.push(title || "", desc || "");
      game.genre.forEach(function (g) { parts.push(I.tIn(lang, "genre." + g) || g); });
      game.platform.forEach(function (p) { parts.push(I.tIn(lang, "platform." + p) || p); });
    });
    return parts.join(" ").toLowerCase();
  }

  function matches(game) {
    if (filters.genre !== "all" && game.genre.indexOf(filters.genre) === -1) return false;
    if (filters.platform !== "all" && game.platform.indexOf(filters.platform) === -1) return false;
    var q = filters.q.trim().toLowerCase();
    if (!q) return true;
    var hay = searchText(game);
    return q.split(/\s+/).every(function (word) { return hay.indexOf(word) !== -1; });
  }

  function present(field, order) {
    var found = [];
    GAMES.forEach(function (g) {
      g[field].forEach(function (v) { if (found.indexOf(v) === -1) found.push(v); });
    });
    return found.sort(function (a, b) {
      var ia = order.indexOf(a), ib = order.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  }

  function chip(group, value, text, active) {
    return '<button type="button" class="chip" data-filter="' + group + '" data-value="' + esc(value) + '" aria-pressed="' + (active ? "true" : "false") + '">' + esc(text) + "</button>";
  }

  function renderFilters() {
    var genreBox = document.getElementById("genre-filters");
    var platformBox = document.getElementById("platform-filters");
    if (genreBox) {
      genreBox.innerHTML = chip("genre", "all", t("filter.all"), filters.genre === "all") +
        present("genre", GENRE_ORDER).map(function (g) { return chip("genre", g, label("genre.", g), filters.genre === g); }).join("");
    }
    if (platformBox) {
      var platforms = present("platform", PLATFORM_ORDER);
      platformBox.innerHTML = chip("platform", "all", t("filter.all"), filters.platform === "all") +
        platforms.map(function (p) { return chip("platform", p, label("platform.", p), filters.platform === p); }).join("");
    }
  }

  function renderLibrary() {
    var grid = document.getElementById("game-grid");
    if (!grid) return;
    var count = document.getElementById("result-count");
    var empty = document.getElementById("library-empty");
    var list = GAMES.filter(matches);

    grid.innerHTML = list.map(cardHTML).join("");
    I.apply(grid);

    if (count) count.textContent = t(list.length === 1 ? "filter.results.one" : "filter.results.many", { n: list.length });
    if (empty) {
      empty.hidden = list.length !== 0;
      var msg = empty.querySelector("[data-empty-text]");
      if (msg) msg.textContent = GAMES.length ? t("filter.none") : t("home.empty");
      var clear = empty.querySelector("[data-clear-filters]");
      if (clear) clear.hidden = GAMES.length === 0;
    }
  }

  function renderHome() {
    var featuredBox = document.getElementById("featured-grid");
    var latestBox = document.getElementById("latest-list");

    if (featuredBox) {
      var featured = GAMES.filter(function (g) { return g.featured; });
      if (!featured.length) featured = GAMES.slice(0, 2);
      featuredBox.innerHTML = featured.map(featuredHTML).join("");
      featuredBox.closest("section").hidden = featured.length === 0;
      I.apply(featuredBox);
    }

    if (latestBox) {
      var latest = GAMES.map(function (g, i) { return { g: g, i: i }; })
        .sort(function (a, b) {
          var da = a.g.releaseDate || "", db = b.g.releaseDate || "";
          if (da !== db) {
            if (!da) return 1;
            if (!db) return -1;
            return da < db ? 1 : -1;
          }
          return a.i - b.i;
        })
        .slice(0, 4)
        .map(function (x) { return x.g; });
      latestBox.innerHTML = latest.map(rowHTML).join("");
      latestBox.closest("section").hidden = latest.length === 0;
      I.apply(latestBox);
    }

    renderFilters();
    renderLibrary();
  }

  function initHome() {
    if (!document.getElementById("game-grid")) return;

    var search = document.getElementById("game-search");
    if (search) {
      search.addEventListener("input", function () {
        filters.q = search.value;
        renderLibrary();
      });
    }

    document.addEventListener("click", function (e) {
      var chipEl = e.target.closest ? e.target.closest("[data-filter]") : null;
      if (chipEl) {
        filters[chipEl.getAttribute("data-filter")] = chipEl.getAttribute("data-value");
        renderFilters();
        renderLibrary();
        return;
      }
      var clear = e.target.closest ? e.target.closest("[data-clear-filters]") : null;
      if (clear) {
        filters = { q: "", genre: "all", platform: "all" };
        if (search) search.value = "";
        renderFilters();
        renderLibrary();
        if (search) search.focus();
      }
    });

    renderHome();
    document.addEventListener("mh:langchange", renderHome);

    // Content above the library is built by script, so re-apply #games jumps.
    if (window.location.hash === "#games") {
      var target = document.getElementById("games");
      if (target) window.requestAnimationFrame(function () { target.scrollIntoView(); });
    }
  }

  /* ------------------------------------------------------------------
     Game detail page
     ------------------------------------------------------------------ */
  var currentShots = [];
  var currentShot = 0;

  function requirementsHTML(req) {
    if (!req || (!req.minimum && !req.recommended)) return "";
    var min = req.minimum || {}, rec = req.recommended || {};
    var keys = REQ_ORDER.filter(function (k) { return min[k] !== undefined || rec[k] !== undefined; });
    Object.keys(min).concat(Object.keys(rec)).forEach(function (k) { if (keys.indexOf(k) === -1) keys.push(k); });
    var hasRec = Object.keys(rec).length > 0;
    var rows = keys.map(function (k) {
      return "<tr><th scope=\"row\">" + esc(label("req.", k)) + "</th><td>" + esc(pick(min[k]) || "—") + "</td>" +
        (hasRec ? "<td>" + esc(pick(rec[k]) || "—") + "</td>" : "") + "</tr>";
    }).join("");
    return '<section class="detail-section" aria-labelledby="req-title">' +
      '<h2 id="req-title" class="detail-section__title">' + esc(t("detail.requirements")) + "</h2>" +
      '<div class="table-wrap"><table class="req-table"><thead><tr><td></td><th scope="col">' + esc(t("detail.minimum")) + "</th>" +
      (hasRec ? '<th scope="col">' + esc(t("detail.recommended")) + "</th>" : "") + "</tr></thead><tbody>" + rows + "</tbody></table></div></section>";
  }

  function notFoundHTML() {
    return '<section class="page-hero page-hero--compact"><div class="container">' +
      '<h1 class="page-hero__title">' + esc(t("detail.notFound.title")) + "</h1>" +
      '<p class="page-hero__lead">' + esc(t("detail.notFound.text")) + "</p>" +
      '<p><a class="btn btn--primary" href="index.html#games">' + ICON.back + "<span>" + esc(t("btn.back")) + "</span></a></p>" +
      "</div></section>" +
      (GAMES.length ? '<section class="section"><div class="container"><ul class="row-list">' + GAMES.map(rowHTML).join("") + "</ul></div></section>" : "");
  }

  function detailHTML(game) {
    var title = pick(game.title);
    var paragraphs = String(pick(game.description) || pick(game.shortDescription) || "")
      .split(/\n\s*\n/).filter(function (p) { return p.trim(); })
      .map(function (p) { return "<p>" + esc(p.trim()) + "</p>"; }).join("");
    var features = toArray(pick(game.features));
    currentShots = game.screenshots;

    var facts = [
      [t("field.status"), statusHTML(game)],
      [t("field.version"), esc(game.version || t("field.unknown"))],
      [t("field.fileSize"), esc(game.fileSize || t("field.unknown"))],
      [t("field.platform"), esc(listLabel("platform.", game.platform) || t("field.unknown"))],
      [t("field.genre"), esc(listLabel("genre.", game.genre) || t("field.unknown"))],
      [t("field.releaseDate"), esc(formatDate(game.releaseDate) || t("field.unknown"))]
    ].map(function (f) { return "<div><dt>" + esc(f[0]) + "</dt><dd>" + f[1] + "</dd></div>"; }).join("");

    return '<section class="detail-hero">' +
      '<div class="detail-hero__backdrop" aria-hidden="true"><img src="' + esc(game.cover) + '" alt="" width="1280" height="720" decoding="async"></div>' +
      '<div class="container detail-hero__grid">' +
      '<div class="detail-hero__content">' +
      '<a class="back-link" href="index.html#games">' + ICON.back + "<span>" + esc(t("btn.back")) + "</span></a>" +
      '<div class="detail-hero__status">' + statusHTML(game) + sampleBadge(game) + "</div>" +
      '<h1 class="detail-hero__title">' + esc(title) + "</h1>" +
      '<p class="detail-hero__lead">' + esc(pick(game.shortDescription)) + "</p>" +
      '<div class="feature__tags">' +
      game.genre.map(function (g) { return '<span class="tag">' + esc(label("genre.", g)) + "</span>"; }).join("") +
      platformHTML(game) + "</div>" +
      "</div>" +
      '<figure class="detail-hero__cover">' + imgTag(game.cover, t("detail.coverAlt", { title: title }), true) + "</figure>" +
      "</div></section>" +

      '<div class="container detail-layout">' +
      '<div class="detail-main">' +
      (game.sample ? '<p class="notice">' + esc(t("detail.sampleNote")) + "</p>" : "") +
      '<section class="detail-section" aria-labelledby="about-title"><h2 id="about-title" class="detail-section__title">' + esc(t("detail.about")) + "</h2>" +
      '<div class="prose">' + paragraphs + "</div></section>" +

      (features.length ? '<section class="detail-section" aria-labelledby="features-title"><h2 id="features-title" class="detail-section__title">' + esc(t("detail.features")) + "</h2>" +
        '<ul class="feature-list">' + features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul></section>" : "") +

      (game.screenshots.length ? '<section class="detail-section" aria-labelledby="shots-title"><h2 id="shots-title" class="detail-section__title">' + esc(t("detail.screenshots")) + "</h2>" +
        '<div class="gallery">' + game.screenshots.map(function (src, i) {
          return '<button type="button" class="gallery__item" data-shot="' + i + '" aria-label="' + esc(t("detail.openShot", { n: i + 1 })) + '">' +
            imgTag(src, t("detail.screenshotAlt", { title: title, n: i + 1 }), false) + "</button>";
        }).join("") + "</div></section>" : "") +

      requirementsHTML(game.requirements) +
      "</div>" +

      '<aside class="download-panel" aria-labelledby="download-title">' +
      '<h2 id="download-title" class="download-panel__title">' + esc(t("detail.downloadTitle")) + "</h2>" +
      '<dl class="facts">' + facts + "</dl>" +
      '<div class="download-panel__actions">' + downloadButton(game, "btn--block") +
      (game.play ? '<a class="btn btn--ghost btn--block" href="' + esc(game.play) + '" target="_blank" rel="noopener">' + ICON.play + "<span>" + esc(t("btn.play")) + "</span></a>" : "") +
      "</div>" +
      '<p class="download-panel__note">' + esc(game.download ? t("detail.zipNote") : t("detail.notUploaded")) + "</p>" +
      "</aside></div>";
  }

  function openShot(index) {
    var box = document.getElementById("lightbox");
    if (!box || !currentShots.length) return;
    currentShot = (index + currentShots.length) % currentShots.length;
    var img = box.querySelector(".lightbox__img");
    var counter = box.querySelector(".lightbox__count");
    var game = findGame();
    var title = game ? pick(game.title) : "";
    img.src = currentShots[currentShot];
    img.alt = t("detail.screenshotAlt", { title: title, n: currentShot + 1 });
    if (counter) counter.textContent = (currentShot + 1) + " / " + currentShots.length;
    var multi = currentShots.length > 1;
    Array.prototype.forEach.call(box.querySelectorAll("[data-lightbox-nav]"), function (b) { b.hidden = !multi; });
    if (!box.open) {
      if (typeof box.showModal === "function") box.showModal();
      else box.setAttribute("open", "");
    }
  }

  function closeShot() {
    var box = document.getElementById("lightbox");
    if (!box) return;
    if (typeof box.close === "function") box.close();
    else box.removeAttribute("open");
  }

  function findGame() {
    var id = "";
    try { id = new URLSearchParams(window.location.search).get("id") || ""; } catch (e) { id = ""; }
    for (var i = 0; i < GAMES.length; i++) if (GAMES[i].id === id) return GAMES[i];
    return null;
  }

  function renderDetail() {
    var box = document.getElementById("game-detail");
    if (!box) return;
    var game = findGame();
    if (!game) {
      box.innerHTML = notFoundHTML();
      document.title = t("detail.notFound.title") + " | Mongol_Huu Games";
    } else {
      box.innerHTML = detailHTML(game);
      document.title = pick(game.title) + " | Mongol_Huu Games";
      var meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", pick(game.shortDescription));
    }
    I.apply(box);
  }

  function initDetail() {
    var box = document.getElementById("game-detail");
    if (!box) return;
    renderDetail();
    document.addEventListener("mh:langchange", renderDetail);

    box.addEventListener("click", function (e) {
      var item = e.target.closest ? e.target.closest("[data-shot]") : null;
      if (item) openShot(parseInt(item.getAttribute("data-shot"), 10) || 0);
    });

    var lb = document.getElementById("lightbox");
    if (lb) {
      lb.addEventListener("click", function (e) {
        var nav = e.target.closest ? e.target.closest("[data-lightbox-nav]") : null;
        if (nav) { openShot(currentShot + (nav.getAttribute("data-lightbox-nav") === "next" ? 1 : -1)); return; }
        if (e.target.closest && e.target.closest("[data-lightbox-close]")) { closeShot(); return; }
        if (e.target === lb) closeShot(); // click on the dark backdrop
      });
      lb.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") openShot(currentShot + 1);
        if (e.key === "ArrowLeft") openShot(currentShot - 1);
      });
    }
  }

  /* ------------------------------------------------------------------
     About page
     ------------------------------------------------------------------ */
  function renderAbout() {
    var count = document.getElementById("about-game-count");
    if (count) count.textContent = t("about.games.count", { n: GAMES.length });
    var list = document.getElementById("about-games");
    if (list) {
      list.innerHTML = GAMES.map(rowHTML).join("");
      I.apply(list);
    }
  }

  function initAbout() {
    if (!document.getElementById("about-games")) return;
    renderAbout();
    document.addEventListener("mh:langchange", renderAbout);
  }

  /* ------------------------------------------------------------------
     Contact page
     ------------------------------------------------------------------ */
  function renderContact() {
    var emailBox = document.getElementById("contact-email");
    if (emailBox) {
      if (isEmail(SITE.email)) {
        var email = SITE.email.trim();
        emailBox.innerHTML = '<a class="contact-email" href="mailto:' + esc(email) + '">' + ICON.mail + "<span>" + esc(email) + "</span></a>";
      } else {
        emailBox.innerHTML = '<span class="contact-email contact-email--placeholder">' + ICON.mail + "<span>" + esc(t("contact.email.placeholder")) + "</span>" +
          '<span class="placeholder-tag">' + esc(t("contact.placeholderTag")) + "</span></span>" +
          '<p class="field-note">' + esc(t("contact.placeholderNote")) + "</p>";
      }
    }

    var socialBox = document.getElementById("contact-social");
    if (socialBox) socialBox.innerHTML = socialLinks(SITE.social);

    var form = document.getElementById("contact-form");
    if (form) {
      var ready = isEmail(SITE.email);
      var submit = form.querySelector("[type=submit]");
      if (submit) submit.disabled = !ready;
      var note = document.getElementById("form-state");
      if (note && !note.getAttribute("data-live")) note.textContent = ready ? "" : t("contact.form.disabled");
    }
  }

  function initContact() {
    var form = document.getElementById("contact-form");
    if (!document.getElementById("contact-email") && !form) return;
    renderContact();
    document.addEventListener("mh:langchange", renderContact);

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var note = document.getElementById("form-state");
        if (!isEmail(SITE.email)) return;
        var name = form.elements.namedItem("name").value.trim();
        var from = form.elements.namedItem("email").value.trim();
        var subject = form.elements.namedItem("subject").value.trim();
        var message = form.elements.namedItem("message").value.trim();
        if (!name || !isEmail(from) || !message) {
          if (note) { note.textContent = t("contact.form.invalid"); note.setAttribute("data-live", "1"); }
          return;
        }
        var body = message + "\n\n" + name + " <" + from + ">";
        var href = "mailto:" + SITE.email.trim() +
          "?subject=" + encodeURIComponent(subject || "Mongol_Huu Games") +
          "&body=" + encodeURIComponent(body);
        if (note) { note.textContent = t("contact.form.opening"); note.setAttribute("data-live", "1"); }
        window.location.href = href;
      });
    }
  }

  /* ------------------------------------------------------------------
     Start
     ------------------------------------------------------------------ */
  function start() {
    initNav();
    renderFooter();
    document.addEventListener("mh:langchange", renderFooter);
    initHome();
    initDetail();
    initAbout();
    initContact();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
