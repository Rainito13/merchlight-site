// MerchLight — free store check (merchlight.com/check, merchlight.com/es/check).
// Calls the app's public endpoint. Cookies: opt-in in the UK/EU, notice with opt-out elsewhere (see Consent).
(function () {
  "use strict";
  var API = "https://app.merchlight.com/api/public-check";
  var GA_ID = "G-3SP6N1WWKG";
  var PIXEL_ID = "1684789826466542";
  var CONSENT_KEY = "ml_consent";
  // The page language decides the API language and every text this script writes.
  var PAGES = { en: "/check/", es: "/es/check/", "pt-BR": "/pt-br/check/", "pt-PT": "/pt/check/", fr: "/fr/check/", de: "/de/check/", sv: "/sv/check/", hi: "/hi/check/" };
  var LANG = PAGES[document.documentElement.lang] ? document.documentElement.lang : "en";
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
      send: "Send my report", sending: "Sending…", sent: "Sent ✓", checkEmail: "Check your email", retry: "Try again",
      speedPending: "Still testing your speed on a phone…", speedDone: "Phone speed tested ✓"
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
      send: "Enviar mi informe", sending: "Enviando…", sent: "Enviado ✓", checkEmail: "Revisa tu email", retry: "Inténtalo de nuevo",
      speedPending: "Todavía midiendo la velocidad en el móvil…", speedDone: "Velocidad en el móvil medida ✓"
    },
    "pt-BR": {
      groups: { product: "Páginas de produto", boosters: "Boosters de conversão", speed: "Velocidade", trust: "Confiança e políticas" },
      severity: { high: "Alto impacto", medium: "Médio", low: "Vale corrigir" },
      issue: "Problema",
      ticker: ["Abrindo sua loja…", "Lendo suas páginas de produto…", "Procurando avaliações, checkout expresso e páginas de confiança…", "Testando a velocidade no celular…", "Ordenando o que mais custa…"],
      wrong: "Algo deu errado. Tente de novo em um minuto.",
      offline: "Não conseguimos conectar à MerchLight. Confira sua conexão e tente de novo.",
      paste: "Cole primeiro o endereço da sua loja.",
      publicCheck: " · diagnóstico público",
      none: "Não encontramos problemas nas suas páginas públicas",
      found: function (n) { return n === 1 ? "Sua loja tem 1 problema que provavelmente está custando vendas" : "Sua loja tem " + n + " problemas que provavelmente estão custando vendas"; },
      more: function (n) { return n === 1 ? "Mais 1 problema encontrado" : "Mais " + n + " problemas encontrados"; },
      send: "Enviar meu relatório", sending: "Enviando…", sent: "Enviado ✓", checkEmail: "Confira seu email", retry: "Tente de novo",
      speedPending: "Ainda medindo a velocidade no celular…", speedDone: "Velocidade no celular medida ✓"
    },
    "pt-PT": {
      groups: { product: "Páginas de produto", boosters: "Boosters de conversão", speed: "Velocidade", trust: "Confiança e políticas" },
      severity: { high: "Alto impacto", medium: "Médio", low: "Vale corrigir" },
      issue: "Problema",
      ticker: ["A abrir a tua loja…", "A ler as tuas páginas de produto…", "A procurar avaliações, checkout expresso e páginas de confiança…", "A testar a velocidade no telemóvel…", "A ordenar o que mais custa…"],
      wrong: "Algo correu mal. Tenta outra vez daqui a um minuto.",
      offline: "Não conseguimos ligar à MerchLight. Confirma a tua ligação e tenta outra vez.",
      paste: "Cola primeiro o endereço da tua loja.",
      publicCheck: " · diagnóstico público",
      none: "Não encontrámos problemas nas tuas páginas públicas",
      found: function (n) { return n === 1 ? "A tua loja tem 1 problema que provavelmente te está a custar vendas" : "A tua loja tem " + n + " problemas que provavelmente te estão a custar vendas"; },
      more: function (n) { return n === 1 ? "Mais 1 problema encontrado" : "Mais " + n + " problemas encontrados"; },
      send: "Enviar o meu relatório", sending: "A enviar…", sent: "Enviado ✓", checkEmail: "Confirma o teu email", retry: "Tentar outra vez",
      speedPending: "Ainda a medir a velocidade no telemóvel…", speedDone: "Velocidade no telemóvel medida ✓"
    },
    fr: {
      groups: { product: "Fiches produit", boosters: "Boosters de conversion", speed: "Vitesse", trust: "Confiance et politiques" },
      severity: { high: "Impact élevé", medium: "Moyen", low: "À corriger" },
      issue: "Problème",
      ticker: ["Ouverture de votre boutique…", "Lecture de vos fiches produit…", "Recherche des avis, du paiement express et des pages de confiance…", "Test de la vitesse sur mobile…", "Classement de ce qui coûte le plus…"],
      wrong: "Un problème est survenu. Réessayez dans une minute.",
      offline: "Impossible de joindre MerchLight. Vérifiez votre connexion et réessayez.",
      paste: "Collez d'abord l'adresse de votre boutique.",
      publicCheck: " · diagnostic public",
      none: "Aucun problème trouvé sur vos pages publiques",
      found: function (n) { return n === 1 ? "Votre boutique a 1 problème qui vous coûte probablement des ventes" : "Votre boutique a " + n + " problèmes qui vous coûtent probablement des ventes"; },
      more: function (n) { return n === 1 ? "1 autre problème trouvé" : n + " autres problèmes trouvés"; },
      send: "Envoyer mon rapport", sending: "Envoi…", sent: "Envoyé ✓", checkEmail: "Vérifiez votre e-mail", retry: "Réessayer",
      speedPending: "Mesure de la vitesse sur mobile en cours…", speedDone: "Vitesse sur mobile mesurée ✓"
    },
    de: {
      groups: { product: "Produktseiten", boosters: "Conversion-Booster", speed: "Geschwindigkeit", trust: "Vertrauen und Richtlinien" },
      severity: { high: "Hohe Wirkung", medium: "Mittel", low: "Lohnt sich" },
      issue: "Problem",
      ticker: ["Shop wird geöffnet…", "Produktseiten werden gelesen…", "Suche nach Bewertungen, Express-Checkout und Vertrauensseiten…", "Geschwindigkeit auf dem Handy wird getestet…", "Probleme werden nach Kosten sortiert…"],
      wrong: "Etwas ist schiefgelaufen. Versuch es in einer Minute noch einmal.",
      offline: "MerchLight ist nicht erreichbar. Prüfe deine Verbindung und versuch es noch einmal.",
      paste: "Füge zuerst die Adresse deines Shops ein.",
      publicCheck: " · öffentlicher Check",
      none: "Keine Probleme auf deinen öffentlichen Seiten gefunden",
      found: function (n) { return n === 1 ? "Dein Shop hat 1 Problem, das dich wahrscheinlich Verkäufe kostet" : "Dein Shop hat " + n + " Probleme, die dich wahrscheinlich Verkäufe kosten"; },
      more: function (n) { return n === 1 ? "1 weiteres Problem gefunden" : n + " weitere Probleme gefunden"; },
      send: "Bericht senden", sending: "Wird gesendet…", sent: "Gesendet ✓", checkEmail: "Prüfe deine E-Mail", retry: "Nochmal versuchen",
      speedPending: "Geschwindigkeit auf dem Handy wird noch gemessen…", speedDone: "Handy-Geschwindigkeit gemessen ✓"
    },
    sv: {
      groups: { product: "Produktsidor", boosters: "Konverteringsboostrar", speed: "Hastighet", trust: "Förtroende och policyer" },
      severity: { high: "Stor påverkan", medium: "Medel", low: "Värt att åtgärda" },
      issue: "Problem",
      ticker: ["Öppnar din butik…", "Läser dina produktsidor…", "Letar efter recensioner, expresskassa och förtroendesidor…", "Testar hastigheten i mobilen…", "Sorterar det som kostar mest…"],
      wrong: "Något gick fel. Försök igen om en minut.",
      offline: "Vi nådde inte MerchLight. Kontrollera din anslutning och försök igen.",
      paste: "Klistra in din butiks adress först.",
      publicCheck: " · offentlig kontroll",
      none: "Vi hittade inga problem på dina offentliga sidor",
      found: function (n) { return "Din butik har " + n + " problem som troligen kostar dig försäljning"; },
      more: function (n) { return n + " problem till hittades"; },
      send: "Skicka min rapport", sending: "Skickar…", sent: "Skickat ✓", checkEmail: "Kontrollera din e-post", retry: "Försök igen",
      speedPending: "Mäter fortfarande hastigheten i mobilen…", speedDone: "Mobilhastighet uppmätt ✓"
    },
    hi: {
      groups: { product: "प्रोडक्ट पेज", boosters: "कन्वर्ज़न बूस्टर", speed: "स्पीड", trust: "भरोसा और नीतियां" },
      severity: { high: "ज़्यादा असर", medium: "मध्यम", low: "ठीक करने लायक" },
      issue: "समस्या",
      ticker: ["आपका स्टोर खोल रहे हैं…", "आपके प्रोडक्ट पेज पढ़ रहे हैं…", "रिव्यू, एक्सप्रेस चेकआउट और भरोसे वाले पेज ढूंढ रहे हैं…", "फ़ोन पर स्पीड जांच रहे हैं…", "सबसे महंगी समस्याएं छांट रहे हैं…"],
      wrong: "कुछ गलत हो गया। एक मिनट बाद फिर कोशिश करें।",
      offline: "MerchLight से कनेक्ट नहीं हो पाया। अपना कनेक्शन जांचें और फिर कोशिश करें।",
      paste: "पहले अपने स्टोर का पता डालें।",
      publicCheck: " · पब्लिक जांच",
      none: "आपके पब्लिक पेजों पर कोई समस्या नहीं मिली",
      found: function (n) { return "आपके स्टोर में " + n + " समस्याएं हैं जो शायद बिक्री घटा रही हैं"; },
      more: function (n) { return n + " और समस्याएं मिलीं"; },
      send: "मेरी रिपोर्ट भेजें", sending: "भेज रहे हैं…", sent: "भेज दी ✓", checkEmail: "अपना ईमेल जांचें", retry: "फिर कोशिश करें",
      speedPending: "फ़ोन पर स्पीड अभी जांची जा रही है…", speedDone: "फ़ोन स्पीड जांच ली ✓"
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

  // The ad click id stays in memory only; it is sent (with the check) only after the visitor clicks "Allow".
  var CLICK = (function () { try { var f = new URLSearchParams(location.search).get("fbclid"); return f ? { fbclid: f.slice(0, 500), fbclidAt: Date.now() } : {}; } catch (e) { return {}; } })();

  var $ = function (id) { return document.getElementById(id); };
  var form = $("ck-form"), input = $("ck-url"), go = $("ck-go"), status = $("ck-status"), errorBox = $("ck-error");
  var result = $("ck-result"), steps = $("ck-steps"), modal = $("ck-modal"), pre = $("ck-pre");
  var lastId = null, lastDomain = null, lastFocus = null;

  // ---- Consent and tracking ----
  // UK, EU/EEA and Swiss visitors (by the browser's time zone): nothing that stores cookies runs until they
  // press "Allow". Google still gets cookieless pings (consent mode) so it can model conversions.
  // Everywhere else: Google and Meta load straight away with a notice, and "No thanks" turns them off.
  var OPTIN = (function () {
    var tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    if (!tz) return true;
    if (tz.indexOf("Europe/") === 0) return true;
    return /^(Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe|Faeroe)|Arctic\/Longyearbyen|Asia\/(Nicosia|Famagusta)|GB|Eire|Iceland|Portugal|Poland)$/.test(tz);
  })();
  var NOTICE = {
    en: ["We use cookies from Google and Meta to measure which ads bring people here. The check works the same either way.", "No thanks", "OK"],
    es: ["Usamos cookies de Google y Meta para medir qué anuncios traen gente aquí. El diagnóstico funciona igual en ambos casos.", "No, gracias", "OK"],
    "pt-BR": ["Usamos cookies do Google e da Meta para medir quais anúncios trazem pessoas aqui. O diagnóstico funciona igual de qualquer forma.", "Não, obrigado", "OK"],
    "pt-PT": ["Usamos cookies da Google e da Meta para medir que anúncios trazem pessoas até aqui. O diagnóstico funciona igual de qualquer forma.", "Não, obrigado", "OK"],
    fr: ["Nous utilisons des cookies de Google et Meta pour mesurer quelles publicités amènent des visiteurs ici. Le diagnostic fonctionne de la même façon dans tous les cas.", "Non merci", "OK"],
    de: ["Wir nutzen Cookies von Google und Meta, um zu messen, welche Anzeigen Besucher hierher bringen. Der Check funktioniert in jedem Fall gleich.", "Nein, danke", "OK"],
    sv: ["Vi använder cookies från Google och Meta för att mäta vilka annonser som leder hit. Kollen fungerar likadant oavsett.", "Nej tack", "OK"],
    hi: ["हम Google और Meta की कुकीज़ से मापते हैं कि कौन से विज्ञापन लोगों को यहां लाते हैं। जांच दोनों तरह से एक जैसी काम करती है।", "नहीं, धन्यवाद", "ठीक है"]
  };
  function readConsent() { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } }
  function saveConsent(v) { try { localStorage.setItem(CONSENT_KEY, v); } catch (e) {} }
  function granted() { var c = readConsent(); return c === "yes" || (!OPTIN && c !== "no"); }
  function consentState(on) {
    var v = on ? "granted" : "denied";
    return { ad_storage: v, analytics_storage: v, ad_user_data: v, ad_personalization: v };
  }
  // Google: always loaded, with consent mode. Denied = no cookies, only anonymous pings.
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("consent", "default", consentState(granted()));
  window.gtag("set", "ads_data_redaction", true);
  window.gtag("set", "url_passthrough", true);
  (function () {
    var g = document.createElement("script");
    g.async = true;
    g.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(g);
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
  })();
  // Meta: only with consent (or outside the UK/EU unless the visitor said no).
  var tracking = false;
  function loadTags() {
    if (tracking) return;
    tracking = true;
    window.gtag("consent", "update", consentState(true));
    /* Meta pixel */
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", PIXEL_ID);
    window.fbq("track", "PageView");
  }
  // Meta events before the visitor answers wait here; "Allow" sends them, "No" drops them.
  var queued = [];
  function track(gaEvent, params, fbEvent, eventId) {
    try { window.gtag("event", gaEvent, params || {}); } catch (e) {}
    if (!tracking) { if (readConsent() !== "no" && queued.length < 20) queued.push([null, params, fbEvent, eventId, gaEvent]); return; }
    var opts = eventId ? { eventID: eventId } : undefined;
    try { if (fbEvent) window.fbq("track", fbEvent, params || {}, opts); else window.fbq("trackCustom", gaEvent, params || {}, opts); } catch (e) {}
  }
  function flushQueue() {
    var q = queued; queued = [];
    q.forEach(function (e) {
      var opts = e[3] ? { eventID: e[3] } : undefined;
      try { if (e[2]) window.fbq("track", e[2], e[1] || {}, opts); else window.fbq("trackCustom", e[4], e[1] || {}, opts); } catch (x) {}
    });
  }
  // Same check counted on the server too (Meta merges it with the pixel event by its id). Only with consent.
  var leadSent = {};
  function sendLead(id) {
    if (!id || leadSent[id] || !granted()) return;
    leadSent[id] = true;
    var body = { intent: "consent", id: id, lang: LANG, page: location.href.split("?")[0] };
    if (CLICK.fbclid) { body.fbclid = CLICK.fbclid; body.fbclidAt = CLICK.fbclidAt; }
    try { post(body).catch(function () {}); } catch (e) {}
  }
  if (!OPTIN) {
    var nt = NOTICE[LANG] || NOTICE.en, box = $("ck-consent"), para = box && box.querySelector("p");
    if (para) {
      var more = para.querySelector("a");
      para.textContent = nt[0] + " ";
      if (more) para.appendChild(more);
    }
    $("ck-no").textContent = nt[1];
    $("ck-yes").textContent = nt[2];
  }
  // The cookie question waits until the visitor has seen their result: on phones the banner used to
  // cover the "Check my store" button (and the box itself once the keyboard opened).
  if (granted()) loadTags();
  function askConsent() { if (readConsent() !== "yes" && readConsent() !== "no") $("ck-consent").classList.add("open"); }
  $("ck-yes").addEventListener("click", function () {
    saveConsent("yes"); $("ck-consent").classList.remove("open"); loadTags();
    flushQueue();
    sendLead(lastId);
  });
  $("ck-no").addEventListener("click", function () {
    saveConsent("no"); queued = []; $("ck-consent").classList.remove("open");
    window.gtag("consent", "update", consentState(false));
    if (tracking && window.fbq) { try { window.fbq("consent", "revoke"); } catch (e) {} }
  });

  // ---- Language hint: offer the page in the browser's language (never switches by itself) ----
  (function () {
    var HINT = {
      en: ["See this page in English?", "Yes"], es: ["¿Ver esta página en español?", "Sí"],
      "pt-BR": ["Ver esta página em português?", "Sim"], "pt-PT": ["Ver esta página em português?", "Sim"],
      fr: ["Voir cette page en français ?", "Oui"], de: ["Diese Seite auf Deutsch ansehen?", "Ja"],
      sv: ["Visa sidan på svenska?", "Ja"], hi: ["यह पेज हिन्दी में देखें?", "हां"]
    };
    var box = $("ck-langhint");
    if (!box) return;
    try { if (sessionStorage.getItem("ml_langhint") === "no") return; } catch (e) {}
    var want = null;
    (navigator.languages || [navigator.language || ""]).some(function (raw) {
      var l = String(raw).toLowerCase();
      if (l === "pt-pt") want = "pt-PT";
      else if (l.indexOf("pt") === 0) want = "pt-BR";
      else if (l.indexOf("es") === 0) want = "es";
      else if (l.indexOf("fr") === 0) want = "fr";
      else if (l.indexOf("de") === 0) want = "de";
      else if (l.indexOf("sv") === 0) want = "sv";
      else if (l.indexOf("hi") === 0) want = "hi";
      else if (l.indexOf("en") === 0) want = "en";
      return !!want;
    });
    // People from ads land on the page the ad chose; only suggest, and not if it's the same family.
    if (!want || want === LANG || (want.slice(0, 2) === "pt" && LANG.slice(0, 2) === "pt")) return;
    var h = HINT[want];
    box.textContent = h[0];
    var go = document.createElement("a");
    go.href = PAGES[want] + location.search;
    go.hreflang = want;
    go.textContent = h[1];
    var close = document.createElement("button");
    close.type = "button";
    close.setAttribute("aria-label", "×");
    close.textContent = "×";
    close.addEventListener("click", function () { box.hidden = true; try { sessionStorage.setItem("ml_langhint", "no"); } catch (e) {} });
    box.appendChild(go);
    box.appendChild(close);
    box.hidden = false;
  })();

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

  // Funnel: count the visit (no cookies; the server keeps only an anonymous hash).
  try { post({ intent: "view", lang: LANG, src: SRC }).catch(function () {}); } catch (e) {}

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


  // Result page: install block under the score, problems 2–3 behind the email, sticky install bar (phones).
  var UP = {
    en: { top: function (n) { return "See the 30 points we can't check from outside, and how to fix all " + n + " problems."; }, topSub: "Free plan · 2-minute setup · checks every product page, Google Merchant Center and your ads.", btn: "Add to Shopify, free",
      gate: function (k) { return k === 1 ? "1 more problem + how to fix it" : k + " more problems + how to fix each one"; }, gateSub: "We email you the full report and 2 short tips. Unsubscribe anytime.", gateBtn: "Show them",
      bar: function (n) { return "See all " + n + " problems and how to fix each one"; }, mailNote: "With the fix for each problem, plus 2 short tips. Unsubscribe anytime." },
    es: { top: function (n) { return "Mira los 30 puntos que no podemos revisar desde fuera, y cómo arreglar los " + n + " problemas."; }, topSub: "Plan gratis · configuración en 2 minutos · revisa todas las páginas de producto, Google Merchant Center y tus anuncios.", btn: "Añadir a Shopify, gratis",
      gate: function (k) { return k === 1 ? "1 problema más + cómo arreglarlo" : k + " problemas más + cómo arreglar cada uno"; }, gateSub: "Te enviamos el informe completo y 2 consejos cortos. Puedes darte de baja cuando quieras.", gateBtn: "Verlos",
      bar: function (n) { return "Mira los " + n + " problemas y cómo arreglar cada uno"; }, mailNote: "Con cómo arreglar cada problema y 2 consejos cortos. Puedes darte de baja cuando quieras." },
    "pt-BR": { top: function (n) { return "Veja os 30 pontos que não conseguimos verificar de fora, e como corrigir os " + n + " problemas."; }, topSub: "Plano grátis · configuração em 2 minutos · verifica todas as páginas de produto, Google Merchant Center e seus anúncios.", btn: "Adicionar à Shopify, grátis",
      gate: function (k) { return k === 1 ? "Mais 1 problema + como corrigir" : "Mais " + k + " problemas + como corrigir cada um"; }, gateSub: "Enviamos o relatório completo e 2 dicas curtas por email. Cancele quando quiser.", gateBtn: "Ver",
      bar: function (n) { return "Veja os " + n + " problemas e como corrigir cada um"; }, mailNote: "Com como corrigir cada problema e 2 dicas curtas. Cancele quando quiser." },
    "pt-PT": { top: function (n) { return "Vê os 30 pontos que não conseguimos verificar de fora, e como corrigir os " + n + " problemas."; }, topSub: "Plano grátis · configuração em 2 minutos · verifica todas as páginas de produto, Google Merchant Center e os teus anúncios.", btn: "Adicionar à Shopify, grátis",
      gate: function (k) { return k === 1 ? "Mais 1 problema + como corrigir" : "Mais " + k + " problemas + como corrigir cada um"; }, gateSub: "Enviamos-te o relatório completo e 2 dicas curtas por email. Cancelas quando quiseres.", gateBtn: "Ver",
      bar: function (n) { return "Vê os " + n + " problemas e como corrigir cada um"; }, mailNote: "Com como corrigir cada problema e 2 dicas curtas. Cancelas quando quiseres." },
    fr: { top: function (n) { return "Voyez les 30 points qu'on ne peut pas vérifier de l'extérieur, et comment corriger les " + n + " problèmes."; }, topSub: "Offre gratuite · installation en 2 minutes · vérifie toutes les fiches produit, Google Merchant Center et vos pubs.", btn: "Ajouter à Shopify, gratuit",
      gate: function (k) { return k === 1 ? "1 problème de plus + comment le corriger" : k + " problèmes de plus + comment corriger chacun"; }, gateSub: "On vous envoie le rapport complet et 2 courts conseils. Désabonnement à tout moment.", gateBtn: "Les voir",
      bar: function (n) { return "Voir les " + n + " problèmes et comment corriger chacun"; }, mailNote: "Avec la correction de chaque problème et 2 courts conseils. Désabonnement à tout moment." },
    de: { top: function (n) { return "Sieh die 30 Punkte, die wir von außen nicht prüfen können, und wie du alle " + n + " Probleme behebst."; }, topSub: "Kostenloser Plan · Einrichtung in 2 Minuten · prüft jede Produktseite, Google Merchant Center und deine Anzeigen.", btn: "Zu Shopify hinzufügen, kostenlos",
      gate: function (k) { return k === 1 ? "1 weiteres Problem + wie du es behebst" : k + " weitere Probleme + wie du jedes behebst"; }, gateSub: "Wir mailen dir den vollen Bericht und 2 kurze Tipps. Jederzeit abmelden.", gateBtn: "Anzeigen",
      bar: function (n) { return "Alle " + n + " Probleme sehen und wie du jedes behebst"; }, mailNote: "Mit der Lösung für jedes Problem und 2 kurzen Tipps. Jederzeit abmelden." },
    sv: { top: function (n) { return "Se de 30 poäng vi inte kan kontrollera utifrån, och hur du åtgärdar alla " + n + " problem."; }, topSub: "Gratisplan · igång på 2 minuter · kontrollerar varje produktsida, Google Merchant Center och dina annonser.", btn: "Lägg till i Shopify, gratis",
      gate: function (k) { return k === 1 ? "1 problem till + hur du åtgärdar det" : k + " problem till + hur du åtgärdar vart och ett"; }, gateSub: "Vi mejlar hela rapporten och 2 korta tips. Avsluta när du vill.", gateBtn: "Visa dem",
      bar: function (n) { return "Se alla " + n + " problem och hur du åtgärdar vart och ett"; }, mailNote: "Med hur du åtgärdar varje problem, plus 2 korta tips. Avsluta när du vill." },
    hi: { top: function (n) { return "वे 30 पॉइंट देखें जो हम बाहर से नहीं जाँच सकते, और सभी " + n + " समस्याएँ कैसे ठीक करें।"; }, topSub: "मुफ़्त प्लान · 2 मिनट में सेटअप · हर प्रोडक्ट पेज, Google Merchant Center और आपके विज्ञापन जाँचता है।", btn: "Shopify में जोड़ें, मुफ़्त",
      gate: function (k) { return k === 1 ? "1 और समस्या + इसे कैसे ठीक करें" : k + " और समस्याएँ + हर एक को कैसे ठीक करें"; }, gateSub: "हम पूरी रिपोर्ट और 2 छोटे सुझाव ईमेल करेंगे। कभी भी सदस्यता रद्द करें।", gateBtn: "दिखाएँ",
      bar: function (n) { return "सभी " + n + " समस्याएँ और हर एक का हल देखें"; }, mailNote: "हर समस्या के हल और 2 छोटे सुझावों के साथ। कभी भी सदस्यता रद्द करें।" }
  }[LANG];
  (function () {
    var css = document.createElement("style");
    css.textContent = ".ml-cktop{display:flex;flex-direction:column;gap:10px;background:#3D55E0;color:#fff;border-radius:18px;padding:18px 20px}" +
      ".ml-cktop b{font-family:var(--display);font-size:19px;line-height:1.25}.ml-cktop span{font-size:14px;opacity:.92}" +
      ".ml-cktop a{align-self:flex-start;background:#fff;color:#3D55E0;border-radius:999px;padding:13px 22px;font-family:var(--display);font-weight:900;text-decoration:none}" +
      ".ml-ckgate{position:relative;display:flex;flex-direction:column;gap:14px}.ml-ckgate.locked .ck-issue{filter:blur(5px);user-select:none;pointer-events:none}" +
      ".ml-ckover{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:16px;background:rgba(255,255,255,.75);border-radius:16px}" +
      ".ml-ckover b{font-family:var(--display);font-size:17px}.ml-ckover form{display:flex;gap:8px;flex-wrap:wrap}" +
      ".ml-ckover input{flex:1 1 160px;min-width:0;border:2px solid #D5DAF0;border-radius:999px;padding:12px 16px;font-size:16px}" +
      ".ml-ckover button{background:#3D55E0;color:#fff;border:0;border-radius:999px;padding:12px 18px;font-weight:800;font-size:15px;cursor:pointer}" +
      ".ml-ckbar{position:fixed;left:0;right:0;bottom:0;z-index:40;background:#fff;border-top:1px solid #E3E6F2;box-shadow:0 -6px 20px rgba(0,0,0,.08);padding:10px 14px;display:flex;align-items:center;gap:10px}" +
      ".ml-ckbar span{flex:1;font-size:13px;font-weight:700;line-height:1.25}.ml-ckbar a{background:#3D55E0;color:#fff;border-radius:999px;padding:11px 16px;font-weight:900;font-size:14px;text-decoration:none;white-space:nowrap}" +
      "body.ml-hasbar .ml-top{bottom:84px}@media (min-width:900px){.ml-ckbar{display:none}body.ml-hasbar .ml-top{bottom:22px}}";
    document.head.appendChild(css);
  })();
  function installUrl(where) {
    var a = document.querySelector(".ck-cta a[data-install]");
    var href = a ? a.getAttribute("href") : "https://apps.shopify.com/merchlight-store-health-check?utm_source=merchlight.com&utm_medium=free_check&utm_campaign=result";
    href = href.replace(/utm_campaign=[^&]*/, "utm_campaign=" + where);
    // Ponte para o pixel da página da App Store: só com cookies aceites, leva o clique do anúncio (fbclid)
    // para a Meta ligar a instalação ao anúncio que trouxe a pessoa.
    if (CLICK.fbclid && granted() && href.indexOf("fbclid=") < 0) href += (href.indexOf("?") < 0 ? "?" : "&") + "fbclid=" + encodeURIComponent(CLICK.fbclid);
    return href;
  }
  // Os links de instalação são criados antes da resposta aos cookies: acrescenta o clique no momento do clique.
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href*='apps.shopify.com']") : null;
    if (!a || !CLICK.fbclid || !granted() || a.href.indexOf("fbclid=") >= 0) return;
    a.href += (a.href.indexOf("?") < 0 ? "?" : "&") + "fbclid=" + encodeURIComponent(CLICK.fbclid);
  }, true);
  function installLink(cls, where, text) {
    var a = el("a", cls, text);
    a.href = installUrl(where); a.target = "_blank"; a.rel = "noopener";
    a.addEventListener("click", function () {
      track("install_click", { store: lastDomain, where: where }, "AddToCart");
      // Our own count (no cookies): which check led to a click on Install.
      if (lastId) { try { fetch(API, { method: "POST", headers: { "Content-Type": "text/plain" }, keepalive: true, body: JSON.stringify({ intent: "install_click", id: lastId, where: where }) }).catch(function () {}); } catch (e) {} }
    });
    return a;
  }
  // ---- Report: one list, 1st problem open, the rest locked (real titles), one box to unlock ----
  var RP = {
    en: { title: "Your store report", prog: function (u, n) { return u + " of " + n + " unlocked"; }, notChecked: "Not checked from outside",
      nc: function (p) { return ["Every product page (we read " + p + ")", "Google Merchant Center", "Your Google & Meta ads", "Stock and orders"]; },
      unlock: "Unlock your full report, free", unlockSub: "Where each problem is and how to fix it, plus everything we can't check from outside.",
      or: "or", mailBtn: "Email me the report", phoneTitle: "Get your full report", phoneSub: "We'll email it so you can open it on your computer.", send: "Send it",
      note: "No card needed · Your report is waiting in the app", sent: "Sent. Your first problems are unlocked; install free to see everything.",
      bar: function (u, n) { return u + " of " + n + " problems unlocked"; }, unlockN: function (n) { return n === 1 ? "Unlock the remaining problem" : "Unlock the " + n + " remaining problems"; }, inst: "Install free · 1 minute", barBtn: "Unlock all", fix: "Fix with MerchLight →", fixLk: "See and fix · free →", shSub: "We'll email you exactly what it is and how to fix it, with the rest of your report.", shSend: "Email me how to fix it", shInst: "See everything in the app · install free", shNote: "No spam · unsubscribe in one click" },
    es: { title: "El informe de tu tienda", prog: function (u, n) { return u + " de " + n + " desbloqueados"; }, notChecked: "No revisado desde fuera",
      nc: function (p) { return ["Todas las páginas de producto (leímos " + p + ")", "Google Merchant Center", "Tus anuncios de Google y Meta", "Stock y pedidos"]; },
      unlock: "Desbloquea tu informe completo, gratis", unlockSub: "Dónde está cada problema y cómo arreglarlo, y todo lo que no podemos revisar desde fuera.",
      or: "o", mailBtn: "Envíame el informe", phoneTitle: "Recibe tu informe completo", phoneSub: "Te lo enviamos por email para abrirlo en tu ordenador.", send: "Enviar",
      note: "Sin tarjeta · Tu informe te espera en la app", sent: "Enviado. Tus primeros problemas están desbloqueados; instala gratis para verlo todo.",
      bar: function (u, n) { return u + " de " + n + " problemas desbloqueados"; }, unlockN: function (n) { return n === 1 ? "Desbloquea el problema restante" : "Desbloquea los " + n + " problemas restantes"; }, inst: "Instalar gratis · 1 minuto", barBtn: "Desbloquear", fix: "Arreglar con MerchLight →", fixLk: "Ver y arreglar · gratis →", shSub: "Te enviamos por email qué es exactamente y cómo arreglarlo, con el resto de tu informe.", shSend: "Envíame cómo arreglarlo", shInst: "Ver todo en la app · instalar gratis", shNote: "Sin spam · puedes darte de baja con un clic" },
    "pt-BR": { title: "O relatório da sua loja", prog: function (u, n) { return u + " de " + n + " desbloqueados"; }, notChecked: "Não verificado de fora",
      nc: function (p) { return ["Todas as páginas de produto (lemos " + p + ")", "Google Merchant Center", "Seus anúncios do Google e da Meta", "Estoque e pedidos"]; },
      unlock: "Desbloqueie seu relatório completo, grátis", unlockSub: "Onde está cada problema e como corrigir, e tudo o que não conseguimos verificar de fora.",
      or: "ou", mailBtn: "Me envie o relatório", phoneTitle: "Receba seu relatório completo", phoneSub: "Enviamos por email para você abrir no computador.", send: "Enviar",
      note: "Sem cartão · Seu relatório espera por você no app", sent: "Enviado. Os primeiros problemas estão desbloqueados; instale grátis para ver tudo.",
      bar: function (u, n) { return u + " de " + n + " problemas desbloqueados"; }, unlockN: function (n) { return n === 1 ? "Desbloqueie o problema restante" : "Desbloqueie os " + n + " problemas restantes"; }, inst: "Instalar grátis · 1 minuto", barBtn: "Desbloquear", fix: "Corrigir com MerchLight →", fixLk: "Ver e corrigir · grátis →", shSub: "Enviamos por email o que é exatamente e como corrigir, com o resto do seu relatório.", shSend: "Me envie como corrigir", shInst: "Ver tudo no app · instalar grátis", shNote: "Sem spam · cancele com um clique" },
    "pt-PT": { title: "O relatório da tua loja", prog: function (u, n) { return u + " de " + n + " desbloqueados"; }, notChecked: "Não verificado de fora",
      nc: function (p) { return ["Todas as páginas de produto (lemos " + p + ")", "Google Merchant Center", "Os teus anúncios Google e Meta", "Stock e encomendas"]; },
      unlock: "Desbloqueia o teu relatório completo, grátis", unlockSub: "Onde está cada problema e como o corrigir, e tudo o que não conseguimos verificar de fora.",
      or: "ou", mailBtn: "Envia-me o relatório", phoneTitle: "Recebe o teu relatório completo", phoneSub: "Enviamos por email para o abrires no computador.", send: "Enviar",
      note: "Sem cartão · O teu relatório está à tua espera na app", sent: "Enviado. Os primeiros problemas estão desbloqueados; instala grátis para veres tudo.",
      bar: function (u, n) { return u + " de " + n + " problemas desbloqueados"; }, unlockN: function (n) { return n === 1 ? "Desbloqueia o problema que falta" : "Desbloqueia os " + n + " problemas que faltam"; }, inst: "Instalar grátis · 1 minuto", barBtn: "Desbloquear", fix: "Corrigir com a MerchLight →", fixLk: "Ver e corrigir · grátis →", shSub: "Enviamos-te por email o que é exatamente e como o corrigir, com o resto do teu relatório.", shSend: "Envia-me como corrigir", shInst: "Ver tudo na app · instalar grátis", shNote: "Sem spam · cancelas com um clique" },
    fr: { title: "Le rapport de votre boutique", prog: function (u, n) { return u + " sur " + n + " débloqués"; }, notChecked: "Non vérifié de l'extérieur",
      nc: function (p) { return ["Toutes les fiches produit (on en a lu " + p + ")", "Google Merchant Center", "Vos pubs Google et Meta", "Stock et commandes"]; },
      unlock: "Débloquez votre rapport complet, gratuit", unlockSub: "Où se trouve chaque problème et comment le corriger, plus tout ce qu'on ne peut pas vérifier de l'extérieur.",
      or: "ou", mailBtn: "M'envoyer le rapport", phoneTitle: "Recevez votre rapport complet", phoneSub: "On vous l'envoie par email pour l'ouvrir sur votre ordinateur.", send: "Envoyer",
      note: "Sans carte · Votre rapport vous attend dans l’app", sent: "Envoyé. Vos premiers problèmes sont débloqués ; installez gratuitement pour tout voir.",
      bar: function (u, n) { return u + " sur " + n + " problèmes débloqués"; }, unlockN: function (n) { return n === 1 ? "Débloquez le problème restant" : "Débloquez les " + n + " problèmes restants"; }, inst: "Installer gratuitement · 1 minute", barBtn: "Tout débloquer", fix: "Corriger avec MerchLight →", fixLk: "Voir et corriger · gratuit →", shSub: "Nous vous envoyons par email ce que c'est exactement et comment le corriger, avec le reste de votre rapport.", shSend: "Envoyez-moi comment corriger", shInst: "Tout voir dans l'app · installer gratuitement", shNote: "Pas de spam · désinscription en un clic" },
    de: { title: "Dein Shop-Bericht", prog: function (u, n) { return u + " von " + n + " freigeschaltet"; }, notChecked: "Von außen nicht geprüft",
      nc: function (p) { return ["Jede Produktseite (wir haben " + p + " gelesen)", "Google Merchant Center", "Deine Google- und Meta-Anzeigen", "Bestand und Bestellungen"]; },
      unlock: "Schalte deinen vollen Bericht frei, kostenlos", unlockSub: "Wo jedes Problem steckt und wie du es behebst, plus alles, was wir von außen nicht prüfen können.",
      or: "oder", mailBtn: "Bericht per E-Mail", phoneTitle: "Hol dir deinen vollen Bericht", phoneSub: "Wir mailen ihn dir, damit du ihn am Computer öffnen kannst.", send: "Senden",
      note: "Ohne Karte · Dein Bericht wartet in der App", sent: "Gesendet. Deine ersten Probleme sind freigeschaltet; installiere kostenlos, um alles zu sehen.",
      bar: function (u, n) { return u + " von " + n + " Problemen freigeschaltet"; }, unlockN: function (n) { return n === 1 ? "Schalte das übrige Problem frei" : "Schalte die " + n + " übrigen Probleme frei"; }, inst: "Kostenlos installieren · 1 Minute", barBtn: "Alle freischalten", fix: "Mit MerchLight beheben →", fixLk: "Ansehen und beheben · kostenlos →", shSub: "Wir schicken dir per E-Mail, was es genau ist und wie du es behebst, zusammen mit dem Rest deines Berichts.", shSend: "Schick mir, wie ich es behebe", shInst: "Alles in der App sehen · kostenlos installieren", shNote: "Kein Spam · Abmeldung mit einem Klick" },
    sv: { title: "Din butiksrapport", prog: function (u, n) { return u + " av " + n + " upplåsta"; }, notChecked: "Inte kontrollerat utifrån",
      nc: function (p) { return ["Varje produktsida (vi läste " + p + ")", "Google Merchant Center", "Dina Google- och Meta-annonser", "Lager och beställningar"]; },
      unlock: "Lås upp hela rapporten, gratis", unlockSub: "Var varje problem finns och hur du åtgärdar det, plus allt vi inte kan kontrollera utifrån.",
      or: "eller", mailBtn: "Mejla mig rapporten", phoneTitle: "Få hela rapporten", phoneSub: "Vi mejlar den så att du kan öppna den på datorn.", send: "Skicka",
      note: "Inget kort · Din rapport väntar i appen", sent: "Skickat. Dina första problem är upplåsta; installera gratis för att se allt.",
      bar: function (u, n) { return u + " av " + n + " problem upplåsta"; }, unlockN: function (n) { return n === 1 ? "Lås upp det återstående problemet" : "Lås upp de " + n + " återstående problemen"; }, inst: "Installera gratis · 1 minut", barBtn: "Lås upp allt", fix: "Åtgärda med MerchLight →", fixLk: "Se och åtgärda · gratis →", shSub: "Vi mejlar dig exakt vad det är och hur du åtgärdar det, tillsammans med resten av din rapport.", shSend: "Mejla mig hur jag åtgärdar det", shInst: "Se allt i appen · installera gratis", shNote: "Ingen spam · avsluta med ett klick" },
    hi: { title: "आपके स्टोर की रिपोर्ट", prog: function (u, n) { return n + " में से " + u + " अनलॉक"; }, notChecked: "बाहर से नहीं जाँचा गया",
      nc: function (p) { return ["हर प्रोडक्ट पेज (हमने " + p + " पढ़े)", "Google Merchant Center", "आपके Google और Meta विज्ञापन", "स्टॉक और ऑर्डर"]; },
      unlock: "अपनी पूरी रिपोर्ट अनलॉक करें, मुफ़्त", unlockSub: "हर समस्या कहाँ है और उसे कैसे ठीक करें, साथ ही वह सब जो हम बाहर से नहीं जाँच सकते।",
      or: "या", mailBtn: "रिपोर्ट ईमेल करें", phoneTitle: "अपनी पूरी रिपोर्ट पाएँ", phoneSub: "हम इसे ईमेल करेंगे ताकि आप इसे कंप्यूटर पर खोल सकें।", send: "भेजें",
      note: "कार्ड की ज़रूरत नहीं · आपकी रिपोर्ट ऐप में इंतज़ार कर रही है", sent: "भेज दिया। आपकी पहली समस्याएँ अनलॉक हो गईं; सब देखने के लिए मुफ़्त इंस्टॉल करें।",
      bar: function (u, n) { return n + " में से " + u + " समस्याएँ अनलॉक"; }, unlockN: function (n) { return n === 1 ? "बाकी 1 समस्या अनलॉक करें" : "बाकी " + n + " समस्याएँ अनलॉक करें"; }, inst: "मुफ़्त इंस्टॉल करें · 1 मिनट", barBtn: "सब अनलॉक करें", fix: "MerchLight से ठीक करें →", fixLk: "देखें और ठीक करें · मुफ़्त →", shSub: "हम आपको ईमेल पर बताएंगे कि यह असल में क्या है और इसे कैसे ठीक करें, आपकी बाकी रिपोर्ट के साथ।", shSend: "मुझे ठीक करने का तरीका भेजें", shInst: "ऐप में सब देखें · मुफ़्त इंस्टॉल करें", shNote: "कोई स्पैम नहीं · एक क्लिक में सदस्यता छोड़ें" }
  }[LANG] || null;
  (function () {
    var css = document.createElement("style");
    css.textContent =
      ".ml-rep{background:#fff;border:1px solid var(--line);border-radius:22px;overflow:hidden}" +
      ".ml-rh{padding:18px 20px 14px;border-bottom:1px solid var(--line)}.ml-rh b{font-family:var(--display);font-weight:900;font-size:19px;color:var(--night)}" +
      ".ml-prog{display:flex;align-items:center;gap:10px;margin-top:10px;font-size:13px;font-weight:700;color:var(--muted)}" +
      ".ml-bar{flex:1;height:8px;border-radius:99px;background:#EEF1FF;overflow:hidden}.ml-bar i{display:block;height:100%;background:var(--indigo);border-radius:99px;transition:width .5s}" +
      ".ml-it{display:flex;gap:12px;padding:14px 20px;border-bottom:1px solid #F0F1F6;align-items:flex-start}.ml-it>div{min-width:0;flex:1}" +
      ".ml-it .t{font-family:var(--display);font-weight:800;font-size:15px;color:var(--night);display:block}" +
      ".ml-it .x{display:block;font-size:13.5px;color:var(--muted);margin-top:3px;line-height:1.45}" +
      ".ml-it.lk .x{filter:blur(4.5px);user-select:none;pointer-events:none}" +
      ".ml-shov{position:fixed;inset:0;background:rgba(20,33,61,.5);z-index:1000;display:flex;align-items:center;justify-content:center;padding:16px}.ml-sh{background:#fff;border-radius:20px;padding:22px 20px 20px;width:100%;max-width:440px;box-sizing:border-box;box-shadow:0 20px 60px rgba(20,33,61,.3);position:relative}.ml-sh h3{font-family:var(--display);font-weight:900;font-size:21px;line-height:1.2;margin:10px 0 6px;color:var(--night)}.ml-sh p{margin:0 0 14px;color:var(--muted);font-size:14.5px;line-height:1.45}.ml-sh input{width:100%;box-sizing:border-box;border:2px solid var(--line);border-radius:12px;padding:13px 14px;font-size:16px;margin-bottom:10px;font-family:inherit}.ml-sh .ml-sb{width:100%;background:var(--indigo);color:#fff;border:0;font-family:var(--display);font-weight:900;border-radius:12px;padding:14px;font-size:16px;cursor:pointer}.ml-sh .ml-sor{display:block;text-align:center;color:#98A2B3;font-size:13px;margin:10px 0}.ml-sh .ml-si{display:block;text-align:center;border:2px solid #C9D2FA;color:var(--indigo);font-family:var(--display);font-weight:900;border-radius:12px;padding:12px;font-size:15px;text-decoration:none}.ml-sh .ml-sn{font-size:12px;color:#98A2B3;text-align:center;margin-top:10px}.ml-sh .ml-sx{position:absolute;top:10px;right:12px;background:none;border:0;font-size:24px;color:#98A2B3;cursor:pointer;line-height:1}@media (max-width:700px){.ml-shov{align-items:flex-end;padding:0}.ml-sh{border-radius:22px 22px 0 0;max-width:none}}" +
      ".ml-fix{display:inline-block;margin-top:9px;background:#EEF1FF;color:var(--indigo);font-family:var(--display);font-weight:900;font-size:13px;border-radius:999px;padding:7px 13px;border:1.5px solid #C9D2FA;text-decoration:none;white-space:nowrap}.ml-fix:hover{background:#E2E7FF}.ml-fix.lkb{background:var(--indigo);color:#fff;border-color:var(--indigo)}" +
      ".ml-sk{display:block;height:9px;border-radius:9px;background:#E7EAF3;margin-top:8px;width:78%}.ml-sk+.ml-sk{width:52%;margin-top:6px}" +
      ".ml-lock{display:inline-block;width:11px;height:13px;margin-right:7px;vertical-align:-1px;background:url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"%2355607E\" stroke-width=\"2.6\" stroke-linecap=\"round\"><rect x=\"4\" y=\"11\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/></svg>') no-repeat center/contain}" +
      ".ml-nc{padding:12px 20px 14px;border-bottom:1px solid #F0F1F6;background:#FAFBFE}.ml-nc b{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);font-family:var(--display)}" +
      ".ml-nc ul{list-style:none;margin:8px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px}.ml-nc li{background:#fff;border:1px dashed #C9D0E6;border-radius:999px;padding:6px 12px;font-size:13px;font-weight:700;color:var(--ink)}" +
      ".ml-un{position:relative;overflow:hidden;padding:22px 20px 20px;background:linear-gradient(180deg,#F7F8FF,#fff);scroll-margin-top:20px}" +
      ".ml-un:before{content:\"\";position:absolute;right:-60px;top:-80px;width:300px;height:240px;background:radial-gradient(closest-side,rgba(255,217,120,.5),rgba(255,217,120,0));pointer-events:none}" +
      ".ml-un h3{position:relative;font-family:var(--display);font-weight:900;font-size:20px;color:var(--night);margin:0 0 4px}.ml-un p{position:relative;margin:0 0 14px;font-size:14px;color:var(--muted)}" +
      ".ml-btns{position:relative;display:flex;gap:10px;flex-wrap:wrap;align-items:center}" +
      ".ml-pri{background:var(--indigo);color:#fff;font-family:var(--display);font-weight:900;border-radius:999px;padding:13px 20px;font-size:15px;text-decoration:none;text-align:center}" +
      ".ml-sec{background:#fff;color:var(--indigo);border:2px solid var(--line);font-family:var(--display);font-weight:900;border-radius:999px;padding:12px 20px;font-size:15px;text-decoration:none;text-align:center}" +
      ".ml-or{font-size:12px;color:var(--muted);font-weight:700}" +
      ".ml-em{display:flex;flex:1 1 300px;min-width:0;background:#fff;border:2px solid var(--line);border-radius:999px;padding:4px 4px 4px 14px;align-items:center;gap:6px}" +
      ".ml-em:focus-within{border-color:var(--indigo)}.ml-em input{flex:1;min-width:0;border:0;outline:0;font-size:16px;font-family:var(--body);background:transparent;padding:8px 0}" +
      ".ml-em button{background:var(--night);color:#fff;border:0;border-radius:999px;padding:10px 14px;font-size:13.5px;font-weight:800;font-family:var(--display);cursor:pointer;white-space:nowrap}" +
      ".ml-okl{position:relative;font-size:12px;color:var(--muted);margin-top:10px}.ml-sent{position:relative;font-size:14px;font-weight:700;color:#067647;margin-top:10px}" +
      ".ml-ckbar{position:fixed;left:0;right:0;bottom:0;z-index:40;background:#fff;border-top:1px solid #E3E6F2;box-shadow:0 -6px 20px rgba(0,0,0,.08);padding:10px 14px;display:flex;align-items:center;gap:10px}" +
      ".ml-ckbar span{flex:1;font-size:13px;font-weight:800;line-height:1.25;color:var(--night)}.ml-ckbar a{background:#3D55E0;color:#fff;border-radius:999px;padding:11px 16px;font-weight:900;font-size:14px;text-decoration:none;white-space:nowrap}" +
      "body.ml-hasbar .ml-top{bottom:84px}@media (min-width:900px){.ml-ckbar{display:none}body.ml-hasbar .ml-top{bottom:22px}.ck-consent{left:16px;right:auto;margin:0;max-width:420px}}" +
      "@media (max-width:420px){.ml-it{flex-wrap:wrap;gap:6px}.ml-it>div{flex-basis:100%}}" +
      "@media (max-width:700px){.ml-fix{font-size:12px;padding:6px 10px}.ml-it,.ml-rh,.ml-nc,.ml-un{padding-left:14px;padding-right:14px}.ml-em{flex-basis:100%}.ml-btns .ml-sec,.ml-btns .ml-pri{width:100%;box-sizing:border-box}.ml-btns .ml-or{width:100%;text-align:center}}";
    document.head.appendChild(css);
  })();

  // ---- Depois da nota: telemóvel → email para abrir no computador (+ lembrete no dia seguinte); computador → instalar ----
  var HO = {
    en: { hoTitle: "Send the report to your computer", hoSub: "MerchLight is easier to install from a computer. We'll email you the problems and how to fix them, and tomorrow a reminder with the install button.", hoBtn: "Email me my report", hoNote: "Free · no card · unsubscribe in one click", hoDesk: "Already on your computer?", hoInst: "Install free →", hoSent: "Sent ✓ Check your email. Tomorrow at 10am we'll send you the install link for your computer.",
      dkTitle: function (n) { return n === 1 ? "Fix this problem in the app" : "Fix the " + n + " problems in the app"; }, dkB: ["Your full report, already unlocked", "What to fix first and how, step by step", "Google, your ads and stock checked too"], dkCap: "How your report looks in the app" },
    es: { hoTitle: "Envíate el informe al ordenador", hoSub: "Instalar MerchLight es más fácil desde el ordenador. Te mandamos los problemas y cómo arreglarlos, y mañana un recordatorio con el botón para instalar.", hoBtn: "Envíame mi informe", hoNote: "Gratis · sin tarjeta · baja con un clic", hoDesk: "¿Ya estás en el ordenador?", hoInst: "Instalar gratis →", hoSent: "Enviado ✓ Revisa tu email. Mañana a las 10h te mandamos el enlace para instalar desde el ordenador.",
      dkTitle: function (n) { return n === 1 ? "Arregla este problema desde la app" : "Arregla los " + n + " problemas desde la app"; }, dkB: ["Tu informe completo, ya desbloqueado", "Qué arreglar primero y cómo, paso a paso", "Revisa también Google, tus anuncios y el stock"], dkCap: "Así se ve tu informe en la app" },
    "pt-BR": { hoTitle: "Envie o relatório para o computador", hoSub: "Instalar a MerchLight é mais fácil no computador. Enviamos os problemas e como corrigir, e amanhã um lembrete com o botão para instalar.", hoBtn: "Me envie o relatório", hoNote: "Grátis · sem cartão · cancele com um clique", hoDesk: "Já está no computador?", hoInst: "Instalar grátis →", hoSent: "Enviado ✓ Veja seu email. Amanhã às 10h enviamos o link para instalar no computador.",
      dkTitle: function (n) { return n === 1 ? "Corrija este problema no app" : "Corrija os " + n + " problemas no app"; }, dkB: ["Seu relatório completo, já desbloqueado", "O que corrigir primeiro e como, passo a passo", "Verifica também o Google, seus anúncios e o estoque"], dkCap: "Assim fica seu relatório no app" },
    "pt-PT": { hoTitle: "Envia o relatório para o computador", hoSub: "Instalar a MerchLight é mais fácil no computador. Enviamos-te os problemas e como os corrigir, e amanhã um lembrete com o botão para instalar.", hoBtn: "Envia-me o relatório", hoNote: "Grátis · sem cartão · cancelas com um clique", hoDesk: "Já estás no computador?", hoInst: "Instalar grátis →", hoSent: "Enviado ✓ Vê o teu email. Amanhã às 10h enviamos-te o link para instalares no computador.",
      dkTitle: function (n) { return n === 1 ? "Corrige este problema na app" : "Corrige os " + n + " problemas na app"; }, dkB: ["O teu relatório completo, já desbloqueado", "O que corrigir primeiro e como, passo a passo", "Verifica também o Google, os teus anúncios e o stock"], dkCap: "Assim fica o teu relatório na app" },
    fr: { hoTitle: "Envoyez le rapport sur votre ordinateur", hoSub: "MerchLight s'installe plus facilement depuis un ordinateur. Nous vous envoyons les problèmes et comment les corriger, et demain un rappel avec le bouton d'installation.", hoBtn: "Envoyez-moi mon rapport", hoNote: "Gratuit · sans carte · désinscription en un clic", hoDesk: "Déjà sur votre ordinateur ?", hoInst: "Installer gratuitement →", hoSent: "Envoyé ✓ Consultez votre e-mail. Demain à 10 h, nous vous enverrons le lien pour installer depuis votre ordinateur.",
      dkTitle: function (n) { return n === 1 ? "Corrigez ce problème dans l'app" : "Corrigez les " + n + " problèmes dans l'app"; }, dkB: ["Votre rapport complet, déjà débloqué", "Quoi corriger en premier et comment, étape par étape", "Vérifie aussi Google, vos publicités et le stock"], dkCap: "Votre rapport dans l'app" },
    de: { hoTitle: "Schick dir den Bericht an den Computer", hoSub: "MerchLight installierst du am einfachsten am Computer. Wir schicken dir die Probleme und wie du sie behebst, und morgen eine Erinnerung mit dem Installieren-Button.", hoBtn: "Bericht an mich senden", hoNote: "Kostenlos · ohne Karte · mit einem Klick abmelden", hoDesk: "Schon am Computer?", hoInst: "Kostenlos installieren →", hoSent: "Gesendet ✓ Schau in deine E-Mails. Morgen um 10 Uhr schicken wir dir den Link zum Installieren am Computer.",
      dkTitle: function (n) { return n === 1 ? "Behebe dieses Problem in der App" : "Behebe die " + n + " Probleme in der App"; }, dkB: ["Dein vollständiger Bericht, schon freigeschaltet", "Was du zuerst behebst und wie, Schritt für Schritt", "Prüft auch Google, deine Anzeigen und den Bestand"], dkCap: "So sieht dein Bericht in der App aus" },
    sv: { hoTitle: "Skicka rapporten till datorn", hoSub: "MerchLight är enklast att installera från en dator. Vi mejlar dig problemen och hur du löser dem, och i morgon en påminnelse med installationsknappen.", hoBtn: "Mejla min rapport", hoNote: "Gratis · inget kort · avregistrera med ett klick", hoDesk: "Redan vid datorn?", hoInst: "Installera gratis →", hoSent: "Skickat ✓ Kolla din e-post. I morgon kl. 10 skickar vi länken för att installera från datorn.",
      dkTitle: function (n) { return n === 1 ? "Lös det här problemet i appen" : "Lös de " + n + " problemen i appen"; }, dkB: ["Hela din rapport, redan upplåst", "Vad du ska lösa först och hur, steg för steg", "Kontrollerar även Google, dina annonser och lagret"], dkCap: "Så ser din rapport ut i appen" },
    hi: { hoTitle: "रिपोर्ट अपने कंप्यूटर पर भेजें", hoSub: "MerchLight कंप्यूटर से इंस्टॉल करना आसान है। हम आपको समस्याएँ और उन्हें ठीक करने का तरीका भेजेंगे, और कल इंस्टॉल बटन के साथ एक रिमाइंडर।", hoBtn: "मेरी रिपोर्ट भेजें", hoNote: "मुफ़्त · कार्ड की ज़रूरत नहीं · एक क्लिक में अनसब्सक्राइब", hoDesk: "पहले से कंप्यूटर पर हैं?", hoInst: "मुफ़्त इंस्टॉल करें →", hoSent: "भेज दिया ✓ अपना ईमेल देखें। कल सुबह 10 बजे हम कंप्यूटर से इंस्टॉल करने का लिंक भेजेंगे।",
      dkTitle: function (n) { return n === 1 ? "यह समस्या ऐप में ठीक करें" : n + " समस्याएँ ऐप में ठीक करें"; }, dkB: ["आपकी पूरी रिपोर्ट, पहले से अनलॉक", "पहले क्या ठीक करें और कैसे, कदम दर कदम", "Google, आपके विज्ञापन और स्टॉक भी जाँचता है"], dkCap: "ऐप में आपकी रिपोर्ट ऐसी दिखती है" },
  }[LANG] || null;
  (function () {
    var css = document.createElement("style");
    css.textContent =
      ".ml-ho{position:relative;overflow:hidden;background:#fff;border:2px dashed #F5B83D;border-radius:22px;padding:20px 18px 18px;margin:0 0 14px;scroll-margin-top:20px}" +
      ".ml-ho h3{font-family:var(--display);font-weight:900;font-size:20px;line-height:1.2;color:var(--night);margin:0 0 6px}.ml-ho p{margin:0 0 14px;font-size:14.5px;line-height:1.45;color:var(--muted)}" +
      ".ml-ho form{display:grid;gap:10px}.ml-ho input{border:2px solid var(--line);border-radius:14px;padding:13px 14px;font-size:16px;font-family:var(--body);outline:0}.ml-ho input:focus{border-color:var(--indigo)}" +
      ".ml-ho button{background:var(--indigo);color:#fff;border:0;border-radius:14px;padding:14px;font-size:16px;font-weight:900;font-family:var(--display);cursor:pointer}" +
      ".ml-ho .ok{font-size:13px;color:#067647;font-weight:700;margin-top:10px}.ml-ho .dk{font-size:13.5px;color:var(--muted);margin-top:12px;text-align:center}.ml-ho .dk a{color:var(--indigo);font-weight:800;text-decoration:none}" +
      ".ml-ho .done{font-size:15px;font-weight:800;color:#067647;line-height:1.4}" +
      ".ml-dk{display:flex;gap:22px;align-items:center;background:#14213D;color:#fff;border-radius:22px;padding:24px 24px;margin:0 0 14px}" +
      ".ml-dk>div{flex:1;min-width:0}.ml-dk h3{font-family:var(--display);font-weight:900;font-size:24px;line-height:1.2;margin:0 0 12px;color:#fff}" +
      ".ml-dk ul{margin:0 0 18px;padding-left:18px;font-size:15px;line-height:1.7;color:#D9DEEF}" +
      ".ml-dk .go{display:inline-block;background:#F5B83D;color:#14213D;font-family:var(--display);font-weight:900;font-size:17px;border-radius:12px;padding:14px 22px;text-decoration:none}" +
      ".ml-dk small{display:block;margin-top:10px;font-size:13px;color:#AEB6D3}" +
      ".ml-dk figure{flex:0 0 44%;margin:0;text-align:center}.ml-dk img{width:100%;border-radius:12px;display:block;box-shadow:0 10px 30px rgba(0,0,0,.35)}.ml-dk figcaption{font-size:12.5px;color:#AEB6D3;margin-top:8px}" +
      "@media (max-width:900px){.ml-dk{flex-direction:column;align-items:stretch}.ml-dk figure{flex-basis:auto}}";
    document.head.appendChild(css);
  })();
  function handoffBox(n) {
    var box = el("div", "ml-ho"); box.id = "ml-ho";
    if (emailed) {
      box.appendChild(el("div", "done", HO.hoSent));
    } else {
      box.appendChild(el("h3", "", "📩 " + HO.hoTitle));
      box.appendChild(el("p", "", HO.hoSub));
      var f = el("form"); f.noValidate = true;
      var inp = el("input"); inp.type = "email"; inp.autocomplete = "email"; inp.placeholder = "you@yourstore.com"; inp.required = true; inp.setAttribute("aria-label", "Email");
      var b = el("button", "", HO.hoBtn); b.type = "submit";
      f.appendChild(inp); f.appendChild(b); box.appendChild(f);
      box.appendChild(el("div", "ok", "✓ " + HO.hoNote));
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var email = inp.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { inp.focus(); b.textContent = TEXT.checkEmail; return; }
        b.disabled = true; b.textContent = TEXT.sending;
        var tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (x) {}
        post({ intent: "email", id: lastId, email: email, lang: LANG, where: "desktop_handoff", tz: tz })
          .then(function (res) {
            if (res && res.ok) {
              emailed = true;
              track("generate_lead", { store: lastDomain, where: "desktop_handoff" }, "CompleteRegistration");
              decorate(lastReport);
            } else { b.disabled = false; b.textContent = (res && res.message) || TEXT.retry; }
          })
          .catch(function () { b.disabled = false; b.textContent = TEXT.retry; });
      });
    }
    var dk = el("div", "dk"); dk.appendChild(document.createTextNode(HO.hoDesk + " "));
    dk.appendChild(installLink("", "handoff_install", HO.hoInst)); box.appendChild(dk);
    return box;
  }
  function desktopBox(n) {
    var box = el("div", "ml-dk"); box.id = "ml-ho";
    var left = el("div");
    left.appendChild(el("h3", "", HO.dkTitle(n)));
    var ul = el("ul"); HO.dkB.forEach(function (t) { ul.appendChild(el("li", "", t)); }); left.appendChild(ul);
    left.appendChild(installLink("go", "desk_box", RP.inst));
    left.appendChild(el("small", "", RP.note));
    box.appendChild(left);
    var fig = el("figure"); var img = el("img"); img.src = "/assets/screens/prio.webp"; img.alt = HO.dkCap; img.width = 720; img.height = 481; img.loading = "lazy";
    fig.appendChild(img); fig.appendChild(el("figcaption", "", HO.dkCap)); box.appendChild(fig);
    return box;
  }
  var lastReport = null;
  function isPhone() { return window.matchMedia && window.matchMedia("(max-width: 700px)").matches; }
  function decorate(r) {
    lastReport = r;
    ["ml-rep", "ml-ck-bar", "ml-ck-top", "ml-ho"].forEach(function (id) { var old = $(id); if (old) old.parentNode.removeChild(old); });
    // The old blocks stay in the page (the install link is read from .ck-cta) but are hidden.
    ["ck-fix-title", "ck-issues", "ck-locked", "ck-mail"].forEach(function (id) { if ($(id)) $(id).hidden = true; });
    var cta = document.querySelector("#ck-result .ck-cta"); if (cta) cta.style.display = "none";
    var items = r.top.map(function (i) { return { t: i, open: true }; })
      .concat((r.lockedItems || []).map(function (i) { return { t: i, open: false }; }));
    var n = items.length;
    if (!n || !RP) return;
    var unlocked = emailed ? r.top.length : 1;
    $("ck-headline").textContent = TEXT.found(n);
    var rep = el("div", "ml-rep"); rep.id = "ml-rep";
    var rh = el("div", "ml-rh"); rh.appendChild(el("b", "", RP.title));
    var pr = el("div", "ml-prog"); var bar = el("div", "ml-bar"); var fill = el("i"); fill.style.width = Math.max(6, Math.round(unlocked / n * 100)) + "%";
    bar.appendChild(fill); pr.appendChild(bar); pr.appendChild(el("span", "", RP.prog(unlocked, n))); rh.appendChild(pr); rep.appendChild(rh);
    items.forEach(function (it, k) {
      var open = k < unlocked;
      var row = el("div", "ml-it" + (open ? "" : " lk"));
      row.appendChild(el("span", "ck-tag " + it.t.severity, SEVERITY_LABEL[it.t.severity] || TEXT.issue));
      var body = el("div");
      var t = el("span", "t"); if (!open) t.appendChild(el("span", "ml-lock")); t.appendChild(document.createTextNode(it.t.title)); body.appendChild(t);
      if (open) body.appendChild(el("span", "x", it.t.detail));
      else if (it.t.detail) { var x = el("span", "x", it.t.detail); x.setAttribute("aria-hidden", "true"); body.appendChild(x); }
      else { body.appendChild(el("span", "ml-sk")); body.appendChild(el("span", "ml-sk")); }
      if (RP.fix && !open && !emailed && RP.shSend && it.t.code) {
        // Problema bloqueado: abre o quadro "email ou instalar" em vez de ir logo para a App Store.
        var fb = el("button", "ml-fix lkb", RP.fixLk); fb.type = "button";
        (function (item, idx) { fb.addEventListener("click", function () { openSheet(item, idx); }); })(it.t, k);
        body.appendChild(fb);
      } else if (RP.fix) body.appendChild(installLink(open ? "ml-fix" : "ml-fix lkb", (open ? "fix_open_" : "fix_lock_") + k, open ? RP.fix : RP.fixLk));
      row.appendChild(body); rep.appendChild(row);
    });
    var nc = el("div", "ml-nc"); nc.appendChild(el("b", "", RP.notChecked)); var ul = el("ul");
    RP.nc(r.checkedProducts || 50).forEach(function (txt) { var li = el("li"); li.appendChild(el("span", "ml-lock")); li.appendChild(document.createTextNode(txt)); ul.appendChild(li); });
    nc.appendChild(ul); rep.appendChild(nc);
    var phone = isPhone();
    var un = el("div", "ml-un"); un.id = "ml-unlock";
    un.appendChild(el("h3", "", phone ? RP.phoneTitle : (n - unlocked > 0 ? RP.unlockN(n - unlocked) : RP.unlock)));
    un.appendChild(el("p", "", phone ? RP.phoneSub : RP.unlockSub));
    var btns = el("div", "ml-btns");
    var f = el("form", "ml-em"); f.noValidate = true;
    var inp = el("input"); inp.type = "email"; inp.autocomplete = "email"; inp.placeholder = "you@yourstore.com"; inp.required = true; inp.setAttribute("aria-label", "Email");
    var b = el("button", "", phone ? RP.send : RP.mailBtn); b.type = "submit";
    f.appendChild(inp); f.appendChild(b);
    var inst = installLink(phone ? "ml-sec" : "ml-pri", "result_unlock", RP.inst);
    if (phone) { btns.appendChild(f); btns.appendChild(el("span", "ml-or", RP.or)); btns.appendChild(inst); }
    else { btns.appendChild(inst); btns.appendChild(el("span", "ml-or", RP.or)); btns.appendChild(f); }
    if (emailed) { f.style.display = "none"; Array.prototype.forEach.call(btns.querySelectorAll(".ml-or"), function (o) { o.style.display = "none"; }); }
    un.appendChild(btns);
    un.appendChild(el("div", emailed ? "ml-sent" : "ml-okl", emailed ? RP.sent : RP.note));
    rep.appendChild(un);
    document.querySelector("#ck-result .ck-score").insertAdjacentElement("afterend", rep);
    var hoBox = HO ? (phone ? handoffBox(n) : desktopBox(n)) : null;
    if (hoBox) {
      document.querySelector("#ck-result .ck-score").insertAdjacentElement("afterend", hoBox);
      if (phone) un.style.display = "none"; // no telemóvel o pedido de email passa a estar em cima
    }
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = inp.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { inp.focus(); b.textContent = TEXT.checkEmail; return; }
      b.disabled = true; b.textContent = TEXT.sending;
      post({ intent: "email", id: lastId, email: email, lang: LANG, where: phone ? "unlock_phone" : "unlock" })
        .then(function (res) {
          if (res && res.ok) {
            emailed = true;
            track("generate_lead", { store: lastDomain, where: "unlock" }, "CompleteRegistration");
            decorate(lastReport);
          } else { b.disabled = false; b.textContent = (res && res.message) || TEXT.retry; }
        })
        .catch(function () { b.disabled = false; b.textContent = TEXT.retry; });
    });
    var sb = el("div", "ml-ckbar"); sb.id = "ml-ck-bar";
    sb.appendChild(el("span", "", RP.bar(unlocked, n)));
    var go2 = el("a", "", RP.barBtn); go2.href = "#ml-unlock";
    go2.addEventListener("click", function (e) {
      e.preventDefault();
      var target = phone && hoBox ? hoBox : un;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(function () { var i = target.querySelector("input"); if (!emailed && i) i.focus(); }, 500);
    });
    sb.appendChild(go2);
    document.body.appendChild(sb);
    document.body.classList.add("ml-hasbar");
  }
  // ---- Quadro de um problema bloqueado: pedir o email (com esse problema) ou instalar ----
  function openSheet(item, idx) {
    closeSheet();
    var ov = el("div", "ml-shov"); ov.id = "ml-shov";
    var sh = el("div", "ml-sh"); sh.setAttribute("role", "dialog"); sh.setAttribute("aria-modal", "true");
    var x = el("button", "ml-sx", "×"); x.type = "button"; x.setAttribute("aria-label", "Close"); x.addEventListener("click", closeSheet); sh.appendChild(x);
    sh.appendChild(el("span", "ck-tag " + item.severity, SEVERITY_LABEL[item.severity] || TEXT.issue));
    var h = el("h3", "", item.title); h.id = "ml-sh-t"; sh.setAttribute("aria-labelledby", "ml-sh-t"); sh.appendChild(h);
    sh.appendChild(el("p", "", RP.shSub));
    var f = el("form"); f.noValidate = true;
    var inp = el("input"); inp.type = "email"; inp.autocomplete = "email"; inp.placeholder = "you@yourstore.com"; inp.required = true; inp.setAttribute("aria-label", "Email");
    var b = el("button", "ml-sb", RP.shSend); b.type = "submit";
    f.appendChild(inp); f.appendChild(b); sh.appendChild(f);
    sh.appendChild(el("span", "ml-sor", RP.or));
    sh.appendChild(installLink("ml-si", "sheet_install_" + idx, RP.shInst));
    sh.appendChild(el("div", "ml-sn", RP.shNote));
    ov.appendChild(sh);
    ov.addEventListener("click", function (e) { if (e.target === ov) closeSheet(); });
    document.addEventListener("keydown", sheetKey);
    document.body.appendChild(ov);
    setTimeout(function () { if (!isPhone()) inp.focus(); }, 50);
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = inp.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { inp.focus(); b.textContent = TEXT.checkEmail; return; }
      b.disabled = true; b.textContent = TEXT.sending;
      post({ intent: "email", id: lastId, email: email, lang: LANG, where: "locked_problem", problem: item.code })
        .then(function (res) {
          if (res && res.ok) {
            emailed = true;
            track("generate_lead", { store: lastDomain, where: "locked_problem" }, "CompleteRegistration");
            closeSheet();
            decorate(lastReport);
          } else { b.disabled = false; b.textContent = (res && res.message) || TEXT.retry; }
        })
        .catch(function () { b.disabled = false; b.textContent = TEXT.retry; });
    });
  }
  function sheetKey(e) { if (e.key === "Escape") closeSheet(); }
  function closeSheet() {
    var ov = $("ml-shov"); if (ov) ov.parentNode.removeChild(ov);
    document.removeEventListener("keydown", sheetKey);
  }
  var emailed = false;

  // ---- Result ----
  function speedLine(text) {
    var line = $("ck-speedline");
    if (!line) {
      line = el("p", "", "");
      line.id = "ck-speedline";
      line.style.cssText = "margin:6px 0 0;font-size:14px;font-weight:700;color:var(--indigo)";
      $("ck-headline").parentNode.insertBefore(line, $("ck-headline").nextSibling);
    }
    line.textContent = text;
    line.hidden = !text;
  }
  function render(r, update) {
    lastId = r.id || lastId;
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
    speedLine(r.speedPending ? TEXT.speedPending : update ? TEXT.speedDone : "");
    if (update) { decorate(r); return; }
    $("ck-mail").hidden = false;
    $("ck-mail-go").disabled = false;
    $("ck-mail-go").textContent = TEXT.send;
    decorate(r);
    result.hidden = false;
    steps.hidden = true;
    result.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    setTimeout(openModal, 1800);
    setTimeout(askConsent, 6000);
    if (r.speedPending && r.id) {
      var id = r.id;
      post({ intent: "speed", id: id, lang: LANG })
        .then(function (r2) { if (r2 && r2.ok && lastId === id) render(r2, true); else if (lastId === id) speedLine(""); })
        .catch(function () { if (lastId === id) speedLine(""); });
    }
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
        render(r);
        track("free_check_completed", { store: r.domain, score: r.score }, "Lead", r.id ? "chk_" + r.id : undefined);
        sendLead(r.id);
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
    post({ intent: "email", id: lastId, email: email, lang: LANG, where: "report_box" })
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
    var rp = $("ml-rep"); if (rp) rp.parentNode.removeChild(rp);
    result.hidden = true;
    steps.hidden = false;
    emailed = false;
    var bar = $("ml-ck-bar"); if (bar) bar.parentNode.removeChild(bar);
    document.body.classList.remove("ml-hasbar");
    input.value = "";
    window.scrollTo({ top: 0 });
    input.focus();
  });

  // ?store=example.com fills the box and runs the check (links from posts and emails).
  var preset = new URLSearchParams(location.search).get("store");
  if (preset) { input.value = preset; form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event("submit")); }
})();
