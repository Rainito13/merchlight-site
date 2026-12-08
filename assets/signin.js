// Atalho "Sign in" (ícone da lâmpada): abre e fecha o menu; Esc e clique fora fecham.
(function () {
  var wrap = document.querySelector(".ml-signin");
  if (!wrap) return;
  var btn = wrap.querySelector(".ml-signin-btn");
  var pop = wrap.querySelector(".ml-signin-pop");
  function set(open) {
    pop.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) { var first = pop.querySelector("a"); if (first) first.focus(); }
  }
  btn.addEventListener("click", function (e) { e.stopPropagation(); set(!pop.classList.contains("open")); });
  document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) set(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && pop.classList.contains("open")) { set(false); btn.focus(); } });
})();

// Botão "voltar ao topo": aparece depois de descer um pouco na página.
(function () {
  var b = document.createElement("button");
  b.type = "button";
  b.className = "ml-top";
  b.setAttribute("aria-label", "Back to top");
  b.title = "Back to top";
  b.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(b);
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function onScroll() { b.classList.toggle("show", window.scrollY > 600); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  b.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });
})();
