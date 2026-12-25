/* Card check on the home page, the phone action bar, and carrying a business name from page to page. */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  function store(k, v) { try { if (v == null) { return sessionStorage.getItem(k) || ""; } sessionStorage.setItem(k, v); } catch (e) { /* storage off */ } return ""; }

  /* Test page: start with the name already written on the card. */
  var tb = document.getElementById("t-biz"); if (tb && !tb.value) { tb.value = store("aio_card_biz"); }

  var box = $("#card-check");
  if (box) {
    var sets = [].slice.call(box.querySelectorAll(".ck")), list = box.querySelector(".cc-list"), sum = box.querySelector(".cc-sum"), who = box.querySelector(".cc-name");
    var hid = document.getElementById("f-card"), carry = document.getElementById("with-card"), biz = document.getElementById("biz"), inp = document.getElementById("card-biz");
    var paint = function () {
      var no = [], un = [], yes = 0, lines = [];
      sets.forEach(function (f) {
        var c = f.querySelector("input:checked"), fix = f.getAttribute("data-fix"); if (!c) { return; }
        if (c.value === "y") { yes++; } else { (c.value === "n" ? no : un).push(fix); }
        lines.push(f.querySelector("legend").textContent + " " + (c.value === "y" ? "Yes" : c.value === "n" ? "No" : "Not sure"));
      });
      var gaps = no.concat(un), done = lines.length, left = sets.length - done;
      if (list.getAttribute("data-k") !== gaps.join("|")) {
        list.setAttribute("data-k", gaps.join("|")); list.textContent = "";
        gaps.forEach(function (x) { var li = document.createElement("li"); li.textContent = x; list.appendChild(li); });
      }
      sum.textContent = !done ? "Answer a question and your list starts here." :
        gaps.length ? (left ? "So far, " : "") + (gaps.length === 1 ? (left ? "one thing" : "One thing") : gaps.length + " things") + " to fix or check" + (left ? ", with " + left + " to go." : ".") :
        left ? "No gaps so far, with " + left + " to go." : "No gaps on the basics. Next, find out whether AI is using them.";
      if (hid) { hid.value = lines.join(" | "); }
      if (carry) { carry.hidden = !done; carry.textContent = done ? "Your card check goes with this: " + done + (done === 1 ? " answer, " : " answers, ") + (gaps.length === 1 ? "1 gap." : gaps.length + " gaps.") : ""; }
    };
    var named = function () { who.textContent = ((inp && inp.value) || (biz && biz.value) || "").trim() || "Your business"; };
    box.addEventListener("change", paint); [inp, biz].forEach(function (i) { if (i) { i.addEventListener("input", named); } });
    var form = document.getElementById("aio-form"); if (form) { form.addEventListener("reset", function () { setTimeout(function () { paint(); named(); }, 0); }); }
    paint(); named();
  }

  /* On a phone the free audit links go straight to the form, not to the text above it. */
  document.addEventListener("click", function (e) {
    var l = e.target.closest && e.target.closest('a[href="#get-started"]'), p = $("#get-started .cta-right"); if (!l || !p || e.defaultPrevented || innerWidth > 820) { return; }
    e.preventDefault(); p.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  });

  /* Phone bar: shows between the hero and the form, never over either. */
  var bar = $(".bar-m"), a = $(".pull"), z = $("#get-started"), f = $("footer");
  if (bar && a && z && window.IntersectionObserver) {
    var on = new Map(), io = new IntersectionObserver(function (es) { es.forEach(function (e) { on.set(e.target, e.isIntersecting); }); bar.hidden = [a, z, f].some(function (x) { return on.get(x); }) || (document.activeElement && /^(INPUT|SELECT)$/.test(document.activeElement.tagName) && document.activeElement.type !== "radio"); });
    [a, z, f].forEach(function (x) { if (x) { io.observe(x); } });
  }
})();
