/* Section 10 — attention (89–93) */
sec("attention", "الانتباه: المشاهدات", "Attention: views");
A("attention", ["المشاهدات لكل ملف وثيقة", "Views per documentation file"],
  ["إجمالي المشاهدات مقسوماً على عدد الملفات.", "Total views divided by the number of files."],
  ["بيقسم مجموع المشاهدات على مجموع الملفات.",
   "It divides total views by total files."],
  ["زي ما تحسب كام زائر لكل صفحة في موقع: الرقم بيقول كثافة الاهتمام لا حجمه.",
   "Like visitors per page on a site: the number shows the intensity of interest, not its volume."],
  ["عشان تعرف إذا كان الاهتمام أعلى من حجم المحتوى ولا متساوٍ معه.",
   "So you know whether attention is higher than the volume of content or level with it."],
  function () {
    var per = TOT.files ? TOT.views / TOT.files : null;
    var txt = "views per file = " + n(TOT.views) + " ÷ " + n(TOT.files) + " = " + n(per);
    return { html: figs([
        [t("مشاهدة لكل ملف", "Views per file"), n(per), "", "total views ÷ files", "vp.per", per],
        [t("إجمالي المشاهدات", "Total views"), f(TOT.views / 1e6, 1) + "M", "", "", "vp.total", TOT.views],
        [t("الملفات", "Files"), n(TOT.files), "", "", "vp.files", TOT.files],
        [t("مشاهدة لكل دراسة", "Views per study"), n(TOT.views / TOT.n), "", "", "vp.study", TOT.views / TOT.n]]),
      f: txt,
      as: t("المشاهدات عدّاد صفحة في الكتالوج؛ الملفات المعلنة فقط.",
            "Views are the catalogue page counter; only declared files count."),
      cn: t("كل ملف وثيقة بياخد " + n(per) + " مشاهدة في المتوسط. الاهتمام أعلى من عدد الملفات بكتير، فالناس بتفتح الصفحة أكتر ما بتحمّل.",
            "Each documentation file draws about " + n(per) + " views on average. Interest far exceeds the number of files, so people open the page more than they download.") };
  });
A("attention", ["نصيب أعلى عشر دراسات من المشاهدات", "The top ten studies' share of views"],
  ["نصيب أكبر عشر دراسات من إجمالي المشاهدات.", "The share of total views held by the ten most-viewed studies."],
  ["بيرتّب الدراسات بالمشاهدات ويجمع أعلى عشر.",
   "It ranks studies by views and sums the top ten."],
  ["زي ما تلاقي عشر صفحات في موقع بياخدوا نص زياراته.",
   "Like ten pages of a site taking half its visits."],
  ["عشان تعرف إن الاهتمام مركز في قليل، وإن «متوسط المشاهدات» مش مفيد.",
   "So you know attention is concentrated in a few, and 'average views' is not useful."],
  function () {
    var sorted = S.filter(function (s) { return s.vw !== null; }).sort(function (a, b) { return b.vw - a.vw; });
    var top = sorted.slice(0, 10);
    var sh = pctOf(sum(top, function (s) { return s.vw; }), TOT.views);
    var txt = "top10 views = " + n(sum(top, function (s) { return s.vw; })) + " ÷ " + n(TOT.views) + " = " + p(sh);
    return { html: figs([
        [t("نصيب أعلى 10", "Top-10 share"), p(sh), "", "of all views", "t10.share", sh],
        [t("أعلاها", "Highest"), n(top[0].vw), "", esc(title(top[0])).slice(0, 34), "t10.max", top[0].vw],
        [t("وسيط الكل", "Overall median"), n(TOT.medviews), "", "", "t10.med", TOT.medviews],
        [t("دراسات بمشاهدات", "Studies with views"), n(sorted.length), "", "", "t10.n", sorted.length]]) +
      tbl([t("الدراسة", "Study"), t("السنة", "Year"), t("مشاهدات", "Views")],
        top.map(function (s) { return [esc(title(s)).slice(0, 60), { html: String(s.y || "—"), cls: "num" }, { html: n(s.vw), cls: "num" }]; })),
      f: txt,
      as: t("المشاهدات عدّاد صفحة، وقد تتأثر بالزوار الآليين.",
            "Views are a page counter and can be affected by automated visitors."),
      cn: t("أكبر عشر دراسات بتاخد " + p(sh) + " من المشاهدات. الاهتمام مركز جداً، وأي حديث عن «المتوسط» لازم يذكر الوسيط (" + n(TOT.medviews) + ") جنبه.",
            "The ten most-viewed studies take " + p(sh) + " of all views. Attention is highly concentrated, and any talk of an 'average' must sit next to the median (" + n(TOT.medviews) + ").") };
  });
