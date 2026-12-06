/* Site behaviour. Content lives in js/config.js; you shouldn't need to edit this file. */
(function () {
  var SITE = window.SITE || { businessName: "", whatsapp: "", products: [] };
  var CATEGORY_LABEL = { equipment: "Equipment", machinery: "Machinery", parts: "Machine Parts" };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function waLink(msg) {
    return "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(msg.replace(/\{business\}/g, SITE.businessName));
  }

  /* ---------- Product cards ---------- */
  function cardHTML(p) {
    var label = CATEGORY_LABEL[p.category] || "";
    var img = p.image
      ? '<img src="' + esc(p.image) + '" alt="' + esc(p.alt || p.name) + '" loading="lazy" decoding="async">'
      : '<div class="img-ph" role="img" aria-label="Photo placeholder for ' + esc(p.name) + '">[Photo: ' + esc(p.name) + "]</div>";
    var tag = p.status === "order"
      ? '<span class="tag tag--order">On order</span>'
      : '<span class="tag tag--available">Available</span>';
    var specs = (p.specs || []).map(function (s) {
      return "<li><span>" + esc(s[0]) + "</span><span>" + esc(s[1]) + "</span></li>";
    }).join("");
    var msg = "Hello {business}, I'm interested in: " + p.name + ". Is it available, and what is the price?";
    return '<article class="card reveal" data-category="' + esc(p.category) + '">' +
      '<div class="card-img">' + tag + img + "</div>" +
      '<div class="card-body">' +
        '<div class="card-cat">' + esc(label) + "</div>" +
        "<h3>" + esc(p.name) + "</h3>" +
        (specs ? '<ul class="specs">' + specs + "</ul>" : '<div class="specs"></div>') +
        (p.price ? '<p class="price">' + esc(p.price) + "</p>" : "") +
        '<a class="btn btn--dark" href="' + esc(waLink(msg)) + '" target="_blank" rel="noopener" aria-label="Enquire on WhatsApp about ' + esc(p.name) + '">' +
          '<svg aria-hidden="true"><use href="#i-wa"/></svg>Enquire on WhatsApp</a>' +
      "</div></article>";
  }

  // Grids: <div data-products="all|equipment|machinery|parts">
  document.querySelectorAll("[data-products]").forEach(function (grid) {
    var cat = grid.getAttribute("data-products");
    var list = SITE.products.filter(function (p) { return cat === "all" || p.category === cat; });
    grid.innerHTML = list.length
      ? list.map(cardHTML).join("")
      : '<p class="empty">No items listed yet. Ask us on WhatsApp what we have in stock.</p>';
  });

  // Carousel: <div data-featured>
  document.querySelectorAll("[data-featured]").forEach(function (track) {
    var list = SITE.products.filter(function (p) { return p.featured; }).slice(0, 6);
    track.innerHTML = list.map(cardHTML).join("").replace(/ reveal"/g, '"');
  });

  // Static WhatsApp links: data-wa="message ({business} is replaced)"
  document.querySelectorAll("[data-wa]").forEach(function (a) { a.href = waLink(a.getAttribute("data-wa")); });

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Header ---------- */
  var header = document.querySelector(".header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var toggle = document.querySelector(".menu-toggle"), mnav = document.getElementById("mobile-nav");
  if (toggle && mnav) {
    toggle.addEventListener("click", function () {
      var open = mnav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    mnav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { mnav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); });
    });
  }

  /* ---------- Scroll reveal (cards one after another) ---------- */
  function setStagger() {
    document.querySelectorAll(".grid").forEach(function (g) {
      var i = 0;
      Array.prototype.forEach.call(g.children, function (c) {
        if (!c.hidden && !c.classList.contains("in")) c.style.transitionDelay = (i++ % 3) * 0.12 + "s";
      });
    });
    document.querySelectorAll(".info-grid, .steps, .why-grid").forEach(function (g) {
      Array.prototype.forEach.call(g.children, function (el, i) { el.style.transitionDelay = (i % 3) * 0.12 + "s"; });
    });
  }
  setStagger();
  var items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target; el.classList.add("in"); io.unobserve(el);
        setTimeout(function () { el.style.transitionDelay = "0s"; }, 1200); // keep hover snappy afterwards
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Filter tabs (quick fade) ---------- */
  document.querySelectorAll("[data-filter-for]").forEach(function (tablist) {
    var grid = document.getElementById(tablist.getAttribute("data-filter-for"));
    var tabs = tablist.querySelectorAll(".tab");
    var empty = grid.parentNode.querySelector(".filter-empty");
    function apply(f) {
      var shown = 0;
      Array.prototype.forEach.call(grid.querySelectorAll(".card"), function (c) {
        var match = f === "all" || c.getAttribute("data-category") === f;
        c.hidden = !match;
        if (match) { shown++; c.classList.add("in"); c.style.transitionDelay = "0s"; }
      });
      if (empty) empty.hidden = shown > 0;
    }
    tabs.forEach(function (t) {
      t.addEventListener("click", function () {
        if (t.getAttribute("aria-selected") === "true") return;
        tabs.forEach(function (x) { x.setAttribute("aria-selected", x === t ? "true" : "false"); });
        var f = t.getAttribute("data-filter");
        if (reduce) { apply(f); return; }
        grid.classList.add("fading");
        setTimeout(function () { apply(f); grid.classList.remove("fading"); }, 220);
      });
    });
  });

  /* ---------- Carousel (arrows + native swipe) ---------- */
  document.querySelectorAll(".carousel").forEach(function (c) {
    var track = c.querySelector(".carousel-track");
    var prev = c.parentNode.querySelector("[data-prev]"), next = c.parentNode.querySelector("[data-next]");
    function step() {
      var first = track.children[0];
      if (!first) return track.clientWidth;
      return first.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 20);
    }
    function update() {
      var max = track.scrollWidth - track.clientWidth - 2;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max;
    }
    if (prev) prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: reduce ? "auto" : "smooth" }); });
    if (next) next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: reduce ? "auto" : "smooth" }); });
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" && next) { e.preventDefault(); next.click(); }
      if (e.key === "ArrowLeft" && prev) { e.preventDefault(); prev.click(); }
    });
    update();
  });
})();
