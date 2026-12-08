/* My account: profile, reservations and the requests saved from this browser. */
(function () {
  "use strict";
  var u = Zero.user();
  if (!u) { location.replace("sign-up.html?mode=signin&next=account.html"); return; }
  var box = document.getElementById("acct"), head = document.getElementById("acct-head");

  function initials(name) {
    return (name || "?").split(/\s+/).map(function (w) { return w.charAt(0); }).join("").slice(0, 2).toUpperCase();
  }
  function since(iso) {
    try { return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); }
    catch (e) { return ""; }
  }

  function reservations() {
    var rs = Zero.reservations();
    if (!rs.length) {
      return '<div class="empty">No reservations yet. <a href="view-our-cars.html">Pick a model</a> and reserve a visit.</div>';
    }
    return rs.slice().reverse().map(function (r) {
      var m = Zero.model(r.modelId) || { name: r.modelId, image: "Images/download.png" };
      var paint = Zero.paint(r.paint);
      return '<div class="res"><img src="' + m.image + '" alt="">' +
        '<div class="info"><b>' + Zero.esc(m.name) + " &middot; " + Zero.esc(r.reason) + "</b>" +
        "<span>" + Zero.esc(r.branch) + " &middot; " + Zero.esc(r.date) + " &middot; " + Zero.esc(paint.label) + " &middot; ref " + Zero.esc(r.id) + "</span></div>" +
        '<button class="btn btn-danger btn-sm" type="button" data-cancel="' + Zero.esc(r.id) + '">Cancel</button></div>';
    }).join("");
  }

  function requests() {
    var mine = Zero.messages().filter(function (m) {
      return (m.email && m.email.toLowerCase() === u.email) || (m.contact && m.contact.toLowerCase() === u.email);
    }).slice(-6).reverse();
    if (!mine.length) return '<div class="empty">Nothing yet. A test drive or a service booking you make here shows up in this list.</div>';
    return mine.map(function (m) {
      var what = m.kind === "test-drive" ? "Test drive"
        : m.kind === "service" ? "Service booking"
        : (m.subject || "Message");
      var model = Zero.model(m.model);
      var bits = [m.branch, m.date, m.time].filter(Boolean).map(Zero.esc).join(" &middot; ");
      return '<div class="res"><div class="info"><b>' + Zero.esc(what) + (model ? " &middot; " + Zero.esc(model.name) : "") + "</b>" +
        "<span>" + bits + " &middot; ref " + Zero.esc(m.id) + "</span></div></div>";
    }).join("");
  }

  function draw() {
    head.innerHTML = '<h1>Hello, ' + Zero.esc((u.name || "").split(" ")[0]) + "</h1>" +
      "<p>Your reservations and the requests you have made from this browser.</p>";
    box.innerHTML =
      '<div class="panel" style="margin-bottom:32px"><div class="acct-head">' +
        '<div class="avatar">' + Zero.esc(initials(u.name)) + "</div>" +
        "<div><b style=\"font-size:1.05rem\">" + Zero.esc(u.name) + "</b><br><span class=\"muted\" style=\"font-size:0.9rem\">" + Zero.esc(u.email) +
        (u.phone ? " &middot; " + Zero.esc(u.phone) : "") + (u.created ? " &middot; member since " + since(u.created) : "") + "</span></div>" +
        '<div style="margin-left:auto;display:flex;gap:8px;flex-wrap:wrap">' +
          '<a class="btn btn-line btn-sm" href="view-our-cars.html?book=1">Book a test drive</a>' +
          '<button class="btn btn-line btn-sm" type="button" id="out">Sign out</button>' +
          '<button class="btn btn-danger btn-sm" type="button" id="del">Delete account</button>' +
        "</div></div></div>" +
      '<h2 style="margin-bottom:6px">Reservations</h2><p class="hint" style="margin:0 0 16px">A reference number you can quote on the phone. Demo only: saved in this browser, nothing is sent.</p>' +
      '<div id="reslist">' + reservations() + "</div>" +
      '<h2 style="margin:40px 0 6px">Requests</h2><p class="hint" style="margin:0 0 16px">Test drives and service bookings made with this email. Demo only: saved in this browser, nothing is sent.</p>' +
      '<div id="reqlist">' + requests() + "</div>";

    document.getElementById("out").onclick = function () { Zero.signOut(); location.href = "index.html"; };
    document.getElementById("del").onclick = function () {
      if (confirm("Delete your account and its reservations from this browser?")) {
        Zero.deleteAccount();
        location.href = "index.html";
      }
    };
  }

  box.addEventListener("click", function (e) {
    var id = e.target.getAttribute("data-cancel");
    if (id && confirm("Cancel reservation " + id + "?")) {
      Zero.cancelReservation(id);
      Zero.toast("Reservation cancelled.");
      draw();
    }
  });

  draw();
})();
