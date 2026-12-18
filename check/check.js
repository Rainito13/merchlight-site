// MerchLight — free store check (merchlight.com/check, merchlight.com/es/check).
// Calls the app's public endpoint; Google and Meta tags load only if the visitor allows cookies.
(function () {
  "use strict";
  var API = "https://app.merchlight.com/api/public-check";
  var GA_ID = "G-3SP6N1WWKG";
  var PIXEL_ID = "1684789826466542";
  var CONSENT_KEY = "ml_consent";
  // The page language decides the API language and every text this script writes.
  var LANG = (document.documentElement.lang || "en").slice(0, 2) === "es" ? "es" : "en";
  var TEXT = {
    en: {
      groups: { product: "Product pages", boosters: "Conversion boosters", speed: "Speed", trust: "Trust & policies" },
      severity: { high: "High impact", medium: "Medium", low: "Worth fixing" },
      issue: "Issue",
      ticker: ["Opening your store…", "Reading your product pages…", "Looking for reviews, express checkout and trust pages…", "Testing speed on a phone…", "Ranking what costs the most…"],
      wrong: "Something went wrong. Try again in a minute.",
      offline: "We couldn't reach MerchLight. Check your connection and try again.",
      paste: "Paste your store's address first.",
      publicCheck: " · public check",
      none: "We didn't find problems on your public pages",
      found: function (n) { return "Your store has " + n + " problem" + (n === 1 ? "" : "s") + " likely costing you sales"; },
      more: function (n) { return n + " more issue" + (n === 1 ? "" : "s") + " found"; },
      send: "Send my report", sending: "Sending…", sent: "Sent ✓", checkEmail: "Check your email", retry: "Try again"
    },
    es: {
      groups: { product: "Páginas de producto", boosters: "Impulsores de conversión", speed: "Velocidad", trust: "Confianza y políticas" },
      severity: { high: "Alto impacto", medium: "Medio", low: "Conviene arreglar" },
      issue: "Problema",
      ticker: ["Abriendo tu tienda…", "Leyendo tus páginas de producto…", "Buscando reseñas, pago exprés y páginas de confianza…", "Probando la velocidad en el móvil…", "Ordenando lo que más te cuesta…"],
      wrong: "Algo salió mal. Inténtalo de nuevo en un minuto.",
      offline: "No pudimos conectar con MerchLight. Revisa tu conexión e inténtalo de nuevo.",
      paste: "Primero pega la dirección de tu tienda.",
      publicCheck: " · diagnóstico público",
      none: "No encontramos problemas en tus páginas públicas",
      found: function (n) { return "Tu tienda tiene " + n + " problema" + (n === 1 ? "" : "s") + " que probablemente te " + (n === 1 ? "está" : "están") + " costando ventas"; },
      more: function (n) { return n + (n === 1 ? " problema más encontrado" : " problemas más encontrados"); },
      send: "Enviar mi informe", sending: "Enviando…", sent: "Enviado ✓", checkEmail: "Revisa tu email", retry: "Inténtalo de nuevo"
    }
  }[LANG];
  var GROUP_LABEL = TEXT.groups;
  var SEVERITY_LABEL = TEXT.severity;

  // Where the visitor came from (ad UTM tags or the referring site), for the admin. No cookies, no ids.
  var SRC = (function () {
    var q = new URLSearchParams(location.search), out = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_content"].forEach(function (k) { if (q.get(k)) out[k] = q.get(k).slice(0, 60); });
    try { if (document.referrer) out.ref = new URL(document.referrer).hostname; } catch (e) {}
    return out;
  })();

  var $ = function (id) { return document.getElementById(id); };
  var form = $("ck-form"), input = $("ck-url"), go = $("ck-go"), status = $("ck-status"), errorBox = $("ck-error");
  var result = $("ck-result"), steps = $("ck-steps"), modal = $("ck-modal"), pre = $("ck-pre");
  var lastId = null, lastDomain = null, lastFocus = null;

  // ---- Consent and tracking ----
  var tracking = false;
  function readConsent() { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } }
  function saveConsent(v) { try { localStorage.setItem(CONSENT_KEY, v); } catch (e) {} }
  function loadTags() {
    if (tracking) return;
    tracking = true;
    var g = document.createElement("script");
    g.async = true;
    g.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
    /* Meta pixel */
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", PIXEL_ID);
    window.fbq("track", "PageView");
  }
  function track(gaEvent, params, fbEvent) {
    if (!tracking) return;
    try { window.gtag("event", gaEvent, params || {}); } catch (e) {}
    try { if (fbEvent) window.fbq("track", fbEvent, params || {}); else window.fbq("trackCustom", gaEvent, params || {}); } catch (e) {}
  }
  var consent = readConsent();
  if (consent === "yes") loadTags();
  else if (consent !== "no") $("ck-consent").classList.add("open");
  $("ck-yes").addEventListener("click", function () { saveConsent("yes"); $("ck-consent").classList.remove("open"); loadTags(); });
  $("ck-no").addEventListener("click", function () { saveConsent("no"); $("ck-consent").classList.remove("open"); });

  // ---- Helpers ----
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; }
  function showError(msg) { errorBox.textContent = msg; errorBox.hidden = false; }
  // Password-protected store: a store about to launch, so offer the app instead of an error.
  function showPreLaunch(domain) {
    $("ck-pre-store").textContent = domain || "";
    pre.hidden = false;
    track("free_check_password", { store: domain });
  }
  function post(body) {
    return fetch(API, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return { ok: false, message: TEXT.wrong }; }); });
  }

  var messages = TEXT.ticker;
  var ticker = null;
  function startTicker() {
    var i = 0;
    status.textContent = messages[0];
    ticker = setInterval(function () { i = Math.min(i + 1, messages.length - 1); status.textContent = messages[i]; }, 6000);
  }
  function stopTicker() { clearInterval(ticker); status.textContent = ""; }

  // ---- Popup ----
  function openModal() {
    lastFocus = document.activeElement;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    $("ck-close").focus();
  }
  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $("ck-why").addEventListener("click", openModal);
  $("ck-close").addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });

  // ---- Result ----
  function render(r) {
    lastId = r.id || null;
    lastDomain = r.domain;
    $("ck-score").textContent = r.score;
    $("ck-domain").textContent = r.domain + TEXT.publicCheck;
    var n = r.top.length;
    $("ck-headline").textContent = n === 0 ? TEXT.none : TEXT.found(n);
    $("ck-fix-title").hidden = n === 0;
    var list = $("ck-issues");
    list.textContent = "";
    r.top.forEach(function (issue) {
      var card = el("div", "ck-issue");
      card.appendChild(el("span", "ck-tag " + issue.severity, SEVERITY_LABEL[issue.severity] || TEXT.issue));
      var body = el("div");
      body.style.minWidth = "0";
      body.appendChild(el("b", "", issue.title));
      body.appendChild(el("span", "d", issue.detail));
      card.appendChild(body);
      list.appendChild(card);
    });
    var locked = $("ck-locked"), chips = $("ck-chips");
    chips.textContent = "";
    if (r.lockedTotal > 0) {
      $("ck-locked-title").textContent = TEXT.more(r.lockedTotal);
      r.locked.forEach(function (g) { chips.appendChild(el("span", "", (GROUP_LABEL[g.group] || g.group) + " ×" + g.count)); });
      locked.hidden = false;
    } else locked.hidden = true;
    $("ck-mail").hidden = false;
    $("ck-mail-go").disabled = false;
    $("ck-mail-go").textContent = TEXT.send;
    result.hidden = false;
    steps.hidden = true;
    result.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    setTimeout(openModal, 1800);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    errorBox.hidden = true;
    pre.hidden = true;
    var url = input.value.trim();
    if (!url) { showError(TEXT.paste); input.focus(); return; }
    go.disabled = true;
    startTicker();
    track("free_check_started", { store: url });
    post({ intent: "check", url: url, lang: LANG, src: SRC })
      .then(function (r) {
        stopTicker();
        go.disabled = false;
        if (r && r.error === "password") { showPreLaunch(url.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase()); return; }
        if (!r || !r.ok) { showError((r && r.message) || TEXT.wrong); return; }
        track("free_check_completed", { store: r.domain, score: r.score }, "Lead");
        render(r);
      })
      .catch(function () { stopTicker(); go.disabled = false; showError(TEXT.offline); });
  });

  $("ck-mail").addEventListener("submit", function (e) {
    e.preventDefault();
    var email = $("ck-email").value.trim();
    var btn = $("ck-mail-go");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { $("ck-email").focus(); btn.textContent = TEXT.checkEmail; return; }
    btn.disabled = true;
    btn.textContent = TEXT.sending;
    post({ intent: "email", id: lastId, email: email, lang: LANG })
      .then(function (r) {
        if (r && r.ok) {
          btn.textContent = TEXT.sent;
          track("generate_lead", { store: lastDomain }, "CompleteRegistration");
        } else { btn.disabled = false; btn.textContent = (r && r.message) || TEXT.retry; }
      })
      .catch(function () { btn.disabled = false; btn.textContent = TEXT.retry; });
  });

  Array.prototype.forEach.call(document.querySelectorAll("[data-install]"), function (a) {
    a.addEventListener("click", function () { track("install_click", { store: lastDomain }, "AddToCart"); });
  });

  $("ck-again").addEventListener("click", function (e) {
    e.preventDefault();
    result.hidden = true;
    steps.hidden = false;
    input.value = "";
    window.scrollTo({ top: 0 });
    input.focus();
  });

  // ?store=example.com fills the box and runs the check (links from posts and emails).
  var preset = new URLSearchParams(location.search).get("store");
  if (preset) { input.value = preset; form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event("submit")); }
})();
