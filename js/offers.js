/* Offers page: instalment estimate, offer cards, finance questions. */
(function () {
  "use strict";
  var models = window.ZERO_MODELS;
  var sel = document.getElementById("model"), paint = document.getElementById("paint");
  var params = new URLSearchParams(location.search);

  sel.innerHTML = models.map(function (m) {
    return '<option value="' + m.id + '">' + Zero.esc(m.name) + " &middot; from " + Zero.money(m.price) + "</option>";
  }).join("");
  if (Zero.model(params.get("m"))) sel.value = params.get("m");

  paint.innerHTML = window.ZERO_PAINT.map(function (p) {
    return '<option value="' + p.id + '">' + Zero.esc(p.label) + (p.cost ? " (+" + Zero.money(p.cost) + ")" : "") + "</option>";
  }).join("");

  function calc() {
    var m = Zero.model(sel.value), p = Zero.paint(paint.value);
    var down = +document.getElementById("down").value;
    var years = +document.getElementById("yrs").value;
    var rate = Math.max(0, +document.getElementById("rate").value || 0);
    document.getElementById("downv").textContent = down;
    var fees = window.ZERO_FEES;
    var financed = (m.price + p.cost) * (1 - down / 100);
    var monthly = Zero.pmt(financed, years, rate);
    document.getElementById("sum").innerHTML =
      "<tr><td>Model</td><td>" + Zero.esc(m.name) + "</td></tr>" +
      "<tr><td>Retail price</td><td>" + Zero.money(m.price) + "</td></tr>" +
      "<tr><td>Paint</td><td>" + Zero.money(p.cost) + "</td></tr>" +
      "<tr><td>Registration and plates</td><td>" + Zero.money(fees.registration) + "</td></tr>" +
      "<tr><td>Documentation</td><td>" + Zero.money(fees.documentation) + "</td></tr>" +
      '<tr class="total"><td>To drive away</td><td>' + Zero.money(m.price + p.cost + fees.registration + fees.documentation) + "</td></tr>" +
      "<tr><td>Down payment (" + down + "%)</td><td>" + Zero.money((m.price + p.cost) * down / 100) + "</td></tr>" +
      "<tr><td>Financed amount</td><td>" + Zero.money(financed) + "</td></tr>" +
      '<tr class="total"><td>Monthly instalment, ' + years + " years</td><td>" + Zero.money(monthly) + "</td></tr>";
    document.getElementById("go-model").href = Zero.modelUrl(m.id);
  }
  document.querySelectorAll("#model,#paint,#down,#yrs,#rate").forEach(function (el) {
    el.addEventListener("input", calc);
    el.addEventListener("change", calc);
  });
  calc();

  document.getElementById("offers").innerHTML = window.ZERO_OFFERS.map(function (o) {
    return '<article class="offer reveal"><h3>' + Zero.esc(o.title) + "</h3><p>" + Zero.esc(o.text) + "</p>" +
      '<a class="link-arrow" href="' + o.href + '">' + Zero.esc(o.cta) + " &rarr;</a></article>";
  }).join("");

  var faqIds = [2, 1, 4];
  document.getElementById("faq").innerHTML = faqIds.map(function (i) {
    var f = window.ZERO_FAQ[i];
    return f ? "<details><summary>" + Zero.esc(f.q) + "</summary><p>" + Zero.esc(f.a) + "</p></details>" : "";
  }).join("");
})();
