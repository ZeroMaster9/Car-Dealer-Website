/* Showrooms page: one card per branch. */
(function () {
  "use strict";
  document.getElementById("branches").innerHTML = window.ZERO_BRANCHES.map(function (b) {
    return '<article class="branch reveal">' +
      '<span class="badge">' + Zero.esc(b.city) + "</span>" +
      "<h3>" + Zero.esc(b.name) + "</h3>" +
      '<p class="addr">' + Zero.esc(b.address) + "</p>" +
      '<p class="addr">' + Zero.esc(b.hours) + "</p>" +
      '<p class="addr"><a href="tel:16424" style="color:var(--red);font-weight:600">16424</a></p>' +
      '<div class="row">' + (b.service ? '<span class="pill on">Service centre</span>' : '<span class="pill">Sales only</span>') +
        '<a class="pill" href="' + b.map + '" target="_blank" rel="noopener">Open in Maps</a></div>' +
      '<div class="row"><a class="btn btn-line btn-sm" href="view-our-cars.html?book=1&amp;branch=' + encodeURIComponent(b.name) + '">Book a test drive</a>' +
        (b.service ? '<a class="btn btn-sm" href="service.html">Book a service</a>' : "") + "</div>" +
      "</article>";
  }).join("");
})();
