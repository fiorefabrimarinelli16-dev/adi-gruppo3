/* ADI Design Museum — interazioni e motion.
   Il contenuto è visibile senza JS. Le animazioni partono solo se l'utente non ha chiesto
   meno movimento (impostazione del sistema operativo). */
(function () {
  "use strict";
  var doc = document.documentElement;
  var lang = doc.lang === "en" ? "en" : "it";
  var osReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  try { localStorage.removeItem("adi-reduce-motion"); } catch (e) {} // vecchio interruttore nel footer, tolto il 21/12

  /* ---------- Stato di apertura (Europe/Rome): aperto tutti i giorni tranne venerdì, 10.30–20.00 ---------- */
  function romeNow() {
    var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Rome", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
    return { day: o.weekday, min: parseInt(o.hour, 10) * 60 + parseInt(o.minute, 10) };
  }
  var T = {
    it: { openNow: "Aperto ora · fino alle 20.00", openLater: "Oggi aperto 10.30–20.00", closedToday: "Oggi chiuso (venerdì) · domani 10.30–20.00", closedNow: "Chiuso ora · riapre alle 10.30", closedEve: "Chiuso ora · domani chiuso (venerdì)" },
    en: { openNow: "Open now · until 8 pm", openLater: "Open today 10.30 am–8 pm", closedToday: "Closed today (Friday) · open tomorrow 10.30 am–8 pm", closedNow: "Closed now · reopens at 10.30 am", closedEve: "Closed now · closed tomorrow (Friday)" }
  }[lang];
  document.querySelectorAll("[data-status]").forEach(function (el) {
    var n = romeNow(), open = false, txt;
    if (n.day === "Fri") txt = T.closedToday;
    else if (n.min >= 630 && n.min < 1200) { txt = T.openNow; open = true; }
    else if (n.min < 630) txt = T.openLater;
    else txt = n.day === "Thu" ? T.closedEve : T.closedNow;
    el.textContent = txt; el.setAttribute("data-open", String(open));
  });

  /* ---------- Menu a tutto schermo ---------- */
  var menu = document.getElementById("menu");
  var openBtn = document.querySelector("[data-menu-open]");
  var lastFocus = null;
  function focusables() { return menu.querySelectorAll("a[href], button:not([disabled])"); }
  function trap(e) {
    if (e.key === "Escape") { closeMenu(); return; }
    if (e.key !== "Tab") return;
    var f = focusables(), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function animated() { return window.gsap && !osReduce; }
  function openMenu() {
    lastFocus = document.activeElement;
    menu.classList.add("is-open"); menu.removeAttribute("inert");
    openBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", trap);
    if (animated()) {
      gsap.fromTo(menu, { yPercent: -100 }, { yPercent: 0, duration: 0.6, ease: "expo.out" });
      gsap.fromTo(menu.querySelectorAll(".menu__primary > li > a span"), { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: "expo.out", stagger: 0.06, delay: 0.1 });
    }
    var first = menu.querySelector(".menu__close"); if (first) first.focus();
  }
  function closeMenu() {
    function done() { menu.classList.remove("is-open"); menu.setAttribute("inert", ""); }
    openBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    document.removeEventListener("keydown", trap);
    if (animated()) gsap.to(menu, { yPercent: -100, duration: 0.4, ease: "power2.in", onComplete: done }); else done();
    if (lastFocus) lastFocus.focus();
  }
  if (menu && openBtn) {
    menu.setAttribute("inert", "");
    openBtn.addEventListener("click", openMenu);
    menu.querySelectorAll("[data-menu-close]").forEach(function (b) { b.addEventListener("click", closeMenu); });
  }

  /* ---------- Header che si nasconde scendendo ---------- */
  var header = document.querySelector(".header"), lastY = window.scrollY, ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY;
      var hide = y > lastY && y > 240;
      if (header) header.classList.toggle("is-hidden", hide);
      doc.classList.toggle("is-top", hide); // la barra di sezione sale quando l'header si nasconde
      lastY = y; ticking = false;
    });
  }, { passive: true });
  document.addEventListener("focusin", function () { if (header) header.classList.remove("is-hidden"); doc.classList.remove("is-top"); });

  /* ---------- Menu a tendina delle sezioni nell'header ---------- */
  var navItems = document.querySelectorAll(".nav__item");
  function closeDrops(except) {
    navItems.forEach(function (it) {
      if (it === except) return;
      it.classList.remove("is-open");
      var b = it.querySelector(".nav__btn"); if (b) b.setAttribute("aria-expanded", "false");
    });
  }
  navItems.forEach(function (it) {
    var btn = it.querySelector(".nav__btn");
    btn.addEventListener("click", function () {
      var open = !it.classList.contains("is-open");
      closeDrops(it);
      it.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      if (open) { var a = it.querySelector(".nav__drop a"); if (a && !matchMedia("(hover: hover)").matches) a.focus(); }
    });
    it.addEventListener("focusout", function (e) { if (!it.contains(e.relatedTarget)) { it.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); } });
  });
  document.addEventListener("click", function (e) { if (!e.target.closest(".nav__item")) closeDrops(); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var open = document.querySelector(".nav__item.is-open");
    if (open) { closeDrops(); open.querySelector(".nav__btn").focus(); }
  });

  /* ---------- Barra di sezione: la voce corrente sempre in vista (mobile) ---------- */
  document.querySelectorAll(".section-bar__list").forEach(function (list) {
    var cur = list.querySelector('[aria-current="page"]');
    if (cur) list.scrollLeft = cur.parentNode.offsetLeft - (list.clientWidth - cur.offsetWidth) / 2;
  });

  /* ---------- Filtri (mostre, eventi) con Flip ---------- */
  document.querySelectorAll("[data-filter-group]").forEach(function (group) {
    var target = document.getElementById(group.getAttribute("data-filter-group"));
    if (!target) return;
    var live = document.getElementById(group.getAttribute("data-filter-group") + "-count");
    group.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-filter");
        group.querySelectorAll("[data-filter]").forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        var items = target.querySelectorAll("[data-cat]");
        var state = (animated() && window.Flip) ? Flip.getState(items) : null;
        var shown = 0;
        items.forEach(function (it) { var ok = f === "all" || it.getAttribute("data-cat").split(" ").indexOf(f) > -1; it.hidden = !ok; if (ok) shown++; });
        if (live) live.textContent = shown;
        if (state) Flip.from(state, { duration: 0.5, ease: "power2.inOut", absolute: true, onEnter: function (e) { return gsap.fromTo(e, { opacity: 0 }, { opacity: 1, duration: 0.3 }); }, onLeave: function (e) { return gsap.to(e, { opacity: 0, duration: 0.2 }); } });
      });
    });
  });

  /* ---------- Motion GSAP ---------- */
  if (!window.gsap || osReduce) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);
  if (window.Flip) gsap.registerPlugin(Flip);
  doc.classList.add("js-motion");

  var mm = gsap.matchMedia();
  mm.add({ desk: "(min-width: 56rem)", any: "(min-width: 0px)" }, function (ctx) {
    // Titoli per righe mascherate (SplitText gestisce aria-label e ricalcolo al resize)
    document.querySelectorAll("[data-split]").forEach(function (el) {
      if (!window.SplitText) return;
      SplitText.create(el, {
        type: "lines", mask: "lines", autoSplit: true,
        onSplit: function (self) {
          // la maschera taglia le lettere con le gambe (g, p): le diamo spazio sotto senza spostare il testo
          if (self.masks) gsap.set(self.masks, { paddingBottom: "0.14em", marginBottom: "-0.14em" });
          return gsap.from(self.lines, {
            yPercent: 105, duration: 0.9, ease: "expo.out", stagger: 0.08,
            scrollTrigger: el.hasAttribute("data-split-now") ? null : { trigger: el, start: "top 88%", once: true }
          });
        }
      });
    });

    // Gruppi di card / righe: entrano insieme, una volta sola
    gsap.set("[data-reveal]", { opacity: 0, y: 24 });
    ScrollTrigger.batch("[data-reveal]", {
      start: "top 90%", once: true,
      onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.06, overwrite: true }); }
    });

    // Immagini: leggero zoom dentro la maschera legato allo scroll (solo desktop)
    if (ctx.conditions.desk) {
      document.querySelectorAll("[data-zoom] img").forEach(function (img) {
        gsap.fromTo(img, { scale: 1.08 }, { scale: 1, ease: "none", scrollTrigger: { trigger: img.closest("[data-zoom]"), start: "top bottom", end: "bottom top", scrub: 0.6 } });
      });
    }
  });

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
})();
