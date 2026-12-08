/* Zero Motors — shared code: page chrome, helpers, accounts, reservations, service bookings.
   Everything is stored in this browser with localStorage. There is no server. */
(function () {
  "use strict";
  var KEY_USERS = "zm.users", KEY_SESSION = "zm.session", KEY_RES = "zm.reservations",
      KEY_MSG = "zm.messages", KEY_SVC = "zm.service";
  var Z = (window.Zero = {});

  /* ---------- helpers ---------- */
  function read(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; } catch (e) { return fallback; }
  }
  function write(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

  Z.money = function (n) { return "EGP " + Math.round(n).toLocaleString("en-US"); };
  Z.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  Z.model = function (id) {
    return (window.ZERO_MODELS || []).filter(function (m) { return m.id === id; })[0];
  };
  Z.modelUrl = function (id) { return "model.html?m=" + encodeURIComponent(id); };
  Z.toast = function (msg, kind) {
    var box = document.getElementById("toasts");
    if (!box) { box = document.createElement("div"); box.id = "toasts"; box.setAttribute("aria-live", "polite"); document.body.appendChild(box); }
    var t = document.createElement("div");
    t.className = "toast " + (kind || "");
    t.textContent = msg;
    box.appendChild(t);
    setTimeout(function () { t.classList.add("hide"); setTimeout(function () { t.remove(); }, 320); }, 3400);
  };
  Z.pmt = function (principal, years, rate) {
    var n = years * 12, r = rate / 100 / 12;
    return r === 0 ? principal / n : principal * r / (1 - Math.pow(1 + r, -n));
  };
  Z.paint = function (id) {
    return (window.ZERO_PAINT || []).filter(function (p) { return p.id === id; })[0] || window.ZERO_PAINT[0];
  };
  Z.breakdown = function (model, paintId) {
    var p = Z.paint(paintId), fees = window.ZERO_FEES;
    var total = model.price + p.cost + fees.registration + fees.documentation;
    return { paint: p, registration: fees.registration, documentation: fees.documentation, total: total };
  };

  /* ---------- accounts ---------- */
  function hash(text) {
    var data = new TextEncoder().encode(text);
    return crypto.subtle.digest("SHA-256", data).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
    });
  }
  function salt() {
    var a = new Uint8Array(8); crypto.getRandomValues(a);
    return Array.prototype.map.call(a, function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
  }
  Z.user = function () {
    var email = read(KEY_SESSION, null);
    if (!email) return null;
    return read(KEY_USERS, {})[email] || null;
  };
  Z.signUp = function (data) {
    var users = read(KEY_USERS, {});
    var email = data.email.trim().toLowerCase();
    if (users[email]) return Promise.reject(new Error("An account with this email already exists. Sign in instead."));
    var s = salt();
    return hash(s + data.password).then(function (h) {
      users[email] = { email: email, name: data.name.trim(), phone: data.phone || "", salt: s, hash: h, created: new Date().toISOString() };
      write(KEY_USERS, users); write(KEY_SESSION, email);
      return users[email];
    });
  };
  Z.signIn = function (emailRaw, password) {
    var email = emailRaw.trim().toLowerCase();
    var u = read(KEY_USERS, {})[email];
    if (!u) return Promise.reject(new Error("Wrong email or password."));
    return hash(u.salt + password).then(function (h) {
      if (h !== u.hash) throw new Error("Wrong email or password.");
      write(KEY_SESSION, email);
      return u;
    });
  };
  Z.signOut = function () { localStorage.removeItem(KEY_SESSION); };
  Z.deleteAccount = function () {
    var u = Z.user(); if (!u) return;
    var users = read(KEY_USERS, {}); delete users[u.email]; write(KEY_USERS, users);
    write(KEY_RES, read(KEY_RES, []).filter(function (r) { return r.email !== u.email; }));
    write(KEY_SVC, read(KEY_SVC, []).filter(function (r) { return r.email !== u.email; }));
    Z.signOut();
  };

  /* ---------- reservations ---------- */
  function ref(prefix) { return prefix + "-" + Date.now().toString(36).toUpperCase().slice(-6); }
  Z.reservations = function () {
    var u = Z.user(); if (!u) return [];
    return read(KEY_RES, []).filter(function (r) { return r.email === u.email; });
  };
  Z.reserve = function (r) {
    var u = Z.user(); if (!u) throw new Error("Sign in first.");
    var all = read(KEY_RES, []);
    r.id = ref("ZM"); r.email = u.email; r.created = new Date().toISOString();
    all.push(r); write(KEY_RES, all);
    return r;
  };
  Z.cancelReservation = function (id) {
    var u = Z.user(); if (!u) return;
    write(KEY_RES, read(KEY_RES, []).filter(function (r) { return !(r.id === id && r.email === u.email); }));
  };

  /* ---------- service bookings ---------- */
  Z.serviceBookings = function () {
    var u = Z.user(); if (!u) return [];
    return read(KEY_SVC, []).filter(function (r) { return r.email === u.email; });
  };
  Z.bookService = function (r) {
    var u = Z.user(); if (!u) throw new Error("Sign in first.");
    var all = read(KEY_SVC, []);
    r.id = ref("SV"); r.email = u.email; r.created = new Date().toISOString();
    all.push(r); write(KEY_SVC, all);
    return r;
  };
  Z.cancelService = function (id) {
    var u = Z.user(); if (!u) return;
    write(KEY_SVC, read(KEY_SVC, []).filter(function (r) { return !(r.id === id && r.email === u.email); }));
  };

  /* ---------- contact messages ---------- */
  Z.saveMessage = function (m) {
    var all = read(KEY_MSG, []);
    m.id = ref("MSG"); m.created = new Date().toISOString();
    all.push(m); write(KEY_MSG, all);
    return m;
  };
  Z.messages = function () { return read(KEY_MSG, []); };

  /* ---------- page chrome ---------- */
  var NAV = [
    ["offers", "offers.html", "Offers &amp; finance"],
    ["service", "service.html", "Service &amp; parts"],
    ["locations", "locations.html", "Showrooms"],
    ["about", "about-us.html", "About"],
    ["contact", "contact-us.html", "Contact"]
  ];

  function modelsPanel() {
    var items = (window.ZERO_MODELS || []).map(function (m) {
      return '<a href="' + Z.modelUrl(m.id) + '"><img src="' + m.image + '" alt=""><span><b>' + Z.esc(m.name) + '</b><span>' + Z.esc(m.body) + ' &middot; from ' + Z.money(m.price) + '</span></span></a>';
    }).join("");
    return '<div class="models-panel" id="models-panel">' + items + '<a class="all" href="view-our-cars.html">See all models &rarr;</a></div>';
  }

  function header() {
    var page = document.body.getAttribute("data-page");
    var u = Z.user();
    var links = NAV.map(function (n) {
      return '<li><a class="navlink" href="' + n[1] + '"' + (n[0] === page ? ' aria-current="page"' : "") + ">" + n[2] + "</a></li>";
    }).join("");
    var modelsOn = (page === "models" || page === "model") ? ' aria-current="page"' : "";
    var account = u
      ? '<a class="btn btn-line btn-sm" href="account.html">' + Z.esc((u.name || "").split(" ")[0] || "Account") + "</a>"
      : '<a class="btn btn-line btn-sm" href="sign-up.html?mode=signin">Sign in</a>';
    return '' +
      '<div class="util"><div class="wrap">' +
        '<span>Hotline <a href="tel:16424">16424</a></span><span class="sep hide-sm"></span>' +
        '<span class="hide-sm">Sat&ndash;Thu 10:00&ndash;21:00</span><span class="spacer"></span>' +
        '<a href="locations.html">3 showrooms in Cairo &amp; Giza</a><span class="sep hide-sm"></span>' +
        '<a href="service.html" class="hide-sm">Book a service</a>' +
      "</div></div>" +
      '<div class="head-bar wrap">' +
        '<a class="brand" href="index.html"><img src="Images/download.png" alt="" width="34" height="24"><span>ZERO<em>Motors</em><small>Independent demo</small></span></a>' +
        '<button class="menu-btn" aria-label="Menu" aria-expanded="false" aria-controls="nav"><span></span></button>' +
        '<nav class="nav" id="nav"><ul>' +
          '<li class="models"><button class="navlink" id="models-btn" aria-expanded="false" aria-controls="models-panel"' + modelsOn + '>Models <i class="caret"></i></button>' + modelsPanel() + "</li>" +
          links +
          '<li class="nav-cta"><a class="btn btn-sm btn-block" href="view-our-cars.html?book=1">Book a test drive</a></li>' +
        "</ul></nav>" +
        '<div class="head-actions">' +
          '<form class="head-search" role="search" action="view-our-cars.html" method="get"><label class="sr-only" for="hq">Search models</label><input id="hq" type="search" name="q" placeholder="Search models"></form>' +
          account +
          '<a class="btn btn-sm" href="view-our-cars.html?book=1">Book a test drive</a>' +
        "</div>" +
      "</div>";
  }

  function footer() {
    var models = (window.ZERO_MODELS || []).map(function (m) {
      return '<li><a href="' + Z.modelUrl(m.id) + '">' + Z.esc(m.name) + "</a></li>";
    }).join("");
    return '' +
      '<div class="wrap"><div class="foot-grid">' +
        '<div class="about"><a class="foot-brand" href="index.html"><img src="Images/download.png" alt="">ZERO<em style="font-style:normal;color:#ff7285">Motors</em></a>' +
          "<p>An independent demo dealership site for MG in Egypt: three showrooms, a service centre and the full MG line-up, from the MG GT to the Cyberster. A portfolio build, not affiliated with MG.</p>" +
          '<p style="margin-top:16px"><a href="tel:16424" style="color:#fff;font-weight:600">Hotline 16424</a><br><a href="mailto:contact@zeromotors.example">contact@zeromotors.example</a></p></div>' +
        "<div><h4>Models</h4><ul>" + models + "</ul></div>" +
        "<div><h4>Buy &amp; own</h4><ul>" +
          '<li><a href="view-our-cars.html">All models</a></li>' +
          '<li><a href="offers.html">Offers and finance</a></li>' +
          '<li><a href="view-our-cars.html?book=1">Book a test drive</a></li>' +
          '<li><a href="service.html">Service and parts</a></li>' +
          '<li><a href="contact-us.html">Trade-in valuation</a></li>' +
        "</ul></div>" +
        "<div><h4>Company</h4><ul>" +
          '<li><a href="about-us.html">About us</a></li>' +
          '<li><a href="locations.html">Showrooms</a></li>' +
          '<li><a href="contact-us.html">Contact</a></li>' +
          '<li><a href="sign-up.html">Sign in</a></li>' +
          '<li><a href="account.html">My account</a></li>' +
        "</ul></div>" +
      "</div>" +
      '<div class="foot-bottom"><span>&copy; 2026 Zero Motors. An independent demo dealership site built with plain HTML, CSS and JavaScript, not affiliated with MG.</span>' +
        '<span class="social"><a href="https://www.facebook.com/MGMotorEgypt/" target="_blank" rel="noopener" aria-label="Facebook">FB</a>' +
        '<a href="https://www.instagram.com/mgmotoregypt/" target="_blank" rel="noopener" aria-label="Instagram">IG</a>' +
        '<a href="https://www.youtube.com/channel/UCecsgHvtM78ZVf-9azMP2HQ" target="_blank" rel="noopener" aria-label="YouTube">YT</a></span>' +
      "</div></div>";
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.classList.add("js-reveal");
    var h = document.getElementById("site-header"), f = document.getElementById("site-footer");
    if (h) h.innerHTML = header();
    if (f) f.innerHTML = footer();

    var btn = document.querySelector(".menu-btn"), nav = document.getElementById("nav");
    if (btn && nav) {
      btn.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    var mbtn = document.getElementById("models-btn"), models = mbtn && mbtn.parentElement;
    if (mbtn && models) {
      mbtn.addEventListener("click", function (e) {
        e.preventDefault();
        var open = models.classList.toggle("open");
        mbtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      document.addEventListener("click", function (e) {
        if (!models.contains(e.target)) { models.classList.remove("open"); mbtn.setAttribute("aria-expanded", "false"); }
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") { models.classList.remove("open"); mbtn.setAttribute("aria-expanded", "false"); }
      });
    }

    var q = new URLSearchParams(location.search).get("q");
    var box = document.querySelector(".head-search input");
    if (box && q) box.value = q;

    /* reveal on scroll */
    var items = document.querySelectorAll(".reveal");
    if (items.length && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -60px 0px" });
      Array.prototype.forEach.call(items, function (el) { io.observe(el); });
    } else {
      Array.prototype.forEach.call(items, function (el) { el.classList.add("in"); });
    }
  });
})();
