/* Contact page: validated form, saved in this browser with a reference. */
(function () {
  "use strict";
  var form = document.getElementById("cform"), out = document.getElementById("cresult");
  var msg = document.getElementById("msg"), how = document.getElementById("how-val"), count = document.getElementById("count");

  msg.addEventListener("input", function () { count.textContent = msg.value.length; });

  form.addEventListener("change", function (e) {
    if (e.target.name !== "how") return;
    var mobile = e.target.value === "mobile";
    how.type = mobile ? "tel" : "email";
    how.value = "";
    how.setAttribute("autocomplete", mobile ? "tel" : "email");
    document.getElementById("how-label").textContent = mobile ? "Your mobile number" : "Your email";
  });

  form.addEventListener("reset", function () {
    setTimeout(function () { count.textContent = "0"; }, 0);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var fn = document.getElementById("fn"), ln = document.getElementById("ln");
    var mobile = form.how.value === "mobile";
    var ok = true;
    function setErr(el, m) {
      var box = el.parentElement.querySelector(".err");
      if (box) box.textContent = m || "";
      if (m) ok = false;
    }
    setErr(fn, fn.value.trim() ? "" : "Enter your first name.");
    setErr(ln, ln.value.trim() ? "" : "Enter your last name.");
    setErr(how, mobile
      ? (/^\+?[\d\s-]{8,15}$/.test(how.value.trim()) ? "" : "Enter a mobile number.")
      : (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(how.value.trim()) ? "" : "Enter a valid email."));
    setErr(msg, msg.value.trim().length < 10 ? "Write at least 10 characters." : "");
    if (!ok) return;

    var rec = Zero.saveMessage({
      kind: "contact", first: fn.value.trim(), last: ln.value.trim(),
      how: form.how.value, contact: how.value.trim(),
      subject: document.getElementById("subject").value, text: msg.value.trim()
    });
    var body = "From: " + rec.first + " " + rec.last + " (" + rec.how + ": " + rec.contact + ")\n" +
      "About: " + rec.subject + "\n\n" + rec.text;
    var mail = "mailto:contact@zeromotors.example?subject=" + encodeURIComponent(rec.subject + " (" + rec.id + ")") +
      "&body=" + encodeURIComponent(body);

    out.innerHTML = '<div class="msg-ok">Thank you, ' + Zero.esc(rec.first) + ". Your message is saved with reference <b>" + rec.id + "</b>. " +
      'This demo has no mail server, so to send it for real <a href="' + Zero.esc(mail) + '">open it in your mail app</a>.</div>';
    form.reset();
    count.textContent = "0";
    Zero.toast("Message " + rec.id + " saved.", "ok");
  });
})();