A("attention", ["دراسات بلا مشاهدات مسجّلة", "Studies with no recorded views"],
  ["السجلات التي لا تحمل رقم مشاهدات.", "Records carrying no views figure."],
  ["بيعدّ السجلات اللي حقل المشاهدات فيها فارغ.",
   "It counts records whose views field is empty."],
  ["زي ما تلاقي كتاب في الفهرس من غير عدّاد إعارة.",
   "Like a book in the index with no loan counter."],
  ["عشان تعرف إذا كان حقل المشاهدات مكتملاً، وده يحدد إذا كان ينفع للحساب أصلاً.",
   "So you know whether the views field is complete, which decides whether it can be used at all."],
  function () {
    var none = S.filter(function (s) { return s.vw === null || s.vw === undefined; });
    var txt = "no views = " + n(none.length) + " of " + n(TOT.n) + " = " + p(pctOf(none.length, TOT.n));
    return { html: figs([
        [t("بلا مشاهدات", "No views"), n(none.length), "", p(pctOf(none.length, TOT.n)), "nv.n", none.length],
        [t("الحصة", "Share"), p(pctOf(none.length, TOT.n)), "", "of " + n(TOT.n), "nv.share", pctOf(none.length, TOT.n)],
        [t("لها مشاهدات", "With views"), n(TOT.n - none.length), "", "", "nv.with", TOT.n - none.length],
        [t("أقل مشاهدة", "Lowest recorded"), n(Math.min.apply(null, VW.concat([0]))), "", "", "nv.min", Math.min.apply(null, VW.concat([0]))]]),
      f: txt,
      as: t("الفراغ هنا يعني عدم وجود رقم في السجل، وليس صفر مشاهدة.",
            "Empty here means no figure on the record, not zero views."),
      cn: t(n(none.length) + " سجل بلا رقم مشاهدات. الحقل مكتمل تقريباً، فالحسابات عليه سليمة، وأقل رقم مسجّل " + n(Math.min.apply(null, VW.concat([0]))) + ".",
            n(none.length) + " records carry no views figure. The field is nearly complete, so calculations on it are sound, and the lowest recorded value is " + n(Math.min.apply(null, VW.concat([0]))) + ".") };
  });
