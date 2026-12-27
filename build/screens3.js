/* ============================================================================
   Analyses shell, sources screen, CSV, wiring, self-test
   ========================================================================== */
var SECS = [], ANA = [];
function sec(id, ar, en) { SECS.push({ id: id, ar: ar, en: en }); }
function ana(o) { o.n = ANA.length + 1; ANA.push(o); return o; }
function secName(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i].id === id) return t(SECS[i].ar, SECS[i].en); return ""; }
/*__ANALYSES__*/
function anaBody(a) {
  var r = a.run(), h = r.html || "";
  if (r.f) h += formula(r.f);
  if (r.as) h += cap("<b>" + t("الافتراض", "Assumption") + ":</b> " + r.as);
  if (r.cn) h += concl(r.cn);
  return h;
}
function anaExplain(a) {
  var e = a.ex; if (!e) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" +
      (e.where ? t(e.where[0], e.where[1] || e.where[0]) : srcLine()) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
function anaCard(a) {
  var lbl = t("نسخ رابط التحليل ", "Copy link to analysis ");
  return '<section class="ana" id="a' + a.n + '" data-n="' + a.n + '" data-sec="' + a.sec + '">' +
    '<div class="ana-h"><span class="ana-n" aria-hidden="true">' + a.n + "</span>" +
    '<div class="ana-ht"><h4 class="ana-t">' + esc(t(a.t[0], a.t[1])) + "</h4>" +
    '<div class="ana-s">' + esc(t(a.s[0], a.s[1])) + "</div></div>" +
    '<button type="button" class="ana-link" data-copy="' + a.n + '" title="' + esc(lbl + a.n) + '" aria-label="' + esc(lbl + a.n) + '">' + t("رابط", "Link") + "</button></div>" +
    '<div class="ana-b">' + anaBody(a) + "</div>" + anaExplain(a) + "</section>";
}
function normQ(s) {
  return String(s || "").toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/\s+/g, " ").trim();
}
function viewAnalyses() {
  var h = "<h2>" + t("التحليلات المرقّمة", "Numbered analyses") + "</h2>" +
    '<p class="lede">' + t("كل تحليل يحسب أرقامه من السجلات المخزّنة، ويعرض المعادلة والافتراض والخلاصة. مفيش استنتاج عن أسباب.",
      "Each analysis computes its figures from the stored records and shows the formula, the assumption and the conclusion. None of them infers causes.") + "</p>" + ex("screen:analyses");
  h += '<div class="card"><div class="controls"><div class="ctl-row"><div class="fld" style="flex:1 1 320px">' +
    '<label for="anaQ">' + t("ابحث في التحليلات", "Search the analyses") + "</label>" +
    '<input id="anaQ" type="search" value="' + esc(state.anaQ) + '" placeholder="' + esc(t("مثال: مرخّص، مشاهدات، 2015", "e.g. licensed, views, 2015")) + '" style="width:100%"></div></div>' +
    '<div class="ctl-notes">' + ex("ctl:export") + "</div></div>";
  h += '<div class="toc">';
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="toc-s"><div class="toc-h">' + esc(t(s.ar, s.en)) + " · " + list.length + '</div><div class="toc-l">' +
      list.map(function (a) { return '<a href="#a' + a.n + '" data-goto="' + a.n + '"><span class="toc-n">' + a.n + "</span>" + esc(t(a.t[0], a.t[1])) + "</a>"; }).join("") +
      "</div></div>";
  });
  h += "</div></div>";
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="sec-h" id="sec-' + s.id + '"><h3>' + esc(t(s.ar, s.en)) + "</h3><span><bdi>" + list[0].n + "–" + list[list.length - 1].n + "</bdi></span></div>";
    list.forEach(function (a) { a._q = normQ([a.n, a.t[0], a.t[1], a.s[0], a.s[1]].join(" ")); h += anaCard(a); });
  });
  return h;
}
function applyAnaFilter() {
  var q = normQ(state.anaQ);
  ANA.forEach(function (a) {
    var card = el("a" + a.n); if (!card) return;
    card.style.display = (!q || (a._q && a._q.indexOf(q) >= 0)) ? "" : "none";
  });
  document.querySelectorAll(".sec-h").forEach(function (sh) {
    var nx = sh.nextElementSibling, any = false;
    while (nx && nx.classList && nx.classList.contains("ana")) { if (nx.style.display !== "none") any = true; nx = nx.nextElementSibling; }
    sh.style.display = any ? "" : "none";
  });
}
/* ---------------- sources & method ---------------- */
function viewSources() {
  var h = "<h2>" + t("المصادر والمنهج", "Sources and method") + "</h2>" +
    '<p class="lede">' + t("مين نشر البيانات، تحت أي شروط، وإزاي اتسحبت بالظبط، وإيه اللي الكتالوج مش بيقوله.",
      "Who published the data, under what terms, exactly how it was downloaded, and what the catalogue does not say.") + "</p>" + ex("screen:sources");
  h += '<div class="card"><h3>' + t("المصدر", "The source") + "</h3>" +
    '<ul class="assump">' +
    '<li><span class="k">' + t("الناشر", "Publisher") + '</span><span class="val">' + esc(t(META.publisher_ar, META.publisher_en)) + "</span></li>" +
    '<li><span class="k">' + t("البوابة", "Portal") + '</span><span class="val"><a href="' + esc(META.portal) + '" target="_blank" rel="noopener">' + esc(META.portal) + "</a></span></li>" +
    '<li><span class="k">' + t("صفحة القائمة (عربي)", "Listing page (Arabic)") + '</span><span class="val"><a href="' + esc(META.listing_ar) + '" target="_blank" rel="noopener">' + esc(META.listing_ar) + "</a></span></li>" +
    '<li><span class="k">' + t("صفحة القائمة (إنجليزي)", "Listing page (English)") + '</span><span class="val"><a href="' + esc(META.listing_en) + '" target="_blank" rel="noopener">' + esc(META.listing_en) + "</a></span></li>" +
    '<li><span class="k">' + t("سجلات القراءة", "Records read") + '</span><span class="val">' + n(META.records_ar) + " " + t("عربي", "Arabic") + " · " + n(META.records_en) + " " + t("إنجليزي", "English") + "</span></li>" +
    '<li><span class="k">' + t("تاريخ السحب", "Downloaded") + '</span><span class="val">' + esc(SNAP) + "</span></li>" +
    '<li><span class="k">' + t("حجم اللقطة", "Snapshot") + '</span><span class="val">' + n(TOT.n) + " " + t("دراسة · ", "studies · ") + n(TOT.files) + " " + t("ملف · ", "files · ") + f(TOT.mb / 1024, 1) + " GB</span></li>" +
    "</ul>" + ex("method:source") + "</div>";
  h += '<div class="card"><h3>' + t("الترخيص وشرط الاقتباس", "Licence and citation") + "</h3>" +
    '<div class="two"><div><h4>' + t("بالعربي", "Arabic") + "</h4><p class=\"tiny\">" + esc(META.licence_ar) + "</p></div>" +
    '<div><h4>' + t("بالإنجليزية", "English") + "</h4><p class=\"tiny\">" + esc(META.licence_en) + "</p></div></div>" +
    '<ul class="assump">' +
    '<li><span class="k">' + t("صفحة الشروط", "Terms page") + '</span><span class="val"><a href="' + esc(META.licence_url) + '" target="_blank" rel="noopener">' + esc(META.licence_url) + "</a></span></li>" +
    '<li><span class="k">' + t("القانون المنظّم", "Governing law") + '</span><span class="val">' + esc(META.law) + "</span></li>" +
    '<li><span class="k">' + t("الاستخدام التجاري", "Commercial use") + '</span><span class="val">' + t("محظور بدون موافقة الجهاز", "prohibited without CAPMAS permission") + "</span></li>" +
    "</ul>" + ex("method:licence") +
    note(t("الاستخدام هنا شخصي وغير تجاري، والمصدر مذكور في كل شاشة وفي كل ملف CSV. أي تعديل أو تحليل في هذا البرنامج لا يُنسب إلى الجهاز.",
           "Use here is personal and non-commercial, and the source is named on every screen and in every CSV. No modification or analysis in this app is attributed to CAPMAS.")) + "</div>";
  h += '<div class="card"><h3>' + t("حالة النفاذ إلى البيانات", "Data access status") + "</h3>" +
    "<p>" + esc(t(META.access_ar, META.access_en)) + "</p>" +
    figs([[t("بيانات مرخّصة", "Licensed data files"), n(TOT.lic), t("دراسة", "studies"), "access field", "acc.lic", TOT.lic],
          [t("بيانات غير متوفرة", "Data not available"), n(TOT.n - TOT.lic), t("دراسة", "studies"), "access field", "acc.none", TOT.n - TOT.lic],
          [t("نسبة المتاح", "Share available"), p(TOT.lic / TOT.n * 100), "", "computed", "acc.share", TOT.lic / TOT.n * 100]]) +
    ex("method:access") + "</div>";
  h += '<div class="card"><h3>' + t("إزاي اتسحبت البيانات", "How the data were collected") + "</h3>" +
    "<p>" + t("القائمة العامة للكتالوج اتقرأت صفحة صفحة (100 سجل في الصفحة): 16 صفحة للعربية و7 للإنجليزية. وبعدين صفحة كل دراسة اتقرأت لسحب الملفات المرفقة وأحجامها (1,577 صفحة عربية و614 إنجليزية). مفيش أي طلب شبكة وقت التشغيل.",
      "The catalogue's public listing was read page by page (100 records per page): 16 pages in Arabic and 7 in English. Each study's page was then read to collect its attached files and sizes (1,577 Arabic pages, 614 English pages). There is no network request at run time.") + "</p>" +
    formula("GET " + META.listing_ar + "&page={1..16}\nGET " + META.listing_en + "&page={1..7}\nGET " + META.study_ar.replace("{id}", "{id}") + "   (one per study)\nGET " + META.study_en.replace("{id}", "{id}") + "   (one per study)") +
    cap(t("العناوين مكتوبة بالحرف كما استُخدمت. أي رقم في البرنامج تقدر ترجع لسجل دراسته من نفس الصفحات.",
          "The addresses are written literally as used. Any figure in the app can be traced back to the study record it comes from.")) + ex("method:method") + "</div>";
  h += '<div class="card"><h3>' + t("حدود لازم تعرفها", "Limits you should know") + "</h3><ul class=\"plain\">" +
    "<li>" + t("<b>الكتالوج بيانات وصفية، مش بيانات:</b> الأرقام الإحصائية نفسها جوّه ملفات PDF، والبرنامج بيحلّل الكتالوج (كام دراسة، إيه نوعها، إيه المتاح منها) مش بيستخرج أرقام التضخم أو السكان من جوّه الـPDF.",
               "<b>The catalogue is metadata, not data:</b> the statistics themselves sit inside PDFs; this app analyses the catalogue (how many studies, of what kind, what is available), not the inflation or population numbers inside the PDFs.") + "</li>" +
    "<li>" + t("<b>سنة الدراسة كما يسجّلها الكتالوج:</b> حقل «السنة» في السجل هو سنة الدراسة أو الإصدار كما كتبها الجهاز، ومش دايماً مطابق للسنة المكتوبة في العنوان (التحليل 42 بيعدّ الحالات دي).",
               "<b>Study year is the catalogue's own field:</b> the Year field is the study or release year as CAPMAS recorded it, and it does not always match the year written in the title (analysis 44 counts those cases).") + "</li>" +
    "<li>" + t("<b>مفيش مقارنة دولية:</b> كل سجلات الكتالوج عن مصر. أي مقارنة بين دول مش ممكنة من المصدر ده، والبرنامج مابيعملهاش.",
               "<b>No cross-country comparison:</b> every record in the catalogue is about Egypt. A comparison between countries is not possible from this source, and the app does not make one.") + "</li>" +
    "<li>" + t("<b>المشاهدات عدّاد موقع:</b> رقم «المشاهدات» هو عدّاد الصفحة في الكتالوج، ومش مقياس لاستخدام البيانات في البحث.",
               "<b>Views are a website counter:</b> the Views figure is the catalogue page's own counter, not a measure of research use.") + "</li>" +
    "<li>" + t("<b>حقول ناقصة:</b> " + n(TOT.noyear) + " دراسة بلا سنة، و" + n(TOT.n - 1266) + " دراسة بلا تاريخ إنشاء، و" + n(TOT.nodocs) + " دراسة بلا أي ملف مرفق.",
               "<b>Missing fields:</b> " + n(TOT.noyear) + " studies have no year, " + n(TOT.n - 1266) + " have no creation date, and " + n(TOT.nodocs) + " have no attached file.") + "</li>" +
    "<li>" + t("<b>مفيش سبب:</b> البرنامج بيوصف ويحسب، ومابيقولش إن حاجة سببت حاجة. ارتباط رقمين مش دليل.",
               "<b>No causes:</b> the app describes and computes; it does not say one thing caused another. Two numbers moving together is not evidence.") + "</li>" +
    "</ul>" + ex("method:limits") + "</div>";
  h += '<div class="card"><h3>' + t("تحقق بنفسك", "Check it yourself") + "</h3>" +
    "<p>" + t("أي دراسة في الكتالوج لها صفحة عامة: " + META.study_en.replace("{id}", "{id}") + " — بدّل {id} برقم الدراسة الموجود في جدول البيانات. وتقدر تنزّل كل السجلات من الزرار تحت.",
      "Every study has a public page: " + META.study_en.replace("{id}", "{id}") + " — replace {id} with the study number in the data table. You can download every record with the button below.") + "</p>" +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="sources">' + t("تنزيل كل السجلات CSV", "Download every record as CSV") + "</button></div></div>";
  return h;
}
/* ---------------- CSV ---------------- */
function csvRows(which) {
  var rows = [];
  if (which === "overview") {
    rows.push(["decade", "studies", "share_pct", "licensed", "english_titles", "median_views"]);
    decadeRows().forEach(function (r) { rows.push([r.d + "s", r.n, (r.n / TOT.n * 100).toFixed(2), r.lic, r.en, r.medv]); });
    return rows;
  }
  if (which === "series") {
    rows.push(["year", state.measure, "collection"]);
    seriesData().forEach(function (q) { rows.push([q[0], q[1] === null ? "" : q[1], state.coll < 0 ? "all" : COLLS[state.coll].en]); });
    return rows;
  }
  if (which === "compare") {
    rows.push(["collection_ar", "collection_en", "studies", "year_first", "year_last", "median_year", "licensed", "licensed_pct", "english_titles", "median_files", "median_views", "total_files"]);
    CSTATS.forEach(function (c) {
      rows.push([COLLS[c.i].ar, COLLS[c.i].en, c.n, c.y0, c.y1, c.med, c.lic, (c.n ? c.lic / c.n * 100 : "").toFixed ? (c.n ? c.lic / c.n * 100 : "").toFixed(2) : "", c.en, c.medf, c.medv, c.files]);
    });
    return rows;
  }
  if (which === "sim") {
    rows.push(["series", "year", "value", "kind"]);
    var by = baseYear();
    for (var y = Math.max(YMIN, 2000); y <= by; y++) rows.push(["catalogue_size", y, cumTo(y), "measured"]);
    var base = cumTo(by), rate = state.sim.rate || 0;
    for (var k = by; k <= state.sim.horizon; k++) rows.push(["catalogue_size", k, Math.round(base + rate * (k - by)), "projection"]);
    var share0 = TOT.lic / TOT.n * 100, lr = state.sim.licRate / 100;
    for (var j = 0; j <= 2035 - YMAX; j++) rows.push(["licensed_share_pct", YMAX + j, (share0 * Math.pow(1 + lr, j)).toFixed(3), j === 0 ? "measured" : "projection"]);
    return rows;
  }
  rows.push(["study_id", "reference_id", "title_ar", "title_en", "year", "year_end", "collection_ar", "collection_en", "producer", "last_modified_year", "views", "data_access", "files", "size_mb", "has_pdf", "has_spreadsheet", "has_archive", "created_year"]);
  S.forEach(function (s) {
    rows.push([s.id, s.ref, s.ta, s.te, s.y || "", s.y2 || "", COLLS[s.ci].ar, COLLS[s.ci].en, pname(s), s.moy || "", s.vw === null ? "" : s.vw,
      s.lic ? "licensed" : "not available", s.nf === null ? "" : s.nf, s.mb === null ? "" : s.mb, s.pdf, s.tbl, s.zip, s.cry || ""]);
  });
  return rows;
}
function view() {
  switch (state.screen) {
    case "series": return viewSeries();
    case "compare": return viewCompare();
    case "simulate": return viewSimulate();
    case "analyses": return viewAnalyses();
    case "sources": return viewSources();
    default: return viewOverview();
  }
}
var ERRORS = [];
window.addEventListener("error", function (e) { ERRORS.push(String(e.message || e.error || "error")); });
function render() {
  renderHead(); renderTabs();
  el("view").innerHTML = view();
  renderFoot();
  if (state.screen === "analyses") {
    applyAnaFilter();
    var q = el("anaQ");
    if (q) q.addEventListener("input", function () { state.anaQ = q.value; applyAnaFilter(); });
    if (state.jump) { var c = el("a" + state.jump); if (c) setTimeout(function () { c.scrollIntoView({ block: "start" }); }, 30); state.jump = null; }
  }
  setHash();
}
document.addEventListener("click", function (ev) {
  var b = ev.target.closest ? ev.target.closest("[data-tab],[data-lang],[data-csv],[data-goto],[data-copy]") : null;
  if (!b) return;
  if (b.hasAttribute("data-tab")) { state.screen = b.getAttribute("data-tab"); render(); window.scrollTo(0, 0); return; }
  if (b.hasAttribute("data-lang")) { setLang(b.getAttribute("data-lang")); return; }
  if (b.hasAttribute("data-csv")) {
    var w = b.getAttribute("data-csv");
    csvDownload("capmas-" + w + "-" + SNAP + ".csv", csvRows(w));
    return;
  }
  if (b.hasAttribute("data-goto")) { var c2 = el("a" + b.getAttribute("data-goto")); if (c2) c2.scrollIntoView({ block: "start" }); return; }
  if (b.hasAttribute("data-copy")) {
    var url = location.href.split("#")[0] + "#a" + b.getAttribute("data-copy");
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { toast(t("تم نسخ الرابط", "Link copied")); }, function () { toast(url); });
    else toast(url);
    return;
  }
});
document.addEventListener("change", function (ev) {
  var x = ev.target;
  if (x.id === "mSel") { state.measure = x.value; render(); return; }
  if (x.id === "fSel") { state.from = Number(x.value); render(); return; }
  if (x.id === "cSel") { state.coll = Number(x.value); render(); return; }
  if (x.id === "mtSel") { state.metric = x.value; render(); return; }
  if (x.id === "topSel") { state.topn = Number(x.value); render(); return; }
  if (x.id === "simRate") { state.sim.rate = Number(x.value); state.sim.target = null; render(); return; }
  if (x.id === "simHz") { state.sim.horizon = Number(x.value); state.sim.target = null; render(); return; }
  if (x.id === "simTarget") { state.sim.target = Number(x.value); render(); return; }
  if (x.id === "licRate") { state.sim.licRate = Number(x.value); render(); return; }
  if (x.id === "licTarget") { state.sim.licTarget = Number(x.value); render(); return; }
  if (x.hasAttribute("data-deflang")) { setDefLang(x.value); return; }
});
document.addEventListener("click", function (ev) {
  var b = ev.target.closest ? ev.target.closest("#simHist") : null;
  if (b) { state.sim.rate = Math.round(addRate([baseYear() - 4, baseYear() - 3, baseYear() - 2, baseYear() - 1, baseYear()]) * 10) / 10; render(); }
}, true);
window.addEventListener("hashchange", function () { readHash(); render(); });
function boot() {
  var m = /[?&]lang=(ar|en)/.exec(location.search);
  if (m) { LANG = m[1]; lsSet("cap.lang", LANG); }
  var dl = document.querySelector("[data-deflang]"); if (dl) dl.value = DEFLANG;
  document.querySelectorAll("[data-lang]").forEach(function (b) { b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); }); });
  if (dl) dl.addEventListener("change", function () { setDefLang(dl.value); });
  readHash(); render();
  if (/[?&]selftest=1/.test(location.search)) selfTest();
}
function selfTest() {
  var rep = { errors: [], steps: 0, langs: {}, fatal: null };
  try {
  ["ar", "en"].forEach(function (lg) {
    LANG = lg; render();
    var r = { screens: {}, analyses: 0, details: 0, charts: 0, tables: 0 };
    TABS.forEach(function (x) {
      state.screen = x.id; render();
      var v = el("view");
      r.screens[x.id] = { chars: (v.textContent || "").length, charts: v.querySelectorAll("svg.chart").length,
        tables: v.querySelectorAll("table").length, expl: v.querySelectorAll("details.explain").length };
      r.charts += v.querySelectorAll("svg.chart").length;
      r.tables += v.querySelectorAll("table").length;
      rep.steps++;
    });
    state.screen = "analyses"; render();
    ANA.forEach(function (a) {
      var card = el("a" + a.n);
      if (card && (card.textContent || "").length > 120) r.analyses++;
      if (card) r.details += card.querySelectorAll("details.explain").length;
    });
    document.querySelectorAll("details.explain").forEach(function (x) { x.open = true; rep.steps++; });
    var q = el("anaQ"); if (q) { q.value = "مرخّص"; q.dispatchEvent(new Event("input", { bubbles: true })); rep.steps++; }
    state.screen = "series"; state.measure = "studies"; render();
    MEASURES.forEach(function (mm) {
      var s = el("mSel"); if (s) { s.value = mm.id; s.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    });
    var fs = el("fSel"); if (fs) { fs.value = "2010"; fs.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var cs = el("cSel"); if (cs) { cs.value = "1"; cs.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    state.screen = "compare"; render();
    METRICS.forEach(function (mt) {
      var s = el("mtSel"); if (s) { s.value = mt.id; s.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    });
    var ts = el("topSel"); if (ts) { ts.value = "68"; ts.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    state.screen = "simulate"; render();
    var rr = el("simRate"); if (rr) { rr.value = "25"; rr.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var hz = el("simHz"); if (hz) { hz.value = "2040"; hz.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var hb = el("simHist"); if (hb) { hb.click(); rep.steps++; }
    var lr = el("licRate"); if (lr) { lr.value = "8"; lr.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    r.csv = ["overview", "series", "compare", "sim", "sources"].map(function (w) { return csvRows(w).length; }).join("/");
    rep.langs[lg] = r;
  });
  rep.errors = ERRORS.slice();
  rep.counts = { analyses: ANA.length, sections: SECS.length, studies: TOT.n, collections: TOT.colls };
  } catch (e) { rep.fatal = String(e && e.stack || e); }
  var pre = document.createElement("pre");
  pre.id = "selftest";
  pre.textContent = "SELFTEST " + JSON.stringify(rep);
  document.body.appendChild(pre);
  window.__SELFTEST__ = rep;
}
boot();
