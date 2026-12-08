/* Model page: one model, its figures, a payment estimate and the rest of the range. */
(function () {
  "use strict";
  var models = window.ZERO_MODELS;
  var id = new URLSearchParams(location.search).get("m");
  var m = Zero.model(id);

  if (!m) {
    document.getElementById("mhead").innerHTML = "<h1>Model not found</h1><p>That link does not match a model in the range.</p>" +
      '<p style="margin-top:18px"><a class="btn" href="view-our-cars.html">See all models</a></p>';
    document.getElementById("crumb").textContent = "Not found";
    ["mhero", "mspecs", "mcalc", "mothers"].forEach(function (k) { var el = document.getElementById(k); if (el) el.innerHTML = ""; });
    return;
  }

  document.title = m.name + " | Zero Motors MG Egypt";
  var desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", m.name + " at Zero Motors Egypt: " + m.tagline + " From " + Zero.money(m.price) + ".");

  document.getElementById("crumb").textContent = m.name;
  document.getElementById("mhead").innerHTML =
    '<span class="eyebrow mono" style="color:var(--red)">' + Zero.esc(m.body) + " &middot; " + Zero.esc(m.fuel) + "</span>" +
    "<h1 style=\"margin-top:12px\">" + Zero.esc(m.name) + "</h1>" +
    '<p>' + Zero.esc(m.tagline) + "</p>";

  document.getElementById("mhero").innerHTML =
    '<div class="art"><img class="art-img wide" src="' + m.image + '" alt="' + Zero.esc(m.name) + '"></div>' +
    "<div>" +
      '<p style="font-size:1.05rem">' + Zero.esc(m.blurb) + "</p>" +
      '<div class="badges" style="margin-top:22px">' +
        '<span class="badge solid">' + Zero.esc(m.engine) + "</span>" +
        '<span class="badge">' + m.power + " hp</span>" +
        (m.torque ? '<span class="badge">' + m.torque + " Nm</span>" : "") +
        '<span class="badge">' + m.seats + " seats</span>" +
      "</div>" +
      '<p style="margin-top:26px;font-size:0.8rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--muted);font-weight:600">Starting from</p>' +
      '<p style="font-size:1.9rem;font-weight:700;letter-spacing:-0.02em">' + Zero.money(m.price) + "</p>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px">' +
        '<a class="btn" href="view-our-cars.html?book=1&amp;m=' + m.id + '">Book a test drive</a>' +
        '<a class="btn btn-line" href="view-our-cars.html?reserve=' + m.id + '">Reserve this model</a>' +
      "</div>" +
    "</div>";

  var rows = [
    ["Body", m.body], ["Fuel", m.fuel], ["Engine", m.engine],
    ["Maximum power", m.power + " hp"],
    m.torque ? ["Maximum torque", m.torque + " Nm"] : null,
    ["Seats", m.seats],
    ["Starting price", Zero.money(m.price)],
    ["Paint options", "Standard, metallic (+EGP 12,000), tri-coat (+EGP 18,000)"]
  ].filter(Boolean);
  document.getElementById("mspecs").innerHTML = rows.map(function (r) {
    return "<tr><th>" + r[0] + "</th><td>" + Zero.esc(String(r[1])) + "</td></tr>";
  }).join("");

  document.getElementById("cta-drive").href = "view-our-cars.html?book=1&m=" + m.id;
  document.getElementById("cta-drive2").href = "view-our-cars.html?book=1&m=" + m.id;
  document.getElementById("cta-reserve").href = "view-our-cars.html?reserve=" + m.id;

  /* ---------- payment estimate ---------- */
  var paint = document.getElementById("paint");
  paint.innerHTML = window.ZERO_PAINT.map(function (p) {
    return '<option value="' + p.id + '">' + Zero.esc(p.label) + (p.cost ? " (+" + Zero.money(p.cost) + ")" : "") + "</option>";
  }).join("");

  function calc() {
    var p = Zero.paint(paint.value);
    var down = +document.getElementById("down").value;
    var years = +document.getElementById("yrs").value;
    var rate = Math.max(0, +document.getElementById("rate").value || 0);
    document.getElementById("downv").textContent = down;
    var fees = window.ZERO_FEES;
    var financed = (m.price + p.cost) * (1 - down / 100);
    var monthly = Zero.pmt(financed, years, rate);
    document.getElementById("sum").innerHTML =
      "<tr><td>Retail price</td><td>" + Zero.money(m.price) + "</td></tr>" +
      "<tr><td>Paint</td><td>" + Zero.money(p.cost) + "</td></tr>" +
      "<tr><td>Registration and plates</td><td>" + Zero.money(fees.registration) + "</td></tr>" +
      "<tr><td>Documentation</td><td>" + Zero.money(fees.documentation) + "</td></tr>" +
      '<tr class="total"><td>To drive away</td><td>' + Zero.money(m.price + p.cost + fees.registration + fees.documentation) + "</td></tr>" +
      "<tr><td>Down payment</td><td>" + Zero.money((m.price + p.cost) * down / 100) + "</td></tr>" +
      "<tr><td>Monthly, " + years + " years</td><td>" + Zero.money(monthly) + "</td></tr>";
  }
  ["input", "change"].forEach(function (ev) {
    document.getElementById("mcalc").addEventListener(ev, calc);
  });
  calc();

  /* ---------- rest of the range ---------- */
  document.getElementById("mothers").innerHTML = models.filter(function (x) { return x.id !== m.id; }).slice(0, 4).map(function (x) {
    return '<article class="mcard">' +
      '<a class="art" href="' + Zero.modelUrl(x.id) + '"><img src="' + x.image + '" alt=""></a>' +
      '<div class="body"><h3><a href="' + Zero.modelUrl(x.id) + '">' + Zero.esc(x.name) + '</a><span class="type">' + Zero.esc(x.body) + "</span></h3>" +
      '<p class="tagline">' + Zero.esc(x.tagline) + "</p>" +
      '<div class="from"><span>From</span><b>' + Zero.money(x.price) + "</b></div></div>" +
      '<a class="go" href="' + Zero.modelUrl(x.id) + '">View model <span>&rarr;</span></a></article>';
  }).join("");
})();
