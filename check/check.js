// MerchLight — free store check (merchlight.com/check, merchlight.com/es/check).
// Calls the app's public endpoint; Google and Meta tags load only if the visitor allows cookies.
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
  // Events before the visitor answers the cookie question wait here; "Allow" sends them, "No" drops them.
  var queued = [];
  function track(gaEvent, params, fbEvent, eventId) {
    if (!tracking) { if (readConsent() !== "no" && queued.length < 20) queued.push([gaEvent, params, fbEvent, eventId]); return; }
    try { window.gtag("event", gaEvent, params || {}); } catch (e) {}
    var opts = eventId ? { eventID: eventId } : undefined;
    try { if (fbEvent) window.fbq("track", fbEvent, params || {}, opts); else window.fbq("trackCustom", gaEvent, params || {}, opts); } catch (e) {}
  }
  // Same check counted on the server too (Meta merges it with the pixel event by its id). Only with consent.
  var leadSent = {};
  function sendLead(id) {
    if (!id || leadSent[id] || readConsent() !== "yes") return;
    leadSent[id] = true;
    var body = { intent: "consent", id: id, lang: LANG, page: location.href.split("?")[0] };
    if (CLICK.fbclid) { body.fbclid = CLICK.fbclid; body.fbclidAt = CLICK.fbclidAt; }
    try { post(body).catch(function () {}); } catch (e) {}
  }
  // The cookie question waits until the visitor has seen their result: on phones the banner used to
  // cover the "Check my store" button (and the box itself once the keyboard opened).
  var consent = readConsent();
  if (consent === "yes") loadTags();
  function askConsent() { if (readConsent() !== "yes" && readConsent() !== "no") $("ck-consent").classList.add("open"); }
  $("ck-yes").addEventListener("click", function () {
    saveConsent("yes"); $("ck-consent").classList.remove("open"); loadTags();
    var q = queued; queued = []; q.forEach(function (e) { track(e[0], e[1], e[2], e[3]); });
    sendLead(lastId);
  });
  $("ck-no").addEventListener("click", function () { saveConsent("no"); queued = []; $("ck-consent").classList.remove("open"); });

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
    if (CLICK.fbclid && readConsent() === "yes" && href.indexOf("fbclid=") < 0) href += (href.indexOf("?") < 0 ? "?" : "&") + "fbclid=" + encodeURIComponent(CLICK.fbclid);
    return href;
  }
  // Os links de instalação são criados antes da resposta aos cookies: acrescenta o clique no momento do clique.
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href*='apps.shopify.com']") : null;
    if (!a || !CLICK.fbclid || readConsent() !== "yes" || a.href.indexOf("fbclid=") >= 0) return;
    a.href += (a.href.indexOf("?") < 0 ? "?" : "&") + "fbclid=" + encodeURIComponent(CLICK.fbclid);
  }, true);
  function installLink(cls, where, text) {
    var a = el("a", cls, text);
    a.href = installUrl(where); a.target = "_blank"; a.rel = "noopener";
    a.addEventListener("click", function () { track("install_click", { store: lastDomain, where: where }, "AddToCart"); });
    return a;
  }
  function decorate(r) {
    ["ml-ck-top", "ml-ck-bar"].forEach(function (id) { var old = $(id); if (old) old.parentNode.removeChild(old); });
    var total = r.top.length + (r.lockedTotal || 0);
    var top = el("div", "ml-cktop"); top.id = "ml-ck-top";
    top.appendChild(el("b", "", UP.top(total)));
    top.appendChild(el("span", "", UP.topSub));
    top.appendChild(installLink("", "result_top", UP.btn));
    document.querySelector("#ck-result .ck-score").insertAdjacentElement("afterend", top);
    var bar = el("div", "ml-ckbar"); bar.id = "ml-ck-bar";
    bar.appendChild(el("span", "", UP.bar(total)));
    bar.appendChild(installLink("", "result_bar", UP.btn));
    document.body.appendChild(bar);
    document.body.classList.add("ml-hasbar");
    var note = document.querySelector("#ck-mail small"); if (note) note.textContent = UP.mailNote;
    var cards = Array.prototype.slice.call($("ck-issues").children);
    if (cards.length < 2 || emailed) { $("ck-mail").hidden = emailed || cards.length >= 2 ? true : false; return; }
    var gate = el("div", "ml-ckgate locked");
    cards.slice(1).forEach(function (c) { gate.appendChild(c); });
    var over = el("div", "ml-ckover");
    over.appendChild(el("b", "", UP.gate(cards.length - 1)));
    over.appendChild(el("span", "", UP.gateSub)).style.fontSize = "13px";
    var f = el("form"); f.noValidate = true;
    var inp = el("input"); inp.type = "email"; inp.autocomplete = "email"; inp.placeholder = "you@yourstore.com"; inp.required = true;
    var b = el("button", "", UP.gateBtn); b.type = "submit";
    f.appendChild(inp); f.appendChild(b); over.appendChild(f); gate.appendChild(over);
    $("ck-issues").appendChild(gate);
    $("ck-mail").hidden = true;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = inp.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { inp.focus(); b.textContent = TEXT.checkEmail; return; }
      b.disabled = true; b.textContent = TEXT.sending;
      post({ intent: "email", id: lastId, email: email, lang: LANG })
        .then(function (res) {
          if (res && res.ok) {
            emailed = true;
            gate.classList.remove("locked"); over.parentNode.removeChild(over);
            track("generate_lead", { store: lastDomain, where: "gate" }, "CompleteRegistration");
          } else { b.disabled = false; b.textContent = (res && res.message) || TEXT.retry; }
        })
        .catch(function () { b.disabled = false; b.textContent = TEXT.retry; });
    });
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
