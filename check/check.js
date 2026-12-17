// MerchLight — free store check (merchlight.com/check).
// Calls the app's public endpoint; Google and Meta tags load only if the visitor allows cookies.
(function () {
  "use strict";
  var API = "https://app.merchlight.com/api/public-check";
  var GA_ID = "G-3SP6N1WWKG";
  var PIXEL_ID = "1684789826466542";
  var CONSENT_KEY = "ml_consent";
  var GROUP_LABEL = { product: "Product pages", boosters: "Conversion boosters", speed: "Speed", trust: "Trust & policies" };
  var SEVERITY_LABEL = { high: "High impact", medium: "Medium", low: "Worth fixing" };

  var $ = function (id) { return document.getElementById(id); };
  var form = $("ck-form"), input = $("ck-url"), go = $("ck-go"), status = $("ck-status"), errorBox = $("ck-error");
  var result = $("ck-result"), steps = $("ck-steps"), modal = $("ck-modal");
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
  function post(body) {
    return fetch(API, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return { ok: false, message: "Something went wrong. Try again in a minute." }; }); });
  }

  var messages = ["Opening your store…", "Reading your product pages…", "Looking for reviews, express checkout and trust pages…", "Testing speed on a phone…", "Ranking what costs the most…"];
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
    $("ck-domain").textContent = r.domain + " · public check";
    var n = r.top.length;
    $("ck-headline").textContent = n === 0
      ? "We didn't find problems on your public pages"
      : "Your store has " + n + " problem" + (n === 1 ? "" : "s") + " likely costing you sales";
    $("ck-fix-title").hidden = n === 0;
    var list = $("ck-issues");
    list.textContent = "";
    r.top.forEach(function (issue) {
      var card = el("div", "ck-issue");
      card.appendChild(el("span", "ck-tag " + issue.severity, SEVERITY_LABEL[issue.severity] || "Issue"));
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
      $("ck-locked-title").textContent = r.lockedTotal + " more issue" + (r.lockedTotal === 1 ? "" : "s") + " found";
      r.locked.forEach(function (g) { chips.appendChild(el("span", "", (GROUP_LABEL[g.group] || g.group) + " ×" + g.count)); });
      locked.hidden = false;
    } else locked.hidden = true;
    $("ck-mail").hidden = false;
    $("ck-mail-go").disabled = false;
    $("ck-mail-go").textContent = "Send my report";
    result.hidden = false;
    steps.hidden = true;
    result.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    setTimeout(openModal, 1800);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    errorBox.hidden = true;
    var url = input.value.trim();
    if (!url) { showError("Paste your store's address first."); input.focus(); return; }
    go.disabled = true;
    startTicker();
    track("free_check_started", { store: url });
    post({ intent: "check", url: url })
      .then(function (r) {
        stopTicker();
        go.disabled = false;
        if (!r || !r.ok) { showError((r && r.message) || "Something went wrong. Try again in a minute."); return; }
        track("free_check_completed", { store: r.domain, score: r.score }, "Lead");
        render(r);
      })
      .catch(function () { stopTicker(); go.disabled = false; showError("We couldn't reach MerchLight. Check your connection and try again."); });
  });

  $("ck-mail").addEventListener("submit", function (e) {
    e.preventDefault();
    var email = $("ck-email").value.trim();
    var btn = $("ck-mail-go");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { $("ck-email").focus(); btn.textContent = "Check your email"; return; }
    btn.disabled = true;
    btn.textContent = "Sending…";
    post({ intent: "email", id: lastId, email: email })
      .then(function (r) {
        if (r && r.ok) {
          btn.textContent = "Sent ✓";
          track("generate_lead", { store: lastDomain }, "CompleteRegistration");
        } else { btn.disabled = false; btn.textContent = (r && r.message) || "Try again"; }
      })
      .catch(function () { btn.disabled = false; btn.textContent = "Try again"; });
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