A("attention", ["هل الدراسات الأحدث أكثر مشاهدة؟", "Are newer studies viewed more?"],
  ["معامل ارتباط بيرسون بين سنة الدراسة وعدد المشاهدات.", "Pearson's correlation between study year and views."],
  ["بيحسب الارتباط بين السنة والمشاهدات لكل الدراسات اللي عندها الرقمين.",
   "It computes the correlation between year and views for studies carrying both."],
  ["زي ما تلاقي الكتب الجديدة بتُستعار أكتر من القديمة: ارتباط، مش سبب مؤكد.",
   "Like new books being borrowed more than old ones: a correlation, not proof of cause."],
  ["عشان تعرف إذا كان الاهتمام بيتجه للحديث، وده يفسّر ليه الكتالوج بيركّز على العقد الأخير.",
   "So you know whether attention moves to recent material, which explains why the catalogue concentrates on the last decade."],
  function () {
    var pairs = S.filter(function (s) { return s.y && s.vw !== null; }).map(function (s) { return [s.y, s.vw]; });
    var r = pearson(pairs);
    var txt = "r(year, views) = " + f(r, 4) + "   r² = " + f(r === null ? null : r * r, 4) + "   n = " + n(pairs.length);
    return { html: figs([
        [t("الارتباط r", "Correlation r"), f(r, 3), "", "Pearson", "ar.r", r],
        [t("مربع r", "r²"), f(r === null ? null : r * r, 3), "", t("تباين مشترك", "shared variance"), "ar.r2", r === null ? null : r * r],
        [t("عدد الدراسات", "Studies used"), n(pairs.length), "", "", "ar.n", pairs.length],
        [t("الاتجاه", "Direction"), r === null ? "—" : (r > 0 ? t("الأحدث أكثر", "newer more") : t("الأقدم أكثر", "older more")), "", "", "ar.dir", r]]) +
      formula(txt),
      as: t("ارتباط خطي، ومش دليل سبب. المشاهدات عدّاد صفحة لا مقياس استخدام بحثي.",
            "A linear correlation, not evidence of cause. Views are a page counter, not a measure of research use."),
      cn: t("الارتباط " + f(r, 3) + " يعني إن " + (r > 0 ? "الدراسات الأحدث بتميل لمشاهدات أعلى" : "الدراسات الأقدم بتميل لمشاهدات أعلى") + "، لكن القوة " + (Math.abs(r) < 0.3 ? "ضعيفة" : "متوسطة") + "، فمش تفسير كافٍ لوحده.",
            "A correlation of " + f(r, 3) + " means " + (r > 0 ? "newer studies tend to draw more views" : "older studies tend to draw more views") + ", but at " + (Math.abs(r) < 0.3 ? "weak" : "moderate") + " strength it is not a sufficient explanation on its own.") };
  });
A("attention", ["المشاهدات حسب العقد", "Views by decade"],
  ["أكبر عقد في مجموع المشاهدات، ووسيط مشاهدات كل عقد.", "The decade with the most views, and each decade's median views."],
  ["بيجمع المشاهدات لكل عقد ويحسب الوسيط.",
   "It sums views per decade and computes the median."],
  ["زي ما تعرف أي فترة في الأرشيف بتشد أكبر عدد قراء.",
   "Like knowing which period of an archive draws the most readers."],
  ["عشان تربط الاهتمام بالفترة الزمنية قبل ما تحكم على قيمة أي عقد.",
   "So you link attention to period before judging the value of any decade."],
  function () {
    var rows = DECS.map(function (d) {
      var arr = S.filter(function (s) { return s.y && Math.floor(s.y / 10) * 10 === d.d && s.vw !== null; });
      return { d: d.d, sum: sum(arr, function (s) { return s.vw; }), med: median(arr.map(function (s) { return s.vw; })) };
    });
    var top = rows.slice().sort(function (a, b) { return b.sum - a.sum; })[0];
    var tot = sum(rows, function (r) { return r.sum; });
    var txt = "views(decade) = Σ views\nlargest = " + top.d + "s at " + n(top.sum) + " (" + p(pctOf(top.sum, tot)) + ")";
    return { html: figs([
        [t("أكبر عقد", "Largest decade"), top.d + "s", "", n(top.sum) + t(" مشاهدة", " views"), "vd2.top", top.sum],
        [t("حصته", "Its share"), p(pctOf(top.sum, tot)), "", "of all views", "vd2.share", pctOf(top.sum, tot)],
        [t("وسيطه", "Its median"), n(top.med), "", t("مشاهدة للدراسة", "views per study"), "vd2.med", top.med],
        [t("إجمالي المشاهدات", "Total views"), n(tot), "", "", "vd2.total", tot]]) +
      tbl([t("العقد", "Decade"), t("مجموع المشاهدات", "Total views"), t("وسيط", "Median")],
        rows.map(function (r) { return [r.d + "s", { html: n(r.sum), cls: "num" }, { html: n(r.med), cls: "num" }]; })),
      f: txt,
      as: t("المشاهدات عدّاد صفحة، ومجموع العقد يتأثر بعدد دراساته.",
            "Views are a page counter, and a decade's total is affected by how many studies it holds."),
      cn: t("عقد " + top.d + "s بياخد " + p(pctOf(top.sum, tot)) + " من المشاهدات. الاهتمام بيتبع حجم المحتوى في المقام الأول، مش حداثته.",
            "The " + top.d + "s take " + p(pctOf(top.sum, tot)) + " of all views. Attention follows the volume of content first, not its recency.") };
  });
