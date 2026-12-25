/* Home hero. A path-traced wall of card catalog drawers (our own render).
   Live parts: drawers knock in place on a canvas, a short clip opens one, and the card that comes up is real HTML. */
(function () {
  "use strict";
  var hero = document.querySelector(".pull"); if (!hero) { return; }
  var $ = function (s) { return hero.querySelector(s); };
  var scene = $(".scene"), wall = $(".wall"), vid = $("video"), open = $(".openshot"), cv = $("canvas"), world = $(".world"), card = $(".pcd");
  var qline = $(".asked"), cq = $(".pcd-q"), inp = $("#card-biz"), note = $(".pcd-note"), go = $(".pcd-go"), cta = $(".pull-cta");
  var chips = [].slice.call(hero.querySelectorAll(".chip")), g = cv.getContext("2d");
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var GEO = {"home":125,"vp":[1475.0,186.6],"card":[[897.2,138.7],[1367.5,161.0],[1358.2,457.1],[887.7,442.1]],"drawers":[[-58,825,23,839,28,916,-52,900],[-63,741,16,754,22,832,-57,818],[-70,657,11,668,16,748,-64,735],[-77,571,4,580,10,661,-71,650],[24,841,109,855,114,934,30,918],[23,754,107,768,112,848,28,833],[13,669,98,680,104,761,19,749],[7,581,93,590,98,673,13,662],[2,492,86,500,91,584,8,574],[-3,401,82,406,88,492,3,485],[-13,309,76,312,81,399,-7,394],[-20,216,67,216,73,305,-14,302],[-26,121,62,118,68,209,-20,209],[-32,24,57,19,63,111,-25,113],[-38,-74,50,-81,56,12,-31,17],[-46,-175,43,-184,49,-89,-40,-82],[-54,-276,36,-288,42,-191,-48,-182],[-58,-379,32,-394,39,-296,-51,-284],[116,857,204,873,208,954,121,936],[110,769,199,781,204,863,116,849],[107,681,195,693,200,776,112,762],[97,591,186,601,190,686,102,674],[95,499,183,507,188,593,100,583],[87,407,178,412,182,500,92,493],[83,312,174,316,178,405,88,399],[74,216,167,217,172,308,80,305],[70,119,163,118,168,210,76,210],[61,20,155,15,160,109,67,112],[59,-81,154,-88,159,7,65,12],[50,-184,144,-193,149,-96,55,-90],[42,-289,136,-301,141,-202,48,-192],[37,-396,134,-411,140,-310,43,-298],[208,872,300,889,304,971,212,953],[202,784,294,799,298,883,206,866],[197,694,291,706,295,792,202,778],[194,600,289,610,293,697,199,685],[189,508,285,516,289,604,194,595],[184,413,280,418,284,508,189,500],[178,316,274,320,278,412,183,405],[172,217,268,218,272,311,176,308],[172,118,270,115,275,210,177,210],[160,14,259,10,264,106,165,108],[156,-89,256,-96,261,3,161,7],[152,-193,253,-204,258,-104,158,-96],[143,-302,244,-315,249,-212,148,-202],[142,-411,242,-428,247,-324,148,-310],[307,889,404,907,407,992,311,972],[303,800,401,815,404,901,307,884],[299,708,399,720,402,808,303,793],[295,613,394,623,398,713,299,700],[291,516,390,525,394,616,295,605],[284,418,385,424,389,516,288,509],[281,319,383,323,386,417,285,411],[277,218,380,220,383,315,281,312],[272,115,375,114,378,211,277,210],[268,10,373,6,377,105,273,107],[264,-95,369,-103,372,-2,269,3],[257,-206,363,-216,366,-113,261,-105],[251,-316,359,-330,362,-224,256,-214],[248,-428,355,-446,360,-339,254,-324],[408,815,511,831,513,919,410,901],[403,721,506,735,508,825,406,809],[400,624,504,635,506,727,403,714],[395,526,501,534,504,628,399,617],[392,424,497,431,500,526,395,516],[388,323,496,326,499,423,392,418],[387,218,495,220,498,318,390,314],[382,113,491,111,494,211,385,211],[375,5,485,0,488,102,379,105],[372,-106,485,-112,487,-8,376,-4],[371,-216,483,-227,486,-121,375,-112],[365,-332,478,-346,481,-237,369,-226],[362,-447,476,-465,479,-354,366,-339],[517,832,625,850,626,940,519,920],[512,735,622,750,623,842,515,825],[512,636,623,648,625,742,514,728],[511,534,622,543,624,639,514,627],[507,431,619,438,621,535,509,526],[504,327,617,331,619,430,507,424],[501,219,615,220,617,322,503,318],[495,110,611,108,612,211,498,211],[494,1,611,-5,614,101,497,104],[492,-113,610,-121,612,-14,494,-9],[491,-228,610,-240,612,-131,494,-122],[487,-347,607,-363,608,-250,490,-238],[484,-466,605,-486,607,-372,487,-355],[632,850,747,868,747,961,634,940],[631,749,746,765,746,860,632,842],[629,648,747,662,746,758,630,743],[628,545,745,554,746,653,629,641],[627,440,746,446,747,546,629,537],[628,331,748,335,749,437,630,431],[624,221,744,221,746,326,626,323],[620,109,743,106,744,213,622,213],[618,-6,741,-11,742,97,619,100],[620,-122,745,-131,746,-20,622,-14],[616,-242,742,-254,742,-141,617,-132],[613,-364,741,-380,742,-264,615,-252],[613,-486,742,-506,742,-387,614,-372],[755,869,877,888,876,983,755,962],[754,766,877,782,877,880,755,861],[754,662,878,676,877,775,754,759],[753,554,878,564,878,665,754,653],[756,445,882,453,882,556,757,546],[753,335,880,339,880,444,754,437],[752,222,880,222,880,330,753,326],[751,106,882,104,881,214,752,213],[751,-11,883,-18,883,94,752,98],[751,-133,884,-142,883,-27,751,-22],[751,-254,886,-269,885,-152,752,-141],[750,-379,886,-395,885,-276,750,-263],[884,784,1014,800,1013,901,884,882],[885,677,1017,691,1015,793,884,777],[886,566,1018,577,1017,682,885,668],[889,454,1023,462,1021,568,888,557],[888,339,1024,344,1021,453,887,445],[891,223,1029,224,1027,335,890,331],[890,104,1029,102,1026,215,889,214],[892,-18,1032,-24,1030,92,891,95],[893,-142,1035,-152,1033,-34,892,-27],[894,-268,1038,-281,1036,-161,893,-150],[896,-398,1041,-416,1038,-292,895,-278],[1025,801,1163,820,1160,922,1023,901],[1027,689,1167,705,1163,810,1025,792],[1030,578,1172,590,1168,698,1028,682],[861,568,1055,585,1051,736,861,714],[1036,344,1181,350,1176,462,1033,453],[1037,224,1183,225,1180,339,1034,335],[1039,101,1187,99,1183,216,1036,215],[1041,-24,1191,-31,1187,88,1039,92],[1044,-152,1196,-162,1192,-40,1042,-34],[1046,-284,1199,-300,1195,-174,1043,-163],[1051,-419,1206,-439,1202,-311,1048,-295],[1172,821,1320,840,1315,946,1169,924],[1175,706,1324,722,1319,831,1172,812],[1179,590,1330,602,1325,713,1176,697],[1184,471,1337,481,1330,595,1180,581],[1188,349,1343,355,1337,471,1184,461],[1194,226,1351,228,1345,346,1190,341],[1198,98,1357,94,1352,216,1195,216],[1202,-31,1362,-39,1356,85,1198,89],[1206,-165,1369,-176,1362,-49,1201,-42],[1212,-301,1376,-318,1371,-188,1208,-175],[1216,-437,1382,-460,1376,-327,1212,-309],[1331,843,1489,863,1482,973,1326,949],[1334,725,1494,741,1487,853,1329,834],[1341,604,1502,618,1495,732,1335,715],[1348,481,1511,491,1503,608,1341,594],[1354,355,1520,361,1512,481,1348,471],[1361,228,1529,229,1521,351,1355,347],[1367,96,1537,92,1529,218,1361,217],[1374,-38,1546,-46,1538,83,1368,86],[1381,-176,1556,-190,1548,-58,1375,-49],[1387,-321,1564,-339,1555,-204,1380,-190],[1396,-464,1575,-486,1566,-348,1389,-330],[1495,864,1664,886,1654,999,1488,973],[1506,742,1676,761,1666,877,1498,854],[1513,618,1685,632,1675,750,1505,732],[1520,491,1695,501,1685,622,1512,608],[1532,360,1709,366,1699,490,1524,480],[1538,227,1718,229,1707,356,1529,350],[1547,92,1730,89,1720,219,1539,218]]}, D = GEO.drawers, C = GEO.card, VP = GEO.vp;
  var FPS = 24, RISE = 29.3 / FPS, SEG2 = (30.4) / FPS;
  var u = 1, ox = 0, oy = 0, W = 0, H = 0, dpr = 1, box = [0, 0, 1, 1], act = [], vis = [], seen = true, raf = 0, hover = -1, typing = 0, phase = "wait", token = 0;

  /* Map the flat 480 x 300 card onto the four corners the renderer reported. */
  function quad(w, h, p) {
    var x0 = p[0][0], y0 = p[0][1], x1 = p[1][0], y1 = p[1][1], x2 = p[2][0], y2 = p[2][1], x3 = p[3][0], y3 = p[3][1];
    var a1 = x1 - x2, b1 = y1 - y2, a2 = x3 - x2, b2 = y3 - y2, s = x0 - x1 + x2 - x3, t = y0 - y1 + y2 - y3, d = a1 * b2 - a2 * b1;
    var G = (s * b2 - a2 * t) / d, K = (a1 * t - s * b1) / d;
    return "matrix3d(" + [(x1 - x0 + G * x1) / w, (y1 - y0 + G * y1) / w, 0, G / w, (x3 - x0 + K * x3) / h, (y3 - y0 + K * y3) / h, 0, K / h, 0, 0, 1, 0, x0, y0, 0, 1].join(",") + ")";
  }
  function size() {
    var a = hero.getBoundingClientRect(), b = scene.getBoundingClientRect(), c = wall.getBoundingClientRect();
    u = b.width / 1600; ox = b.left - a.left; oy = b.top - a.top + 400 * u; W = a.width; H = a.height;
    box = [(c.left - b.left) / u, (c.top - b.top) / u - 400, c.width / u, c.height / u];
    dpr = Math.min(1.75, window.devicePixelRatio || 1);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    world.style.transform = "translate(0," + 400 * u + "px) scale(" + u + ")";
    vis = []; D.forEach(function (q, i) { var x = (q[0] + q[4]) / 2 * u + ox, y = (q[1] + q[5]) / 2 * u + oy; if (x > -60 && x < W + 60 && y > -60 && y < H + 60) { vis.push(i); } });
    draw(performance.now());
  }
  function knock(i, t0, amp) { act[i] = { t: t0, a: amp }; run(); }
  function pop(i, t) {
    var k = act[i], v = 0;
    if (k) { var e = (t - k.t) / 1000; if (e > 0) { v = k.a * Math.exp(-e * 6.5) * Math.abs(Math.sin(e * 34)); if (e > 0.75) { act[i] = null; } } }
    return v;
  }
  var hv = 0;
  function draw(t) {
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
    if (!wall.complete || !wall.naturalWidth) { return false; }
    var busy = false, sx = wall.naturalWidth / box[2], sy = wall.naturalHeight / box[3];
    hv += ((hover >= 0 ? 0.03 : 0) - hv) * 0.2;
    vis.forEach(function (i) {
      if (i === GEO.home && phase !== "wait") { return; }
      var v = pop(i, t) + (i === hover ? hv : 0); if (act[i]) { busy = true; } if (v < 0.0012) { return; }
      var q = D[i], s = 1 + v, k = dpr * u, X = dpr * ox, Y = dpr * oy;
      var l = Math.min(q[0], q[6]) - 2, r = Math.max(q[2], q[4]) + 2, tp = Math.min(q[1], q[3]) - 2, b = Math.max(q[5], q[7]) + 2;
      l = Math.max(l, box[0]); tp = Math.max(tp, box[1]); r = Math.min(r, box[0] + box[2]); b = Math.min(b, box[1] + box[3]); if (r - l < 2 || b - tp < 2) { return; }
      g.save(); g.setTransform(k, 0, 0, k, X, Y); path(q); g.fillStyle = "rgba(10,5,2,.82)"; g.fill();
      g.setTransform(k * s, 0, 0, k * s, X + VP[0] * k * (1 - s), Y + VP[1] * k * (1 - s)); path(q); g.clip();
      g.drawImage(wall, (l - box[0]) * sx, (tp - box[1]) * sy, (r - l) * sx, (b - tp) * sy, l, tp, r - l, b - tp);
      g.globalAlpha = Math.min(0.16, v * 5); g.fillStyle = "#ffcf8a"; g.fillRect(l, tp, r - l, b - tp); g.restore();
    });
    return busy || Math.abs((hover >= 0 ? 0.03 : 0) - hv) > 0.0005;
  }
  function path(q) { g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q[2], q[3]); g.lineTo(q[4], q[5]); g.lineTo(q[6], q[7]); g.closePath(); }
  function frame(t) { raf = 0; if (seen && !document.hidden && draw(t)) { run(); } }
  function run() { if (!raf && !calm) { raf = requestAnimationFrame(frame); } }
  /* A search runs along the wall, every drawer answering a beat later, and ends at the one that opens. */
  function sweep(ms, amp) {
    var t = performance.now(), far = 1;
    vis.forEach(function (i) { far = Math.max(far, Math.abs(D[i][0] - C[0][0])); });
    vis.forEach(function (i) { if (Math.random() < 0.72) { act[i] = { t: t + ms * (1 - Math.abs(D[i][0] - C[0][0]) / far) * 0.8 + Math.random() * 160, a: amp * (0.5 + Math.random()) }; } });
    run();
  }

  function type(text, el, ms, done) {
    var n = 0, me = ++typing; el.textContent = "";
    if (calm) { el.textContent = text; if (done) { done(); } return; }
    (function tick() { if (me !== typing) { return; } n += 2; el.textContent = text.slice(0, n); if (n < text.length) { setTimeout(tick, ms / text.length * 2); } else if (done) { done(); } })();
  }
  function settle(q) { cq.textContent = q; typing++; qline.textContent = "Tap a question, pull another card:"; phase = "up"; hero.classList.add("up"); }
  function clip(from, q) {
    var me = token, done = false;
    function end() { if (done || me !== token) { return; } done = true; clearTimeout(guard); settle(q); }
    var guard = setTimeout(end, 3200);
    if (calm) { end(); return; }
    phase = "clip"; hero.classList.remove("up"); vid.onended = end;
    try { vid.currentTime = from; } catch (e) { /* not ready */ }
    var p = vid.play(); hero.classList.add("rolling"); if (p && p.catch) { p.catch(end); }
    /* The first pull stops with the card up. The rest of the clip is only for the next question. */
    if (from === 0) { (function watch() { if (done || me !== token) { return; } if (vid.currentTime >= RISE) { vid.pause(); end(); } else { requestAnimationFrame(watch); } })(); }
  }
  function ask(chip, first) {
    var q = chip.getAttribute("data-q"), me = ++token;
    chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
    type("\u201C" + q + "\u201D", qline, first ? 620 : 700);
    if (first) { sweep(620, 0.05); setTimeout(function () { if (me === token) { clip(0, q); } }, calm ? 0 : 640); }
    else if (phase === "wait") { clip(0, q); }
    else { sweep(500, 0.035); clip(SEG2, q); }
  }
  chips.forEach(function (c) { c.addEventListener("click", function () { ask(c, false); }); });

  /* The visitor writes their business on the blank card; the buttons and the audit form follow. */
  function name() { return inp.value.replace(/\s+/g, " ").trim(); }
  function sync() {
    var n = name(), b = document.getElementById("biz"); hero.classList.toggle("named", !!n);
    note.textContent = n ? "You wrote that. Would AI?" : "Blank. Should that be your name?";
    cta.textContent = n ? "Check " + (n.length > 16 ? "my business" : n) + " free" : "Get my free audit";
    if (b && (!b.value || b.getAttribute("data-card") === b.value)) { b.value = n; b.setAttribute("data-card", n); }
    try { sessionStorage.setItem("aio_card_biz", n); } catch (e) { /* storage off */ }
  }
  function toForm(e) {
    if (!name()) { return; } e.preventDefault(); sync();
    (innerWidth <= 820 ? document.querySelector("#get-started .cta-right") : document.getElementById("get-started")).scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    var f = document.getElementById("name"); if (f) { f.focus({ preventScroll: true }); }
  }
  inp.addEventListener("input", sync);
  inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); inp.blur(); toForm(e); } });
  card.addEventListener("click", function (e) { if (!e.target.closest("button,input")) { inp.focus({ preventScroll: true }); } });
  go.addEventListener("click", toForm); cta.addEventListener("click", toForm);

  function hit(e) {
    var a = hero.getBoundingClientRect(), x = (e.clientX - a.left - ox) / u, y = (e.clientY - a.top - oy) / u;
    for (var n = 0; n < vis.length; n++) { var q = D[vis[n]], j, k, r = false; for (j = 0, k = 3; j < 4; k = j++) { if ((q[j * 2 + 1] > y) !== (q[k * 2 + 1] > y) && x < (q[k * 2] - q[j * 2]) * (y - q[j * 2 + 1]) / (q[k * 2 + 1] - q[j * 2 + 1]) + q[j * 2]) { r = !r; } } if (r) { return vis[n]; } }
    return -1;
  }
  hero.addEventListener("pointermove", function (e) { if (e.pointerType === "touch") { return; } var h = e.target.closest(".pull-copy > *,.pcd") ? -1 : hit(e); if (h !== hover) { hover = h; if (h >= 0) { hv = 0; } run(); } });
  hero.addEventListener("pointerleave", function () { hover = -1; run(); });
  hero.addEventListener("pointerdown", function (e) { if (e.target.closest("a,button,input,.pcd")) { return; } var h = hit(e), t = performance.now(); if (h < 0) { return; } vis.forEach(function (i) { var d = Math.hypot(D[i][0] - D[h][0], D[i][1] - D[h][1]); if (d < 260) { act[i] = { t: t + d * 0.9, a: 0.075 * (1 - d / 300) }; } }); run(); });

  if (window.IntersectionObserver) { new IntersectionObserver(function (es) { seen = es[0].isIntersecting; if (seen) { run(); } else if (!vid.paused && phase === "clip") { vid.pause(); settle(cq.textContent || chips[0].getAttribute("data-q")); } }).observe(hero); }
  setInterval(function () { if (seen && !calm && !document.hidden && phase === "up" && vis.length) { knock(vis[Math.floor(Math.random() * vis.length)], performance.now(), 0.05); knock(vis[Math.floor(Math.random() * vis.length)], performance.now() + 420, 0.035); } }, 2600);

  card.style.transform = quad(480, 300, C);
  function begin() {
    size(); sync(); addEventListener("resize", size); if (window.ResizeObserver) { new ResizeObserver(size).observe(hero); }
    if (!calm) { vid.src = vid.getAttribute("data-src"); vid.load(); }
    open.src = innerWidth <= 560 ? open.getAttribute("data-phone") : open.getAttribute("data-src");
    ask(chips[0], true);
  }
  if (wall.complete && wall.naturalWidth) { begin(); } else { wall.addEventListener("load", begin, { once: true }); wall.addEventListener("error", begin, { once: true }); }
})();
