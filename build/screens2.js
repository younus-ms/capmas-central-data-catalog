/* ============================================================================
   Collection comparison + simulation
   ========================================================================== */
var METRICS = [
 { id: "n", ar: "عدد الدراسات", en: "Studies", get: function (c) { return c.n; }, dec: 0 },
 { id: "med", ar: "وسيط سنة الدراسة", en: "Median study year", get: function (c) { return c.med; }, dec: 0 },
 { id: "licp", ar: "نسبة البيانات المرخّصة %", en: "Licensed-data share %", get: function (c) { return c.n ? c.lic / c.n * 100 : null; }, dec: 1 },
 { id: "enp", ar: "نسبة العنوان الإنجليزي %", en: "English-title share %", get: function (c) { return c.n ? c.en / c.n * 100 : null; }, dec: 1 },
 { id: "medf", ar: "وسيط عدد الملفات", en: "Median files per study", get: function (c) { return c.medf; }, dec: 1 },
 { id: "medv", ar: "وسيط المشاهدات", en: "Median views", get: function (c) { return c.medv; }, dec: 0 },
 { id: "files", ar: "إجمالي الملفات", en: "Total files", get: function (c) { return c.files; }, dec: 0 }
];
function metricDef(id) { for (var i = 0; i < METRICS.length; i++) if (METRICS[i].id === id) return METRICS[i]; return METRICS[0]; }
function viewCompare() {
  var md = metricDef(state.metric);
  var rows = CSTATS.filter(function (c) { return md.get(c) !== null && md.get(c) !== undefined; })
    .slice().sort(function (a, b) { return md.get(b) - md.get(a); });
  var top = rows.slice(0, state.topn);
  var h = "<h2>" + t("مقارنة المجموعات", "Collection comparison") + "</h2>" +
    '<p class="lede">' + t("المجموعات الـ68 على نفس المقياس. المقياس اللي تختاره بيغيّر الترتيب — وده نفسه معلومة.",
      "All 68 collections on one measure. The measure you choose changes the ranking, which is itself information.") + "</p>" + ex("screen:compare");
  h += '<div class="card"><div class="controls"><div class="ctl-h"><span class="ctl-i">▦</span>' + t("اختيارات هذا الرسم", "This chart's settings") + "</div>" +
    '<div class="ctl-row"><div class="fld"><label for="mtSel">' + t("المقياس", "Measure") + '</label><select id="mtSel">' +
    METRICS.map(function (x) { return '<option value="' + x.id + '"' + (x.id === state.metric ? " selected" : "") + ">" + esc(t(x.ar, x.en)) + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label for="topSel">' + t("عدد المجموعات في الرسم", "Collections in the chart") + '</label><select id="topSel">' +
    [10, 15, 20, 30, 68].map(function (k) { return '<option value="' + k + '"' + (k === state.topn ? " selected" : "") + ">" + k + "</option>"; }).join("") + "</select></div></div>" +
    '<div class="ctl-notes">' + ex("ctl:metric") + ex("ctl:topn") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + esc(t(md.ar, md.en)) + " · " + srcLine() + "</span></div>" +
    svgBars(top.map(function (c) { return { label: cname(c.i), v: md.get(c) }; }), { dec: md.dec, aria: t(md.ar, md.en), ml: 300 }) +
    cap(t("أعلى " + top.length + " مجموعة بمقياس «" + t(md.ar, md.en) + "»، محسوبة من سجلات كل مجموعة. المحور يبدأ من صفر.",
          "The top " + top.length + " collections on '" + t(md.ar, md.en) + "', computed from each collection's own records. The axis starts at zero.")) +
    ex("chart:compare") + "</div>";
  var trows = rows.map(function (c) {
    return [esc(cname(c.i)), { html: n(c.n), cls: "num" }, { html: (c.y0 || "—") + "–" + (c.y1 || "—"), cls: "num" },
      { html: c.med === null ? "—" : String(c.med), cls: "num" }, { html: p(c.n ? c.lic / c.n * 100 : null), cls: "num" },
      { html: p(c.n ? c.en / c.n * 100 : null), cls: "num" }, { html: c.medf === null ? "—" : f(c.medf, 1), cls: "num" },
      { html: n(c.medv), cls: "num" }];
  });
  h += '<div class="card"><h3>' + t("كل المجموعات وكل المقاييس", "Every collection, every measure") + "</h3>" +
    tbl([t("المجموعة", "Collection"), t("دراسات", "Studies"), t("السنوات", "Years"), t("وسيط السنة", "Median year"),
         t("مرخّصة", "Licensed"), t("إنجليزي", "English"), t("وسيط الملفات", "Median files"), t("وسيط المشاهدات", "Median views")], trows) +
    cap(t("محسوب من سجلات كل مجموعة؛ «—» تعني أن المجموعة لا تحتوي سجلات صالحة لهذا المقياس، وليست صفراً.",
          "Computed from each collection's records; a dash means the collection has no valid records for that measure, not zero.")) +
    ex("table:compare") + '<div class="ctl-notes"><button type="button" class="dl" data-csv="compare">' +
    t("تنزيل المقارنة CSV", "Download the comparison CSV") + "</button></div></div>";
  return h;
}
/* ---------------- simulation ---------------- */
function baseYear() { return YMAX - 1; }
function cumTo(y) { return S.filter(function (s) { return s.y && s.y <= y; }).length; }
function addRate(years) {
  var vals = years.map(function (y) { return ycount(y); });
  return vals.length ? sum(vals, function (v) { return v; }) / vals.length : 0;
}
function viewSimulate() {
  var by = baseYear(), base = cumTo(by), horizon = state.sim.horizon;
  var hist = addRate([by - 4, by - 3, by - 2, by - 1, by]);
  if (state.sim.rate === null || state.sim.rate === undefined) state.sim.rate = Math.round(hist * 10) / 10;
  var rate = state.sim.rate;
  var proj = [];
  for (var y = by; y <= horizon; y++) proj.push([y, Math.round(base + rate * (y - by))]);
  var histPts = [];
  for (var yy = Math.max(YMIN, 2000); yy <= by; yy++) histPts.push([yy, cumTo(yy)]);
  var h = "<h2>" + t("محاكاة", "Simulation") + "</h2>" +
    '<p class="lede">' + t("مش تنبؤ. ده حساب: عدد الدراسات حتى " + by + "، ومعدل إضافة سنوي تختاره أنت، والنتيجة معادلة ظاهرة — مش رقم أصدره الجهاز.",
      "Not a forecast. It is arithmetic: the number of studies up to " + by + ", an annual addition rate you choose, and a visible formula — not a number CAPMAS published.") + "</p>" + ex("screen:simulate");
  h += '<div class="card"><h3>' + t("أ) حجم الكتالوج إلى الأمام", "A) Catalogue size forward") + "</h3>" +
    '<div class="controls"><div class="ctl-row">' +
    '<div class="fld"><label for="simRate">' + t("معدل الإضافة في السنة (دراسة)", "Studies added per year") + '</label><input id="simRate" type="number" step="1" min="0" value="' + rate + '" style="width:130px"></div>' +
    '<div class="fld"><label for="simHz">' + t("لسنة", "Until") + '</label><select id="simHz">' +
    [2030, 2035, 2040, 2045].map(function (k) { return '<option value="' + k + '"' + (k === horizon ? " selected" : "") + ">" + k + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label>&nbsp;</label><button type="button" class="chip" id="simHist">' + t("استخدم المتوسط التاريخي (" + f(hist, 1) + ")", "Use the historical average (" + f(hist, 1) + ")") + "</button></div>" +
    "</div></div>" +
    legend([{ label: t("مقاس (تراكمي)", "Measured (cumulative)"), color: COLORS[0] }, { label: t("إسقاط", "Projection"), color: COLORS[2], dash: true }]) +
    svgLine([{ label: t("مقاس", "Measured"), color: COLORS[0], pts: histPts },
             { label: t("إسقاط", "Projection"), color: COLORS[2], pts: proj, dash: true }],
            { y0: Math.max(YMIN, 2000), y1: horizon, dec: 0, aria: t("حجم الكتالوج", "catalogue size") }) +
    cap(t("الخط المتصل تراكمي الدراسات المسجّلة حتى كل سنة؛ المتقطع حساب من المعدل في الخانة. سنة الأساس " + by + " هي آخر سنة كاملة (سنة " + YMAX + " لم تكتمل بعد).",
          "The solid line is the cumulative number of recorded studies by year; the dashed line is arithmetic from the rate in the box. The base year " + by + " is the last complete year (" + YMAX + " is still partial).")) +
    formula("size(t) = size(" + by + ") + g × (t − " + by + ")\nsize(" + by + ") = " + n(base) + " studies\ng = " + rate + " studies per year\nsize(" + horizon + ") = " + n(base + rate * (horizon - by))) +
    figs([[t("الدراسات حتى " + by, "Studies up to " + by), n(base), "", "cumulative", "sim.base", base],
          [t("المعدل المستخدم", "Rate used"), f(rate, 1), t("دراسة/سنة", "studies/yr"), "chosen", "sim.rate", rate],
          [t("الدراسات سنة " + horizon, "Studies in " + horizon), n(base + rate * (horizon - by)), "", "projection", "sim.proj", base + rate * (horizon - by)],
          [t("الزيادة عن الأساس", "Added over the base"), n(rate * (horizon - by)), "", "projection", "sim.add", rate * (horizon - by)]]) +
    note(t("<b>افتراضات صريحة:</b> المعدل ثابت طول المدة، والكتالوج مايقفلش ولا يتغير تعريفه، ومفيش إضافة دفعة واحدة. ده مش إسقاط من الجهاز ومش تنبؤ إحصائي.",
           "<b>Explicit assumptions:</b> the rate stays constant, the catalogue is not closed or redefined, and no bulk addition happens. This is not a CAPMAS projection and not a statistical forecast."), "proj") +
    ex("chart:simA") + ex("method:formula") + "</div>";

  var tgt = state.sim.target === null || state.sim.target === undefined ? Math.round((base + rate * (horizon - by)) / 100) * 100 : state.sim.target;
  var need = (tgt - base) / (horizon - by);
  h += '<div class="card"><h3>' + t("بالعكس: إيه المعدل المطلوب للوصول لهدف؟", "In reverse: what rate reaches a target?") + "</h3>" +
    '<div class="controls"><div class="ctl-row"><div class="fld"><label for="simTarget">' + t("الهدف سنة " + horizon + " (دراسة)", "Target in " + horizon + " (studies)") +
    '</label><input id="simTarget" type="number" step="50" value="' + tgt + '" style="width:140px"></div></div></div>' +
    figs([[t("الهدف", "Target"), n(tgt), t("دراسة", "studies"), horizon + "", "sim.target", tgt],
          [t("المعدل المطلوب", "Required rate"), f(need, 1), t("دراسة/سنة", "studies/yr"), "computed", "sim.need", need],
          [t("المعدل في الخانة", "Rate in the box"), f(rate, 1), t("دراسة/سنة", "studies/yr"), "chosen", "sim.rate2", rate]]) +
    concl(t("لو الهدف " + n(tgt) + " دراسة سنة " + horizon + "، فاللازم " + f(need, 1) + " دراسة كل سنة، مقابل " + f(rate, 1) + " في الخانة. الرقم حساب رياضي، ومش معناه إن المعدل ده ممكن أو مستدام.",
      "If the target is " + n(tgt) + " studies in " + horizon + ", the catalogue needs " + f(need, 1) + " studies a year, against " + f(rate, 1) + " in the box. The number is arithmetic; it does not mean that rate is achievable or sustainable.")) + "</div>";

  var share0 = TOT.lic / TOT.n * 100, lr = state.sim.licRate / 100, lh = 2035, lT = state.sim.licTarget;
  var lp = [];
  for (var k = 0; k <= lh - YMAX; k++) lp.push([YMAX + k, share0 * Math.pow(1 + lr, k)]);
  var endShare = lp[lp.length - 1][1];
  h += '<div class="card"><h3>' + t("ب) نسبة البيانات المرخّصة إلى الأمام", "B) The licensed-data share forward") + "</h3>" +
    '<p class="lede">' + t("نسبة الدراسات اللي فيها ملفات بيانات مرخّصة " + p(share0) + " (" + n(TOT.lic) + " من " + n(TOT.n) + "). النمو هنا مركّب، وده افتراض تختاره.",
      "The share of studies with licensed data files is " + p(share0) + " (" + n(TOT.lic) + " of " + n(TOT.n) + "). Growth here is compound, and it is an assumption you choose.") + "</p>" +
    '<div class="controls"><div class="ctl-row">' +
    '<div class="fld"><label for="licRate">' + t("نمو النسبة في السنة %", "Share growth per year %") + '</label><input id="licRate" type="number" step="0.5" min="0" value="' + (state.sim.licRate) + '" style="width:110px"></div>' +
    '<div class="fld"><label for="licTarget">' + t("هدف النسبة %", "Target share %") + '</label><input id="licTarget" type="number" step="1" min="1" value="' + lT + '" style="width:100px"></div>' +
    "</div></div>" +
    svgLine([{ label: t("نسبة مرخّصة", "licensed share"), color: COLORS[3], pts: lp, dash: true }], { y0: YMAX, y1: lh, dec: 2, aria: t("نسبة البيانات المرخّصة", "licensed share") }) +
    formula("share(t) = share(" + YMAX + ") × (1 + r)^(t − " + YMAX + ")\nshare(" + YMAX + ") = " + f(share0, 3) + "%\nr = " + f(lr * 100, 2) + "% per year\nshare(" + lh + ") = " + f(endShare, 2) + "%");
  var yrsToTarget = lr > 0 ? Math.log((lT / share0)) / Math.log(1 + lr) : null;
  h += figs([[t("النسبة سنة " + YMAX, "Share in " + YMAX), p(share0, 2), "", "measured", "lic.share0", share0],
             [t("النسبة سنة " + lh, "Share in " + lh), p(endShare, 2), "", "projection", "lic.proj", endShare],
             [t("سنين للوصول لـ" + lT + "%", "Years to reach " + lT + "%"), yrsToTarget === null || !isFinite(yrsToTarget) ? "—" : f(yrsToTarget, 1),
              yrsToTarget === null ? "" : t("سنة", "years"), "computed", "lic.years", yrsToTarget]]) +
    concl(t("بنمو " + f(lr * 100, 2) + "% في السنة، النسبة توصل " + p(endShare, 2) + " سنة " + lh + "، وتحتاج " +
      (yrsToTarget === null || !isFinite(yrsToTarget) ? "—" : f(yrsToTarget, 1)) + " سنة للوصول لـ" + lT + "%. النسبة صغيرة فالنمو المركّب عليها بطيء في البداية.",
      "At " + f(lr * 100, 2) + "% a year the share reaches " + p(endShare, 2) + " in " + lh + ", and needs " +
      (yrsToTarget === null || !isFinite(yrsToTarget) ? "—" : f(yrsToTarget, 1)) + " years to reach " + lT + "%. The base is small, so compound growth on it is slow at first.")) +
    note(t("<b>افتراض:</b> النمو المركّب هنا حساب فقط؛ مفيش في الكتالوج وعد بمعدل نمو، ومفيش سلسلة سنوية لنسبة المرخّص تسمح بتقدير معدل تاريخي موثوق.",
           "<b>Assumption:</b> the compound growth here is arithmetic only; the catalogue promises no growth rate, and it has no annual series of the licensed share that would support a reliable historical rate."), "proj") +
    ex("chart:simB") + '<div class="ctl-notes"><button type="button" class="dl" data-csv="sim">' + t("تنزيل الإسقاطين CSV", "Download both projections CSV") + "</button></div></div>";
  return h;
}
