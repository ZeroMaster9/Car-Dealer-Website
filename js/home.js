/* Home page: hero rotator, line-up, flagship block, offers, showrooms, FAQ. */
(function () {
  "use strict";
  var models = window.ZERO_MODELS;

  /* ---------- hero ---------- */
  var featured = ["mg7", "cyberster", "mg-rx9"].map(Zero.model).filter(Boolean);
  var slides = document.getElementById("hero-slides");
  var dots = document.getElementById("hero-dots");

  slides.innerHTML = featured.map(function (m, i) {
    return '<div class="hero-slide' + (i === 0 ? " on" : "") + '" role="group" aria-roledescription="slide" aria-label="' + Zero.esc(m.name) + '">' +
      '<div class="hero-copy">' +
        '<span class="hero-eyebrow">' + Zero.esc(m.body) + " &middot; " + Zero.esc(m.fuel) + "</span>" +
        '<h2 class="hero-model">' + Zero.esc(m.name) + "</h2>" +
        '<p class="tagline">' + Zero.esc(m.blurb) + "</p>" +
        '<p class="from"><span>From</span> <b>' + Zero.money(m.price) + "</b></p>" +
        '<div class="cta"><a class="btn" href="' + Zero.modelUrl(m.id) + '">Explore the ' + Zero.esc(m.name) + "</a>" +
        '<a class="btn btn-ghost" href="view-our-cars.html?book=1&amp;m=' + m.id + '">Book a test drive</a></div>' +
      "</div>" +
      '<div class="hero-art"><img src="' + m.image + '" alt="' + Zero.esc(m.name) + '"></div>' +
      "</div>";
  }).join("");

  dots.innerHTML = featured.map(function (m, i) {
    return '<button type="button" data-slide="' + i + '" aria-label="Show the ' + Zero.esc(m.name) + '"' + (i === 0 ? ' aria-current="true"' : "") + "></button>";
  }).join("");

  var current = 0, timer = null;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function show(n) {
    var all = slides.children;
    if (!all.length) return;
    current = (n + all.length) % all.length;
    Array.prototype.forEach.call(all, function (el, i) { el.classList.toggle("on", i === current); });
    Array.prototype.forEach.call(dots.children, function (d, i) {
      if (i === current) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current");
    });
  }
  function start() { stop(); if (!reduce) timer = setInterval(function () { show(current + 1); }, 6000); }
  function stop() { if (timer) clearInterval(timer); timer = null; }

  dots.addEventListener("click", function (e) {
    var b = e.target.closest("[data-slide]");
    if (b) { show(+b.getAttribute("data-slide")); start(); }
  });
  document.getElementById("hero-prev").addEventListener("click", function () { show(current - 1); start(); });
  document.getElementById("hero-next").addEventListener("click", function () { show(current + 1); start(); });
  var hero = document.querySelector(".hero");
  hero.addEventListener("mouseenter", stop);
  hero.addEventListener("mouseleave", start);
  hero.addEventListener("focusin", stop);
  hero.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { show(current - 1); start(); }
    if (e.key === "ArrowRight") { show(current + 1); start(); }
  });
  show(0);
  start();

  /* ---------- line-up ---------- */
  document.getElementById("lineup").innerHTML = models.map(function (m) {
    return '<article class="mcard reveal">' +
      '<a class="art" href="' + Zero.modelUrl(m.id) + '" tabindex="-1" aria-hidden="true"><img src="' + m.image + '" alt=""></a>' +
      '<div class="body"><h3><a href="' + Zero.modelUrl(m.id) + '">' + Zero.esc(m.name) + '</a><span class="type">' + Zero.esc(m.body) + "</span></h3>" +
        '<p class="tagline">' + Zero.esc(m.tagline) + "</p>" +
        '<div class="from"><span>From</span><b>' + Zero.money(m.price) + "</b></div></div>" +
      '<a class="go" href="' + Zero.modelUrl(m.id) + '">View model <span>&rarr;</span></a>' +
      "</article>";
  }).join("");

  /* ---------- flagship ---------- */
  document.getElementById("flagship").innerHTML = ["mg7", "cyberster"].map(Zero.model).filter(Boolean).map(function (m) {
    return '<a class="flag reveal" href="' + Zero.modelUrl(m.id) + '">' +
      '<img src="' + m.image + '" alt="' + Zero.esc(m.name) + '">' +
      '<div class="txt"><span class="hero-eyebrow">' + Zero.esc(m.fuel) + " &middot; " + Zero.esc(m.engine) + "</span>" +
      "<h3>" + Zero.esc(m.name) + "</h3><p>" + Zero.esc(m.tagline) + "</p>" +
      '<p class="from">From ' + Zero.money(m.price) + " &rarr;</p></div></a>";
  }).join("");

  /* ---------- offers ---------- */
  document.getElementById("offers").innerHTML = window.ZERO_OFFERS.map(function (o) {
    return '<article class="offer reveal"><h3>' + Zero.esc(o.title) + "</h3><p>" + Zero.esc(o.text) + "</p>" +
      '<a class="link-arrow" href="' + o.href + '">' + Zero.esc(o.cta) + " &rarr;</a></article>";
  }).join("");

  /* ---------- showrooms ---------- */
  document.getElementById("branches").innerHTML = window.ZERO_BRANCHES.map(function (b) {
    return '<article class="branch reveal"><span class="badge">' + Zero.esc(b.city) + "</span>" +
      "<h3>" + Zero.esc(b.name) + "</h3>" +
      '<p class="addr">' + Zero.esc(b.address) + "</p>" +
      '<p class="addr">' + Zero.esc(b.hours) + "</p>" +
      '<div class="row">' + (b.service ? '<span class="pill on">Service centre</span>' : '<span class="pill">Sales only</span>') +
      '<a class="pill" href="' + b.map + '" target="_blank" rel="noopener">Map</a></div>' +
      '<div class="row"><a class="btn btn-line btn-sm" href="view-our-cars.html?book=1&amp;branch=' + encodeURIComponent(b.name) + '">Book a test drive</a></div>' +
      "</article>";
  }).join("");

  /* ---------- faq ---------- */
  document.getElementById("faq").innerHTML = window.ZERO_FAQ.slice(0, 4).map(function (f) {
    return "<details><summary>" + Zero.esc(f.q) + "</summary><p>" + Zero.esc(f.a) + "</p></details>";
  }).join("");
})();
