/* AI recommendation test. Runs entirely in the browser; entries are kept in localStorage on this device
   and only leave it if the visitor sends the form with the "include my score sheet" box ticked. */
(function () {
  "use strict";
  var KEY = "aio_test_v1", TOOLS = ["ChatGPT", "Gemini", "Google AI Mode", "Perplexity", "Other"];
  var SUBURBS = ["arvada", "aurora", "boulder", "brighton", "broomfield", "castle rock", "centennial", "cherry hills village", "commerce city", "edgewater", "englewood", "erie", "evergreen", "federal heights", "glendale", "golden", "greenwood village", "highlands ranch", "ken caryl", "lafayette", "lakewood", "littleton", "lone tree", "longmont", "louisville", "morrison", "northglenn", "parker", "sheridan", "superior", "thornton", "westminster", "wheat ridge"];
  var $ = function (id) { return document.getElementById(id); };
  var out = $("prompts"); if (!out) { return; }
  var st = { trade: "", kind: "home", hood: "", biz: "", job: "", tool: "ChatGPT", log: {} };
  try { var saved = JSON.parse(localStorage.getItem(KEY) || "null"); if (saved && saved.log) { st = saved; } } catch (e) { /* storage off */ }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* storage off */ } }
  function el(t, c, x) { var e = document.createElement(t); if (c) { e.className = c; } if (x != null) { e.textContent = x; } return e; }
  function an(w) { return (/^(hvac|mri)\b/i.test(w) || (/^[aeiou]/i.test(w) && !/^(uni|use|eu|one)/i.test(w)) ? "an " : "a ") + w; }
  function clean(v) { return String(v || "").replace(/\s+/g, " ").trim(); }

  function build() {
    var t = st.trade, T = an(t), h = clean(st.hood), sub = SUBURBS.indexOf(h.toLowerCase().replace(/,.*$/, "")) > -1;
    var place = !h || /^denver$/i.test(h) ? "Denver" : sub ? h.replace(/,.*$/, "") + ", Colorado" : h.replace(/,?\s*denver.*$/i, "") + ", Denver";
    var near = place === "Denver" ? "Denver" : place.replace(/, (Denver|Colorado)$/, "");
    var city = sub ? "the Denver area" : "Denver", home = st.kind === "home", job = clean(st.job).replace(/[.?!]+$/, "");
    var p = [
      ["best", "Who is the best " + t + " in " + place + "?"],
      ["three", "I need " + T + " in " + place + ". Give me three to call and tell me why you picked each one."],
      ["job", job ? (home ? "I have " + job + " in " + place + ". Who should I call?" : "I need help with " + job + ". Who should I see in " + place + "?") : "I need " + T + " this week in " + place + ". Who should I contact first?"],
      ["reviews", "Which " + t + " in " + city + " has the strongest recent reviews, and what do customers say?"],
      ["price", home ? "I got one quote from " + T + " in " + near + " and it seems high. Who else should I ask for a second quote?" : "Who is " + T + " in " + place + " that explains prices before you book?"],
      ["new", "I just moved to " + near + (place === "Denver" ? "" : " in " + (sub ? "Colorado" : "Denver")) + " and don't know anyone. Which " + t + " do locals use?"],
      ["fit", home ? "Recommend " + T + " in " + city + " with experience in older houses." : "Recommend " + T + " in " + city + " that is good with first-time customers."],
      ["compare", "Compare a few options for " + T + " near " + near + (place === "Denver" ? "" : sub ? ", Colorado" : ", Denver") + ". Who would you pick and what are the trade-offs?"]
    ].map(function (x) { return { id: x[0], text: x[1], fact: false }; });
    p.push({ id: "facts", text: "What do you know about " + st.biz + " in " + city + "? Include phone, hours and services.", fact: true });
    p.push({ id: "opinion", text: "Is " + st.biz + " a good choice for " + T + " in " + place + "? What are the pros and cons?", fact: true });
    return p;
  }

  function sheet(tool) { return st.log[tool] || (st.log[tool] = {}); }
  function cell(tool, id, r) { var s = sheet(tool); s[id] = s[id] || [{}, {}, {}]; return s[id][r]; }
  function hasLog() { return TOOLS.some(function (t) { var s = st.log[t] || {}; return Object.keys(s).some(function (k) { return s[k].some(function (c) { return c.n || c.w || c.s; }); }); }); }

  function render() {
    out.textContent = "";
    build().forEach(function (p, i) {
      var c = el("div", "pcard"), h = el("div", "phead"), tx = el("p", "ptxt", (i + 1) + ". " + p.text), b = el("button", "small-btn", "Copy");
      b.type = "button"; b.setAttribute("aria-label", "Copy prompt " + (i + 1));
      b.addEventListener("click", function () { copy(p.text, b, tx); });
      h.appendChild(tx); h.appendChild(b); c.appendChild(h);
      if (p.fact) { c.appendChild(el("p", "hint", "Fact check. This one names you, so it is scored on accuracy and left out of your recommendation rate.")); }
      var g = el("div", "runs");
      [0, 1, 2].forEach(function (r) {
        var d = cell(st.tool, p.id, r), f = el("fieldset"), base = "r-" + p.id + "-" + r;
        f.appendChild(el("legend", "", "Run " + (r + 1)));
        var s = el("select"); s.id = base + "-n";
        (p.fact ? [["", "Not run yet"], ["y", "Facts were right"], ["n", "Something was wrong"], ["u", "It did not know us"]] : [["", "Not run yet"], ["y", "Yes, named us"], ["n", "No"]]).forEach(function (o) { var q = el("option", "", o[1]); q.value = o[0]; s.appendChild(q); });
        s.value = d.n || ""; s.addEventListener("change", function () { d.n = s.value; save(); score(); });
        add(f, base + "-n", p.fact ? "Was it accurate?" : "Were you named?", s);
        if (!p.fact) { text(f, base + "-w", "Others named", d, "w", "Commas between names"); }
        text(f, base + "-s", p.fact ? "What was wrong, or sites cited" : "Sites cited", d, "s", p.fact ? "" : "yelp.com, bbb.org");
        g.appendChild(f);
      });
      c.appendChild(g); out.appendChild(c);
    });
    $("sheet").hidden = false; $("tool-pick").value = st.tool; score();
  }
  function add(f, id, label, ctl) { var l = el("label", "", label); l.htmlFor = id; f.appendChild(l); f.appendChild(ctl); }
  function text(f, id, label, d, k, ph) {
    var i = el("input"); i.type = "text"; i.id = id; i.maxLength = 240; i.placeholder = ph; i.autocomplete = "off"; i.value = d[k] || "";
    i.addEventListener("input", function () { d[k] = i.value; save(); score(); }); add(f, id, label, i);
  }
  function copy(t, b, node) {
    function ok(m) { b.textContent = m; setTimeout(function () { b.textContent = "Copy"; }, 1600); }
    function sel() { var r = document.createRange(); r.selectNodeContents(node); var s = getSelection(); s.removeAllRanges(); s.addRange(r); ok("Selected"); }
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(function () { ok("Copied"); }, sel); } else { sel(); }
  }

  /* Count each name or site once per run, no matter how often it was typed. */
  function count(map, raw, site) {
    var seen = {};
    String(raw || "").split(/[,;\n]+/).forEach(function (x) {
      x = clean(x); if (site) { x = x.toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, ""); }
      var k = x.toLowerCase(); if (!k || seen[k]) { return; } seen[k] = 1;
      map[k] = map[k] || { x: x, c: 0 }; map[k].c++;
    });
  }
  function top(map, n) { return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) { return b.c - a.c || a.x.localeCompare(b.x); }).slice(0, n); }
  function tally(tool) {
    var r = { runs: 0, named: 0, all: 0, some: 0, none: 0, full: 0, facts: 0, right: 0, unknown: 0, who: {}, sites: {} };
    build().forEach(function (p) {
      var got = 0, y = 0;
      [0, 1, 2].forEach(function (i) {
        var d = cell(tool, p.id, i);
        if (p.fact) { if (d.n) { r.facts++; if (d.n === "y") { r.right++; } if (d.n === "u") { r.unknown++; } } return; }
        if (!d.n) { return; }
        got++; r.runs++; if (d.n === "y") { r.named++; y++; }
        count(r.who, d.w, false); count(r.sites, d.s, true);
      });
      if (got === 3) { r.full++; if (y === 3) { r.all++; } else if (y) { r.some++; } else { r.none++; } }
    });
    return r;
  }
  function pct(a, b) { return Math.round(100 * a / b); }
  function advice(r) {
    if (r.runs < 9) { return "Too early to read. Log at least three prompts with three runs each before you draw a conclusion. Right now one more answer could move this number by " + Math.round(100 / (r.runs + 1)) + " points or so."; }
    var p = pct(r.named, r.runs);
    if (p === 0) { return "You were not named in any logged run. Look at the sites cited below. If the same two or three keep coming up, check whether you are on them and whether your details are right. Then compare your Google Business Profile with the businesses that were named."; }
    if (p < 34) { return "You show up now and then. The assistant can find you but usually picks others. Compare your recent reviews, service pages and listings with the names that repeat most."; }
    if (p < 67) { return "You are in the mix, but it is close to a coin flip. Look at which prompts you miss. Missing only the job prompt often means there is no clear page about that job."; }
    return "You are named in most runs for these prompts. Protect that: keep facts current, keep reviews coming in, and run the same prompts again next month. This is a snapshot, not a ranking.";
  }
  function list(items, n, empty) {
    if (!items.length) { return el("p", "", empty); }
    var o = el("ol"); items.forEach(function (i) { o.appendChild(el("li", "", i.x + ": " + i.c + " of " + n + " runs")); }); return o;
  }
  function score() {
    var box = $("result"), r = tally(st.tool); box.textContent = "";
    box.appendChild(el("p", "", "Result for " + st.biz + " in " + st.tool));
    if (!r.runs) { box.appendChild(el("p", "score", "No runs logged")); box.appendChild(el("p", "", "Pick Yes or No under a run and your result appears here.")); }
    else {
      box.appendChild(el("p", "score", pct(r.named, r.runs) + "%"));
      box.appendChild(el("p", "", "Named in " + r.named + " of " + r.runs + " logged runs across the eight buyer prompts."));
      box.appendChild(el("p", "", advice(r)));
      if (r.full) { box.appendChild(el("p", "", "Steadiness, for the " + r.full + (r.full === 1 ? " prompt" : " prompts") + " with all three runs: named every time on " + r.all + ", some of the time on " + r.some + ", never on " + r.none + ".")); }
      var two = el("div", "two"), a = el("div"), b = el("div");
      a.appendChild(el("h3", "", "Who else was named")); a.appendChild(list(top(r.who, 5), r.runs, "Type the other names to see who repeats."));
      b.appendChild(el("h3", "", "Sites cited most")); b.appendChild(list(top(r.sites, 5), r.runs, "Type the sites shown as sources."));
      two.appendChild(a); two.appendChild(b); box.appendChild(two);
    }
    if (r.facts) { box.appendChild(el("h3", "", "Fact check")); box.appendChild(el("p", "", "Right in " + r.right + " of " + r.facts + " runs." + (r.unknown ? " It did not know you in " + r.unknown + "." : "") + (r.right + r.unknown < r.facts ? " Fix wrong details at the source first: your site, your Google Business Profile, then the directory it cited." : ""))); }
    var others = TOOLS.filter(function (t) { return t !== st.tool && st.log[t] && tally(t).runs; });
    if (others.length) { box.appendChild(el("h3", "", "Your other assistants")); var u = el("ul"); others.forEach(function (t) { var o = tally(t); u.appendChild(el("li", "", t + ": " + pct(o.named, o.runs) + "% (" + o.named + " of " + o.runs + " runs)")); }); box.appendChild(u); }
    printLog(); pack();
  }
  function printLog() {
    var w = $("print-log"); w.textContent = "";
    var t = el("table"), h = el("tr"); ["Prompt", "Run", "Named us / accurate", "Others named", "Sites cited"].forEach(function (x) { h.appendChild(el("th", "", x)); }); t.appendChild(h);
    build().forEach(function (p, i) { [0, 1, 2].forEach(function (r) {
      var d = cell(st.tool, p.id, r), tr = el("tr"); if (!r) { var c = el("td", "", (i + 1) + ". " + p.text); c.rowSpan = 3; tr.appendChild(c); }
      [String(r + 1), d.n === "y" ? "Yes" : d.n === "n" ? "No" : d.n === "u" ? "Did not know us" : "", d.w || "", d.s || ""].forEach(function (x) { tr.appendChild(el("td", "", x)); }); t.appendChild(tr);
    }); });
    w.appendChild(el("p", "", st.tool + ", " + new Date().toLocaleDateString("en-US"))); w.appendChild(t);
  }
  /* Readable summary for the optional form. */
  function pack() {
    var on = $("inc").checked, lines = [];
    if (on) {
      TOOLS.forEach(function (t) {
        if (!st.log[t]) { return; } var r = tally(t); if (!r.runs && !r.facts) { return; }
        lines.push(t + ": named in " + r.named + " of " + r.runs + " runs; facts right in " + r.right + " of " + r.facts + "; others: " + (top(r.who, 5).map(function (x) { return x.x + " x" + x.c; }).join(", ") || "none logged") + "; sites: " + (top(r.sites, 5).map(function (x) { return x.x + " x" + x.c; }).join(", ") || "none logged"));
      });
    }
    $("f-summary").value = on ? (lines.join(" | ") || "Prompts built, nothing logged yet").slice(0, 3000) : "Visitor chose not to include it";
    $("f-trade").value = on ? st.trade + " / " + (st.hood || "Denver") : "";
  }

  function start() {
    var trade = clean($("t-trade").value), hood = clean($("t-hood").value), biz = clean($("t-biz").value), job = clean($("t-job").value), kind = $("t-kind").value;
    if (!trade || !biz) { $("t-msg").textContent = "Add your trade and your business name first."; (trade ? $("t-biz") : $("t-trade")).focus(); return; }
    var changed = trade !== st.trade || hood !== st.hood || job !== st.job || kind !== st.kind || biz !== st.biz;
    if (changed && hasLog() && !window.confirm("Changing these details changes the prompts, so the logged runs will be cleared. Continue?")) { return; }
    if (changed) { st.log = {}; }
    st.trade = trade; st.hood = hood; st.biz = biz; st.job = job; st.kind = kind;
    $("t-msg").textContent = ""; if (!$("biz").value) { $("biz").value = biz; }
    save(); render(); $("sheet-h").focus(); $("sheet").scrollIntoView({ block: "start" });
  }
  $("t-go").addEventListener("click", start);
  ["t-trade", "t-hood", "t-biz", "t-job"].forEach(function (i) { $(i).addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); start(); } }); });
  $("tool-pick").addEventListener("change", function () { st.tool = this.value; save(); render(); });
  $("t-print").addEventListener("click", function () { window.print(); });
  $("t-clear").addEventListener("click", function () {
    if (!window.confirm("Clear every run you logged on this device?")) { return; }
    st.log = {}; try { localStorage.removeItem(KEY); } catch (e) { /* storage off */ } render();
  });
  $("inc").addEventListener("change", pack);
  /* The page's submit handler resets the form; put the hidden summary back in step. */
  $("test-form").addEventListener("reset", function () { setTimeout(pack, 0); });
  if (st.trade && st.biz) { $("t-trade").value = st.trade; $("t-hood").value = st.hood; $("t-biz").value = st.biz; $("t-job").value = st.job; $("t-kind").value = st.kind; $("biz").value = st.biz; render(); }
})();
