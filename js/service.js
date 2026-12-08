/* Service page: the work we do, and a booking form that confirms on the page. */
(function () {
  "use strict";
  var models = window.ZERO_MODELS;
  var branches = window.ZERO_BRANCHES.filter(function (b) { return b.service; });

  document.getElementById("services").innerHTML = window.ZERO_SERVICES.map(function (s) {
    return '<article class="offer reveal"><h3>' + Zero.esc(s.name) + "</h3><p>" + Zero.esc(s.text) + "</p>" +
      '<a class="link-arrow" href="#sform">Book it &rarr;</a></article>';
  }).join("");

  var model = document.getElementById("smodel"), branch = document.getElementById("sbranch"),
      svc = document.getElementById("sservice"), date = document.getElementById("sdate"),
      form = document.getElementById("sform"), out = document.getElementById("sresult");

  model.innerHTML = models.map(function (m) { return '<option value="' + m.id + '">' + Zero.esc(m.name) + "</option>"; }).join("") +
    '<option value="other">Another MG model</option>';
  branch.innerHTML = branches.map(function (b) { return '<option value="' + Zero.esc(b.name) + '">' + Zero.esc(b.name) + " &middot; " + Zero.esc(b.city) + "</option>"; }).join("");
  svc.innerHTML = window.ZERO_SERVICES.map(function (s) { return '<option value="' + s.id + '">' + Zero.esc(s.name) + "</option>"; }).join("");

  var min = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
  date.min = min; date.value = min;

  var u = Zero.user();
  if (u) {
    document.getElementById("sname").value = u.name || "";
    document.getElementById("semail").value = u.email || "";
    document.getElementById("sphone").value = u.phone || "";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("sname"), phone = document.getElementById("sphone"), email = document.getElementById("semail");
    var ok = true;
    function setErr(el, msg) { el.nextElementSibling.textContent = msg || ""; if (msg) ok = false; }
    setErr(name, name.value.trim().length < 2 ? "Enter your name." : "");
    setErr(phone, /^\+?[\d\s-]{8,15}$/.test(phone.value.trim()) ? "" : "Enter a mobile number.");
    setErr(email, /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim()) ? "" : "Enter a valid email.");
    setErr(date, !date.value || date.value < min ? "Pick a day from tomorrow on." : "");
    if (!ok) return;

    var rec = Zero.saveMessage({
      kind: "service", name: name.value.trim(), phone: phone.value.trim(), email: email.value.trim(),
      model: model.value, service: svc.value, branch: branch.value, date: date.value,
      notes: document.getElementById("snotes").value.trim()
    });
    var svcName = (window.ZERO_SERVICES.filter(function (s) { return s.id === rec.service; })[0] || {}).name || "Service";
    out.innerHTML = '<div class="msg-ok">Booking request <b>' + rec.id + "</b>: " + Zero.esc(svcName) + " at " + Zero.esc(rec.branch) + " on " + Zero.esc(rec.date) +
      '. The workshop calls you on ' + Zero.esc(rec.phone) + " to confirm." +
      '<br><span style="display:block;margin-top:8px;font-size:0.84rem">This is a demo site with no server, so the request stays in this browser.</span></div>';
    form.reset();
    date.value = min;
    Zero.toast("Service request " + rec.id + " saved.", "ok");
  });
})();
