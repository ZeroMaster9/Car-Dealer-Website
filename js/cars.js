/* Models page: filter, sort, compare, price calculator, reservation and test drive booking. */
(function () {
  "use strict";
  var models = window.ZERO_MODELS;
  var grid = document.getElementById("cars"), dlg = document.getElementById("dlg");
  var f = { q: document.getElementById("q"), body: document.getElementById("body"), fuel: document.getElementById("fuel"), max: document.getElementById("max"), sort: document.getElementById("sort") };
  var params = new URLSearchParams(location.search);
  var picked = [];
  if (params.get("q")) f.q.value = params.get("q");
  if (params.get("body")) f.body.value = params.get("body");
  if (params.get("fuel")) f.fuel.value = params.get("fuel");

  function money(n) { return Zero.money(n); }
  function tomorrow() { return new Date(Date.now() + 864e5).toISOString().slice(0, 10); }

  /* ---------- list ---------- */
  function list() {
    var q = f.q.value.trim().toLowerCase(), max = +f.max.value || Infinity;
    var out = models.filter(function (m) {
      var hay = (m.name + " " + m.body + " " + m.fuel + " " + m.engine).toLowerCase();
      return (!q || hay.indexOf(q) > -1) && (!f.body.value || m.body === f.body.value) && (!f.fuel.value || m.fuel === f.fuel.value) && m.price <= max;
    });
    var s = f.sort.value;
    out.sort(function (a, b) {
      if (s === "price-desc") return b.price - a.price;
      if (s === "power") return b.power - a.power;
      if (s === "name") return a.name.localeCompare(b.name);
      return a.price - b.price;
    });
    return out;
  }

  function specs(m) {
    var rows = [
      ["Engine", m.engine],
      ["Power", m.power + " hp"],
      m.torque ? ["Torque", m.torque + " Nm"] : null,
      ["Seats", m.seats]
    ].filter(Boolean);
    return '<ul class="specs">' + rows.map(function (r) { return "<li>" + r[0] + " <b>" + Zero.esc(String(r[1])) + "</b></li>"; }).join("") + "</ul>";
  }

  function render() {
    var out = list();
    document.getElementById("count").textContent = out.length + (out.length === 1 ? " model" : " models");
    if (!out.length) {
      grid.innerHTML = '<div class="empty" style="grid-column:1/-1">No model matches these filters. <a href="view-our-cars.html">Show every model</a>.</div>';
      return;
    }
    grid.innerHTML = out.map(function (m) {
      return '<article class="carcard">' +
        '<a class="art" href="' + Zero.modelUrl(m.id) + '"><img src="' + m.image + '" alt="' + Zero.esc(m.name) + '"></a>' +
        '<div class="body">' +
          '<div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px">' +
            '<h3 style="font-size:1.15rem"><a href="' + Zero.modelUrl(m.id) + '">' + Zero.esc(m.name) + "</a></h3>" +
            '<span class="badge">' + Zero.esc(m.body) + "</span>" +
          "</div>" +
          '<p class="muted" style="font-size:0.86rem">' + Zero.esc(m.tagline) + "</p>" +
          specs(m) +
          '<div class="price"><span class="hint" style="font-weight:500;margin:0 4px 0 0">from</span>' + money(m.price) + '</div>' +
          '<label class="cmpbox"><input type="checkbox" data-cmp="' + m.id + '"' + (picked.indexOf(m.id) > -1 ? " checked" : "") + "> Add to compare</label>" +
          '<div class="acts"><button class="btn btn-line" type="button" data-price="' + m.id + '">Price it</button>' +
          '<button class="btn" type="button" data-reserve="' + m.id + '">Reserve</button></div>' +
        "</div></article>";
    }).join("");
  }

  ["input", "change"].forEach(function (ev) { document.getElementById("filters").addEventListener(ev, render); });

  /* ---------- compare ---------- */
  var bar = document.getElementById("cmpbar");
  function barState() {
    bar.classList.toggle("show", picked.length > 0);
    document.getElementById("cmptext").textContent = picked.length + " selected (choose 2 or 3)";
    document.getElementById("cmpgo").disabled = picked.length < 2;
  }
  grid.addEventListener("change", function (e) {
    var id = e.target.getAttribute("data-cmp");
    if (!id) return;
    if (e.target.checked) {
      if (picked.length >= 3) { e.target.checked = false; Zero.toast("You can compare three cars at a time."); return; }
      picked.push(id);
    } else {
      picked = picked.filter(function (p) { return p !== id; });
    }
    barState();
  });
  document.getElementById("cmpclear").addEventListener("click", function () { picked = []; barState(); render(); });
  document.getElementById("cmpgo").addEventListener("click", function () {
    var cs = picked.map(Zero.model);
    var rows = [["Body", "body"], ["Fuel", "fuel"], ["Engine", "engine"], ["Power (hp)", "power", 1], ["Torque (Nm)", "torque", 1], ["Seats", "seats", 1], ["Starting price", "price", -1, 1]];
    var html = '<table class="cmp-table"><thead><tr><th></th>' + cs.map(function (m) { return "<th>" + Zero.esc(m.name) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r) {
        var vals = cs.map(function (m) { return m[r[1]]; });
        var best = null;
        if (r[2]) {
          var nums = vals.filter(function (v) { return typeof v === "number"; });
          if (nums.length === cs.length) {
            best = r[2] > 0 ? Math.max.apply(null, nums) : Math.min.apply(null, nums);
            if (nums.every(function (v) { return v === nums[0]; })) best = null;
          }
        }
        return "<tr><th>" + r[0] + "</th>" + vals.map(function (v) {
          var txt = v == null ? "—" : (r[3] ? money(v) : Zero.esc(String(v)));
          return '<td class="' + (best !== null && v === best ? "best" : "") + '">' + txt + "</td>";
        }).join("") + "</tr>";
      }).join("") + "</tbody></table><p class=\"hint\">Green marks the best figure in a row.</p>";
    open("Compare", html);
  });

  /* ---------- dialog ---------- */
  function open(title, html) {
    dlg.innerHTML = '<div class="dlg"><header><h2>' + title + '</h2><button class="x" type="button" aria-label="Close" data-close>&times;</button></header>' + html + "</div>";
    if (!dlg.open) dlg.showModal();
  }
  dlg.addEventListener("click", function (e) {
    if (e.target === dlg || e.target.hasAttribute("data-close")) dlg.close();
  });

  /* ---------- price calculator ---------- */
  function priceDialog(id) {
    var m = Zero.model(id), b = Zero.breakdown(m, "solid");
    open("Price the " + Zero.esc(m.name),
      '<div class="row2">' +
        '<div class="field"><label for="paint">Paint</label><select id="paint">' +
          window.ZERO_PAINT.map(function (p) { return '<option value="' + p.id + '">' + Zero.esc(p.label) + (p.cost ? " (+" + money(p.cost) + ")" : "") + "</option>"; }).join("") +
        "</select></div>" +
        '<div class="field"><label for="down">Down payment: <span id="downv">20</span>%</label><input id="down" type="range" min="0" max="80" step="5" value="20"></div>' +
        '<div class="field"><label for="yrs">Years to pay</label><select id="yrs"><option>2</option><option>3</option><option selected>5</option><option>7</option></select></div>' +
        '<div class="field"><label for="rate">Yearly interest rate (%)</label><input id="rate" type="number" min="0" max="60" step="0.5" value="22"></div>' +
      "</div>" +
      '<table class="sum" id="sum"></table>' +
      '<p class="hint">The monthly figure is an estimate for comparison, not a bank offer. Finance runs through our partner banks and is confirmed at the showroom.</p>' +
      '<div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap">' +
        '<button class="btn" type="button" data-reserve="' + m.id + '">Reserve this car</button>' +
        '<a class="btn btn-line" href="' + Zero.modelUrl(m.id) + '">Full model page</a>' +
      "</div>");

    function calc() {
      var paint = Zero.paint(dlg.querySelector("#paint").value);
      var down = +dlg.querySelector("#down").value;
      var years = +dlg.querySelector("#yrs").value;
      var rate = Math.max(0, +dlg.querySelector("#rate").value || 0);
      dlg.querySelector("#downv").textContent = down;
      var fees = window.ZERO_FEES;
      var financed = (m.price + paint.cost) * (1 - down / 100);
      var monthly = Zero.pmt(financed, years, rate);
      dlg.querySelector("#sum").innerHTML =
        "<tr><td>Retail price</td><td>" + money(m.price) + "</td></tr>" +
        "<tr><td>Paint: " + Zero.esc(paint.label) + "</td><td>" + money(paint.cost) + "</td></tr>" +
        "<tr><td>Registration and plates (estimate)</td><td>" + money(fees.registration) + "</td></tr>" +
        "<tr><td>Documentation</td><td>" + money(fees.documentation) + "</td></tr>" +
        '<tr class="total"><td>Total to drive away</td><td>' + money(m.price + paint.cost + fees.registration + fees.documentation) + "</td></tr>" +
        "<tr><td>Down payment (" + down + "%)</td><td>" + money((m.price + paint.cost) * down / 100) + "</td></tr>" +
        "<tr><td>Estimated monthly payment, " + years + " years</td><td>" + money(monthly) + "</td></tr>";
    }
    dlg.querySelectorAll("select,input").forEach(function (el) { el.addEventListener("input", calc); });
    calc();
  }

  /* ---------- reservation (account) ---------- */
  function reserveDialog(id, branchName) {
    var m = Zero.model(id), u = Zero.user(), min = tomorrow();
    if (!u) {
      open("Sign in to reserve",
        "<p>Reservations are saved to your account, so you can change or cancel them later.</p>" +
        '<p class="hint">Demo only: no account is created and nothing is sent.</p>' +
        '<p style="margin-top:18px"><a class="btn" href="sign-up.html?next=' + encodeURIComponent("view-our-cars.html?reserve=" + id) + '">Sign in or create an account</a></p>');
      return;
    }
    var pre = branchName || params.get("branch") || "";
    open("Reserve the " + Zero.esc(m.name),
      '<form id="rform" novalidate>' +
        '<div class="row2">' +
          '<div class="field"><label for="rb">Showroom</label><select id="rb">' +
            window.ZERO_BRANCHES.map(function (b) { return '<option value="' + Zero.esc(b.name) + '"' + (b.name === pre ? " selected" : "") + ">" + Zero.esc(b.name) + " &middot; " + Zero.esc(b.city) + "</option>"; }).join("") +
          "</select></div>" +
          '<div class="field"><label for="rd">Visit date</label><input id="rd" type="date" min="' + min + '" value="' + min + '" required><div class="err"></div></div>' +
        "</div>" +
        '<div class="row2">' +
          '<div class="field"><label for="rt">Reason</label><select id="rt"><option>Test drive</option><option>Buy this car</option><option>Ask about finance</option></select></div>' +
          '<div class="field"><label for="rp">Paint</label><select id="rp">' +
            window.ZERO_PAINT.map(function (p) { return '<option value="' + p.id + '">' + Zero.esc(p.label) + "</option>"; }).join("") +
          "</select></div>" +
        "</div>" +
        '<p class="hint">Reserving as ' + Zero.esc(u.email) + ". Nothing is charged online. Demo only: the reservation stays in this browser and nothing is sent.</p>" +
        '<button class="btn btn-block" type="submit">Confirm reservation</button>' +
      "</form>");
    dlg.querySelector("#rform").addEventListener("submit", function (e) {
      e.preventDefault();
      var d = dlg.querySelector("#rd");
      if (!d.value || d.value < min) { d.nextElementSibling.textContent = "Pick a date from tomorrow on."; return; }
      var r = Zero.reserve({ modelId: m.id, branch: dlg.querySelector("#rb").value, date: d.value, reason: dlg.querySelector("#rt").value, paint: dlg.querySelector("#rp").value });
      open("Reservation confirmed",
        '<div class="msg-ok">Your reference is <b>' + r.id + "</b>. " + Zero.esc(m.name) + " at " + Zero.esc(r.branch) + " on " + Zero.esc(r.date) + " for: " + Zero.esc(r.reason) + ".</div>" +
        '<p style="margin-top:18px"><a class="btn" href="account.html">View my reservations</a></p>');
    });
  }

  /* ---------- test drive booking (no account needed) ---------- */
  function bookDialog(modelId, branchName) {
    var pre = branchName || params.get("branch") || "";
    var chosen = Zero.model(modelId || params.get("m")) || models[0];
    open("Book a test drive",
      '<form id="bform" novalidate>' +
        '<div class="field"><label for="bm">Model</label><select id="bm">' +
          models.map(function (m) { return '<option value="' + m.id + '"' + (m.id === chosen.id ? " selected" : "") + ">" + Zero.esc(m.name) + "</option>"; }).join("") +
        "</select></div>" +
        '<div class="row2">' +
          '<div class="field"><label for="bb">Showroom</label><select id="bb">' +
            window.ZERO_BRANCHES.map(function (b) { return '<option value="' + Zero.esc(b.name) + '"' + (b.name === pre ? " selected" : "") + ">" + Zero.esc(b.name) + " &middot; " + Zero.esc(b.city) + "</option>"; }).join("") +
          "</select></div>" +
          '<div class="field"><label for="bd">Day</label><input id="bd" type="date" min="' + tomorrow() + '" value="' + tomorrow() + '" required><div class="err"></div></div>' +
        "</div>" +
        '<div class="row2">' +
          '<div class="field"><label for="bt">Time</label><select id="bt"><option>10:00</option><option>12:00</option><option selected>14:00</option><option>16:00</option><option>18:00</option><option>20:00</option></select></div>' +
          '<div class="field"><label for="bn">Your name</label><input id="bn" autocomplete="name" required><div class="err"></div></div>' +
        "</div>" +
        '<div class="row2">' +
          '<div class="field"><label for="bp">Mobile</label><input id="bp" type="tel" autocomplete="tel" placeholder="01xxxxxxxxx" required><div class="err"></div></div>' +
          '<div class="field"><label for="be">Email</label><input id="be" type="email" autocomplete="email" placeholder="you@example.com" required><div class="err"></div></div>' +
        "</div>" +
        '<button class="btn btn-block" type="submit">Request the drive</button>' +
        '<p class="hint">Thirty minutes with the car. Demo only: the request stays in this browser and nothing is sent, so please do not enter real contact details.</p>' +
      "</form>");
    dlg.querySelector("#bform").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = dlg.querySelector("#bn"), phone = dlg.querySelector("#bp"), email = dlg.querySelector("#be"), day = dlg.querySelector("#bd");
      var ok = true;
      function setErr(el, msg) { el.nextElementSibling.textContent = msg || ""; if (msg) ok = false; }
      setErr(name, name.value.trim().length < 2 ? "Enter your name." : "");
      setErr(phone, /^\+?[\d\s-]{8,15}$/.test(phone.value.trim()) ? "" : "Enter a mobile number.");
      setErr(email, /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim()) ? "" : "Enter a valid email.");
      setErr(day, !day.value || day.value < tomorrow() ? "Pick a day from tomorrow on." : "");
      if (!ok) return;
      var rec = Zero.saveMessage({
        kind: "test-drive", name: name.value.trim(), phone: phone.value.trim(), email: email.value.trim(),
        model: dlg.querySelector("#bm").value, branch: dlg.querySelector("#bb").value,
        date: day.value, time: dlg.querySelector("#bt").value
      });
      var m = Zero.model(rec.model);
      open("Test drive requested",
        '<div class="msg-ok">Request <b>' + rec.id + "</b> received: " + Zero.esc(m ? m.name : rec.model) + " at " + Zero.esc(rec.branch) + " on " + Zero.esc(rec.date) + " at " + Zero.esc(rec.time) +
        ".</div><p class=\"hint\" style=\"margin-top:14px\">This is a demo site with no server, so the request stays in this browser. On a live dealership site it would reach the showroom's calendar.</p>");
    });
  }

  /* ---------- wiring ---------- */
  document.addEventListener("click", function (e) {
    var p = e.target.closest("[data-price]"), r = e.target.closest("[data-reserve]");
    if (p) priceDialog(p.getAttribute("data-price"));
    if (r) reserveDialog(r.getAttribute("data-reserve"));
  });

  render();
  barState();
  if (params.get("reserve") && Zero.model(params.get("reserve"))) reserveDialog(params.get("reserve"));
  else if (params.get("book")) bookDialog();
})();
