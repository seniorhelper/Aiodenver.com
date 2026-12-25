/* Phone menu and lead forms. */
(function () {
  "use strict";
  document.documentElement.classList.remove("js-off");
  var b = document.querySelector(".menu-btn"), n = document.getElementById("site-nav");
  function set(open) { n.classList.toggle("open", open); b.setAttribute("aria-expanded", String(open)); b.textContent = open ? "Close" : "Menu"; }
  if (b && n) {
    b.addEventListener("click", function () { set(!n.classList.contains("open")); });
    n.addEventListener("click", function (e) { if (e.target.closest("a")) { set(false); } });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && n.classList.contains("open")) { set(false); b.focus(); } });
  }

  /* lead forms: sends to our own lead server */
  var t0 = Date.now();
  document.querySelectorAll("form[data-fs]").forEach(function (f) {
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var st = f.querySelector(".fs-status");
      var hp = f.querySelector('[name="_honey"]');
      if (hp && hp.value) { return; }
            var bad = [].filter.call(f.querySelectorAll("[required]"), function (i) { return !String(i.value || "").trim(); });
      if (bad.length) { st.textContent = "Please fill in the required fields."; bad[0].focus(); return; }
      var old = f.querySelector(".lead-rescue"); if (old) { old.remove(); }
      var btn = f.querySelector('[type="submit"]');
      btn.disabled = true; st.classList.remove("fs-done");
      st.textContent = "Sending...";
      /* Autofill can finish in a second or two. Hold those briefly instead of asking for a second click. */
      new Promise(function (go) { setTimeout(go, Math.max(0, 3500 - (Date.now() - t0))); }).then(function () { return fetch("https://clients.eyetoad.com/lead/send.php", { method: "POST", headers: { Accept: "application/json" }, body: new FormData(f) }); })
        .then(function (r) { if (!r.ok) { throw new Error("http"); } return r.json(); })
        .then(function (j) { if (j && (j.success === false || j.success === "false")) { throw new Error("fs"); } st.textContent = "Sent. We'll get back to you shortly."; st.classList.add("fs-done"); f.reset(); })
        .catch(function () { st.textContent = "That did not go through. Please call 1-800-481-8638."; })
        .then(function () { btn.disabled = false; });
    });
  });
})();
