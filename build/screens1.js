/* ============================================================================
   Shell + overview + series
   ========================================================================== */
var TABS = [
 { id: "overview", ar: "نظرة عامة", en: "Overview" },
 { id: "series", ar: "السلاسل الزمنية", en: "Series" },
 { id: "compare", ar: "مقارنة المجموعات", en: "Collection comparison" },
 { id: "simulate", ar: "محاكاة", en: "Simulation" },
 { id: "analyses", ar: "التحليلات", en: "Analyses" },
 { id: "sources", ar: "المصادر والمنهج", en: "Sources & method" }
];
var MEASURES = [
 { id: "studies", ar: "عدد الدراسات", en: "Studies" },
 { id: "files", ar: "عدد ملفات الوثائق", en: "Documentation files" },
 { id: "views", ar: "مجموع المشاهدات", en: "Total views" },
 { id: "lic", ar: "دراسات ببيانات مرخّصة", en: "Licensed studies" },
 { id: "en", ar: "دراسات بعنوان إنجليزي", en: "Studies with an English title" },
 { id: "tbl", ar: "دراسات فيها ملف جدول", en: "Studies with a spreadsheet" }
];
var state = {
  screen: "overview", measure: "studies", from: 2000, coll: -1,
  metric: "n", topn: 12, anaQ: "", jump: null,
  sim: { horizon: 2035, rate: null, target: null, licRate: 0.05, licTarget: 10 }
};
function setHash() {
  var h = "#" + state.screen;
  if (state.screen === "series") h += "/" + state.measure;
  try { history.replaceState(null, "", h); } catch (e) {}
}
function readHash() {
  var h = (location.hash || "").replace(/^#/, "");
  if (!h) return;
  var parts = h.split("/");
  if (parts[0] === "a" && parts[1]) { state.screen = "analyses"; state.jump = Number(parts[1]); return; }
  for (var i = 0; i < TABS.length; i++) if (TABS[i].id === parts[0]) state.screen = parts[0];
  if (parts[1]) for (var j = 0; j < MEASURES.length; j++) if (MEASURES[j].id === parts[1]) state.measure = parts[1];
}
function mname(id) { for (var i = 0; i < MEASURES.length; i++) if (MEASURES[i].id === id) return t(MEASURES[i].ar, MEASURES[i].en); return ""; }
function mval(s, m) {
  if (m === "studies") return 1;
  if (m === "files") return s.nf || 0;
  if (m === "views") return s.vw || 0;
  if (m === "lic") return s.lic;
  if (m === "en") return s.te ? 1 : 0;
  if (m === "tbl") return s.tbl;
  return 1;
}
function renderTabs() {
  var box = el("tabs"); if (!box) return;
  box.innerHTML = TABS.map(function (x) {
    return '<button type="button" role="tab" id="tab-' + x.id + '" data-tab="' + x.id + '" aria-selected="' +
      (state.screen === x.id ? "true" : "false") + '">' + esc(t(x.ar, x.en)) + "</button>";
  }).join("");
}
function renderHead() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = isAr() ? "rtl" : "ltr";
  document.title = t("كتالوج تعداد مصر — الكتالوج المركزي للبيانات (CAPMAS)", "Egypt's census catalogue — CAPMAS Central Data Catalog");
  var ti = el("appTitle"); if (ti) ti.textContent = t("كتالوج تعداد مصر", "Egypt's census catalogue");
  var sub = el("appSub");
  if (sub) sub.textContent = t("الجهاز المركزي للتعبئة العامة والإحصاء · " + n(TOT.n) + " دراسة · لقطة " + SNAP,
                               "CAPMAS Central Data Catalog · " + n(TOT.n) + " studies · snapshot " + SNAP);
  var lbl = el("lblDefault"); if (lbl) lbl.textContent = t("اللغة الافتراضية", "Default language");
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.setAttribute("aria-pressed", b.getAttribute("data-lang") === LANG ? "true" : "false");
  });
  var dl = document.querySelector("[data-deflang]"); if (dl) dl.value = DEFLANG;
}
function setLang(l) { LANG = l === "en" ? "en" : "ar"; lsSet("cap.lang", LANG); render(); }
function setDefLang(l) { DEFLANG = l === "en" ? "en" : "ar"; lsSet("cap.deflang", DEFLANG); setLang(DEFLANG); }
function renderFoot() {
  var f = el("foot"); if (!f) return;
  f.innerHTML = '<div class="foot-in">' + t(
    "المصدر: الجهاز المركزي للتعبئة العامة والإحصاء — الكتالوج المركزي للبيانات، لقطة " + SNAP + ". البرنامج يعمل بالكامل بدون إنترنت من بيانات مخزّنة داخله. كل رقم يحمل اسم مقياسه وسنته، والسنوات الناقصة تبقى فراغاً ولا تُقدَّر.",
    "Source: CAPMAS — Central Data Catalog, snapshot " + SNAP + ". The app runs fully offline from data stored inside it. Every figure names its measure and its year, and missing years stay gaps rather than estimates.") + "</div>";
}
/* vertical column chart */
function svgCols(items, opts) {
  opts = opts || {};
  var W = 900, H = 300, ml = 52, mr = 12, mt = 12, mb = 30;
  var hi = 0; items.forEach(function (it) { hi = Math.max(hi, it.v); }); hi = hi || 1;
  var bw = (W - ml - mr) / items.length;
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  niceTicks(0, hi, 4).forEach(function (v) {
    var y = mt + (1 - v / hi) * (H - mt - mb);
    s += '<line x1="' + ml + '" y1="' + y + '" x2="' + (W - mr) + '" y2="' + y + '" stroke="#e4e9ec"/>' +
      '<text x="' + (ml - 8) + '" y="' + (y + 4) + '" text-anchor="end" font-size="11" fill="#5a6a76">' + n(v) + "</text>";
  });
  items.forEach(function (it, i) {
    var h = (it.v / hi) * (H - mt - mb), x = ml + i * bw;
    if (it.v > 0) s += '<rect x="' + (x + 1).toFixed(1) + '" y="' + (H - mb - h).toFixed(1) + '" width="' + Math.max(1, bw - 2).toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + (it.color || COLORS[0]) + '"><title>' + it.label + ": " + n(it.v) + "</title></rect>";
    if (i % opts.labelEvery === 0 || i === items.length - 1) s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - 9) + '" text-anchor="middle" font-size="10.5" fill="#5a6a76">' + it.label + "</text>";
  });
  return s + "</svg>";
}
/* ---------------- overview ---------------- */
function kpi(label, value, unit, provTxt) {
  return '<div class="card kpi"><div class="n">' + label + '</div><div class="v">' + value +
    (unit ? '<span class="u">' + unit + "</span>" : "") + "</div>" + (provTxt ? '<div class="prov">' + provTxt + "</div>" : "") + "</div>";
}
function decadeRows() {
  var decs = {};
  S.forEach(function (s) { if (!s.y) return; var d = Math.floor(s.y / 10) * 10; (decs[d] = decs[d] || []).push(s); });
  return Object.keys(decs).map(Number).sort(function (a, b) { return a - b; }).map(function (d) {
    var arr = decs[d];
    return { d: d, n: arr.length, colls: {}, lic: sum(arr, function (s) { return s.lic; }), en: sum(arr, function (s) { return s.te ? 1 : 0; }),
             medv: median(arr.map(function (s) { return s.vw; }).filter(function (v) { return v !== null && v !== undefined; })),
             files: sum(arr, function (s) { return s.nf || 0; }) };
  });
}
function overviewFacts() {
  var rows = decadeRows();
  var big = rows.slice().sort(function (a, b) { return b.n - a.n; })[0];
  var peak = yearSpan().map(function (y) { return { y: y, n: ycount(y) }; }).sort(function (a, b) { return b.n - a.n; })[0];
  var out = [];
  out.push(t("الكتالوج فيه " + n(TOT.n) + " دراسة موثّقة في " + n(TOT.colls) + " مجموعة موضوعية، من سنة " + YMIN + " لسنة " + YMAX + ".",
             "The catalogue holds " + n(TOT.n) + " documented studies in " + n(TOT.colls) + " subject collections, spanning " + YMIN + " to " + YMAX + "."));
  if (big) out.push(t("عقد " + big.d + " لوحده فيه " + n(big.n) + " دراسة، يعني " + p(big.n / TOT.n * 100) + " من الكتالوج كله؛ وأكثر سنة غزيرة هي " + peak.y + " بـ" + n(peak.n) + " دراسة.",
             "The " + big.d + "s alone hold " + n(big.n) + " studies, " + p(big.n / TOT.n * 100) + " of the whole catalogue; the busiest single year is " + peak.y + " with " + n(peak.n) + " studies."));
  out.push(t("البيانات الفعلية نادرة: " + n(TOT.lic) + " دراسة فقط (" + p(TOT.lic / TOT.n * 100) + ") عندها ملفات بيانات بموجب ترخيص، و" + n(TOT.tbl) + " دراسة فيها ملف جدول (Excel أو CSV).",
             "Actual data are rare: only " + n(TOT.lic) + " studies (" + p(TOT.lic / TOT.n * 100) + ") offer licensed data files, and " + n(TOT.tbl) + " studies attach a spreadsheet (Excel or CSV)."));
  out.push(t("الوثائق نفسها متاحة: " + n(TOT.files) + " ملف مرفق بحجم " + f(TOT.mb / 1024, 1) + " جيجابايت، و" + n(TOT.pdf) + " دراسة فيها ملف PDF (" + p(TOT.pdf / TOT.n * 100) + ").",
             "The documents themselves are available: " + n(TOT.files) + " attached files totalling " + f(TOT.mb / 1024, 1) + " GB, and " + n(TOT.pdf) + " studies carry a PDF (" + p(TOT.pdf / TOT.n * 100) + ")."));
  out.push(t(n(TOT.en) + " دراسة (" + p(TOT.en / TOT.n * 100) + ") لها عنوان إنجليزي في الكتالوج الإنجليزي؛ الباقي عنوانه عربي فقط.",
             n(TOT.en) + " studies (" + p(TOT.en / TOT.n * 100) + ") have an English title in the English edition; the rest carry an Arabic title only."));
  return out;
}
function viewOverview() {
  var h = "<h2>" + t("الكتالوج في أرقام", "The catalogue in numbers") + "</h2>" +
    '<p class="lede">' + t("كل رقم هنا محسوب من سجلات الكتالوج المركزي للبيانات بالجهاز المركزي للتعبئة العامة والإحصاء، لقطة " + SNAP + ". تحت كل رقم اسم مقياسه ومصدره.",
      "Every figure here is computed from the records of CAPMAS's Central Data Catalog, snapshot " + SNAP + ". Under each number sits its measure and its source.") + "</p>" + ex("screen:overview");
  h += '<div class="grid g4">' +
    kpi(t("دراسة موثّقة", "Documented studies"), n(TOT.n), "", srcLine()) +
    kpi(t("مجموعة موضوعية", "Subject collections"), n(TOT.colls), "", t("سجلات الكتالوج · " + SNAP, "catalogue records · " + SNAP)) +
    kpi(t("المدى الزمني", "Year span"), YMIN + "–" + YMAX, "", t("سنة الدراسة كما يسجّلها الكتالوج", "study year as the catalogue records it")) +
    kpi(t("دراسات ببيانات مرخّصة", "Studies with licensed data"), n(TOT.lic), "(" + p(TOT.lic / TOT.n * 100) + ")", t("حقل النفاذ في كل سجل", "access field of each record")) +
    kpi(t("دراسات فيها PDF", "Studies with a PDF"), n(TOT.pdf), "(" + p(TOT.pdf / TOT.n * 100) + ")", t("ملفات صفحة كل دراسة", "files listed on each study page")) +
    kpi(t("ملف وثيقة", "Documentation files"), n(TOT.files), "", t("مجموع الملفات المرفقة", "sum of attached files")) +
    kpi(t("حجم الوثائق", "Volume of documents"), f(TOT.mb / 1024, 1), t("جيجابايت", "GB"), t("مجموع أحجام الملفات المعلنة", "sum of declared file sizes")) +
    kpi(t("مشاهدة مسجّلة", "Recorded views"), f(TOT.views / 1e6, 1) + "M", "", t("عدّاد المشاهدات في الكتالوج", "the catalogue's own view counter")) +
    "</div>" + ex("kpi:cards");
  var items = overviewFacts();
  h += '<div class="card"><h3>' + t("خمس جمل محسوبة من السجلات", "Five sentences computed from the records") + "</h3><ul class=\"plain\">" +
    items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
    cap(t("كل جملة محسوبة من السجلات المخزّنة في الملف؛ مفيش استنتاج عن أسباب، ومفيش مقارنة بدول أخرى لأن الكتالوج كله عن مصر.",
          "Each sentence is computed from the records stored in the file; none infers a cause, and none compares with other countries because the catalogue covers Egypt only.")) + "</div>";

  var items2 = yearSpan().map(function (y) { return { label: String(y), v: ycount(y) }; });
  h += '<div class="card"><h3>' + t("عدد الدراسات في كل سنة", "Studies per year") + "</h3>" +
    svgCols(items2, { labelEvery: 5, aria: t("دراسات في السنة", "studies per year") }) +
    cap(t("سنة الدراسة كما يسجّلها الكتالوج، " + YMIN + "–" + YMAX + ". العمود الغائب يعني سنة بلا أي دراسة مسجّلة، وليست صفراً مقدَّراً.",
          "Study year as the catalogue records it, " + YMIN + "–" + YMAX + ". A missing bar is a year with no study recorded, not an estimated zero.")) +
    ex("chart:years") + "</div>";

  var rows = decadeRows().map(function (r) {
    return [String(r.d) + "s", { html: n(r.n), cls: "num" }, { html: p(r.n / TOT.n * 100), cls: "num" },
      { html: n(r.lic), cls: "num" }, { html: n(r.en), cls: "num" }, { html: n(r.medv), cls: "num" }];
  });
  h += '<div class="card"><h3>' + t("نفس الأرقام على عقود", "The same counts by decade") + "</h3>" +
    tbl([t("العقد", "Decade"), t("دراسات", "Studies"), t("الحصة", "Share"), t("بيانات مرخّصة", "Licensed"), t("عنوان إنجليزي", "English title"), t("وسيط المشاهدات", "Median views")], rows) +
    cap(t("محسوب من سجلات الكتالوج. «الحصة» من إجمالي " + n(TOT.n) + " دراسة.", "Computed from the catalogue records. Share is of the " + n(TOT.n) + " studies in total.")) +
    ex("table:decades") + '<div class="ctl-notes">' + ex("ctl:export") +
    '<button type="button" class="dl" data-csv="overview">' + t("تنزيل جدول العقود CSV", "Download the decade table CSV") + "</button></div></div>";

  var top = CSTATS.slice().sort(function (a, b) { return b.n - a.n; }).slice(0, 12);
  h += '<div class="card"><h3>' + t("أكبر 12 مجموعة", "The twelve largest collections") + "</h3>" +
    tbl([t("المجموعة", "Collection"), t("دراسات", "Studies"), t("السنوات", "Years"), t("مرخّصة", "Licensed"), t("إنجليزي", "English"), t("وسيط المشاهدات", "Median views")],
      top.map(function (c) {
        return [esc(cname(c.i)) + '<div class="mini">' + n(c.n) + " " + t("دراسة", "studies") + "</div>", { html: n(c.n), cls: "num" },
          { html: (c.y0 || "—") + "–" + (c.y1 || "—"), cls: "num" }, { html: n(c.lic), cls: "num" }, { html: n(c.en), cls: "num" }, { html: n(c.medv), cls: "num" }];
      })) +
    cap(t("محسوب لكل مجموعة من سجلاتها. المجموعات الـ68 كلها في شاشة المقارنة.",
          "Computed for each collection from its own records. All 68 collections are on the comparison screen.")) +
    ex("table:colls") + "</div>";
  return h;
}
/* ---------------- series ---------------- */
function seriesData() {
  var m = state.measure, from = state.from;
  var out = [];
  for (var y = from; y <= YMAX; y++) {
    var arr = S.filter(function (s) { return s.y === y && (state.coll < 0 || s.ci === state.coll); });
    out.push([y, arr.length ? sum(arr, function (s) { return mval(s, m); }) : null]);
  }
  return out;
}
function viewSeries() {
  var m = state.measure, pts = seriesData(), from = state.from;
  var known = pts.filter(function (p) { return p[1] !== null; });
  var total = sum(known, function (p) { return p[1]; });
  var h = "<h2>" + t("السلاسل الزمنية", "Time series") + "</h2>" +
    '<p class="lede">' + t("اختر مقياساً وسنة بداية ومجموعة، وشوف القيمة سنة بسنة. السنة اللي مفيش فيها أي سجل تفضل فراغاً مسمّى.",
      "Pick a measure, a start year and a collection, and see the value year by year. A year with no record stays a named gap.") + "</p>" + ex("screen:series");
  h += '<div class="card"><div class="controls">' +
    '<div class="ctl-h"><span class="ctl-i">▦</span>' + t("اختيارات هذا الرسم", "This chart's settings") + "</div>" +
    '<div class="ctl-row">' +
    '<div class="fld"><label for="mSel">' + t("المقياس", "Measure") + '</label><select id="mSel">' +
    MEASURES.map(function (x) { return '<option value="' + x.id + '"' + (x.id === m ? " selected" : "") + ">" + esc(t(x.ar, x.en)) + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label for="fSel">' + t("من سنة", "From year") + '</label><select id="fSel">' +
    [1967, 1980, 1990, 2000, 2005, 2010, 2015, 2018, 2020, 2022, 2024].map(function (y) { return '<option value="' + y + '"' + (y === from ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label for="cSel">' + t("المجموعة", "Collection") + '</label><select id="cSel">' +
    '<option value="-1"' + (state.coll < 0 ? " selected" : "") + ">" + t("كل المجموعات", "All collections") + "</option>" +
    COLLS.map(function (c, i) { return '<option value="' + i + '"' + (state.coll === i ? " selected" : "") + ">" + esc(cname(i)) + " (" + n(c.n) + ")</option>"; }).join("") + "</select></div>" +
    "</div>" +
    '<div class="ctl-notes">' + ex("ctl:measure") + ex("ctl:year") + ex("ctl:collection") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + esc(mname(m)) + " · " + (state.coll < 0 ? t("كل المجموعات", "all collections") : esc(cname(state.coll))) + " · " + from + "–" + YMAX + " · " + srcLine() + "</span></div>" +
    legend([{ label: mname(m), color: COLORS[0] }]) +
    svgLine([{ label: mname(m), color: COLORS[0], pts: pts }], { y0: from, y1: YMAX, dec: 0, aria: mname(m) }) +
    cap(t("المقياس: " + mname(m) + "، " + from + "–" + YMAX + ". النقط هي السنوات اللي فيها سجل فقط؛ الخط يقف عند السنة الناقصة ويكمل بعدها.",
          "Measure: " + mname(m) + ", " + from + "–" + YMAX + ". Dots are years with a record only; the line stops at a missing year and resumes after it.")) +
    ex("chart:series") + "</div>";
  var rows = pts.map(function (q) {
    return [String(q[0]), q[1] === null ? { html: "—", cls: "miss" } : { html: n(q[1]), cls: "num" }];
  });
  h += '<div class="card"><h3>' + t("نفس الأرقام في جدول", "The same numbers in a table") + "</h3>" +
    tbl([t("السنة", "Year"), esc(mname(m))], rows) + ex("table:series");
  var gaps = pts.filter(function (q) { return q[1] === null; }).map(function (q) { return q[0]; });
  h += note(gaps.length
    ? t("<b>سنوات بلا أي سجل (لم تُملأ ولم تُقدَّر):</b> " + gaps.join("، "), "<b>Years with no record at all (not filled, not estimated):</b> " + gaps.join(", "))
    : t("كل سنة في المدى المختار فيها سجل واحد على الأقل.", "Every year in the chosen range has at least one record.")) + ex("method:gaps");
  h += cap(t("مجموع القيم المعروضة في المدى: " + n(total) + ".", "Sum of the values shown in the range: " + n(total) + ".")) +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="series">' + t("تنزيل هذه السلسلة CSV", "Download this series CSV") + "</button></div></div>";
  return h;
}
