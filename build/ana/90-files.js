/* Section 9 — the weight of documents (83–88) */
sec("weight", "وزن الوثائق", "The weight of the documents");
A("weight", ["متوسط حجم الملف الواحد", "The average size of a single file"],
  ["إجمالي الحجم مقسوماً على عدد الملفات المعلنة.", "Total declared volume divided by the number of declared files."],
  ["بيقسم مجموع الأحجام على مجموع الملفات.",
   "It divides total size by total files."],
  ["زي ما تحسب متوسط وزن الطرد عند شركة شحن.",
   "Like a courier's average parcel weight."],
  ["عشان تعرف حجم التنزيل المتوقع لأي دراسة قبل ما تبدأ تحميل.",
   "So you know the download size to expect for any study before you start."],
  function () {
    var per = TOT.files ? TOT.mb / TOT.files : null;
    var txt = "mean file = " + f(TOT.mb, 0) + " MB ÷ " + n(TOT.files) + " = " + f(per, 1) + " MB";
    return { html: figs([
        [t("متوسط الملف", "Mean file"), f(per, 1), "MB", "declared sizes", "wf.per", per],
        [t("الحجم الكلي", "Total volume"), f(TOT.mb / 1024, 1), "GB", "", "wf.total", TOT.mb],
        [t("الملفات", "Files"), n(TOT.files), "", "", "wf.files", TOT.files],
        [t("الدراسات", "Studies"), n(TOT.n), "", "", "wf.n", TOT.n]]),
      f: txt,
      as: t("الأحجام كما تعلنها الصفحات، مقرّبة؛ قد تختلف عن الحجم الفعلي.",
            "Sizes are as declared on the pages, rounded; they may differ from the actual size."),
      cn: t("متوسط الملف " + f(per, 1) + " ميجابايت، يعني دراسة بمتوسط " + f(TOT.mb / TOT.n, 1) + " ميجا. التحميل الكامل يحتاج " + f(TOT.mb / 1024, 1) + " جيجابايت.",
            "The mean file is " + f(per, 1) + " MB, so an average study is " + f(TOT.mb / TOT.n, 1) + " MB. A full download needs " + f(TOT.mb / 1024, 1) + " GB.") };
  });
A("weight", ["تركّز الحجم في قليل من الدراسات", "How the volume concentrates"],
  ["نصيب أكبر عشر دراسات من إجمالي الحجم.", "The share of the ten largest studies in the total volume."],
  ["بيرتّب الدراسات بالحجم ويجمع أكبر عشر ويقسم على الإجمالي.",
   "It ranks studies by size, sums the top ten and divides by the total."],
  ["زي ما تلاقي عشر ملفات في الأرشيف بياخدوا نص المساحة.",
   "Like ten files in an archive taking half the space."],
  ["عشان تعرف إن تنزيل «كل الكتالوج» غالباً مش ضروري: جزء صغير بيحمل أغلب الحجم.",
   "So you know downloading 'everything' is usually unnecessary: a small part carries most of the volume."],
  function () {
    var sorted = S.filter(function (s) { return s.mb; }).sort(function (a, b) { return b.mb - a.mb; });
    var top = sorted.slice(0, 10);
    var sh = pctOf(sum(top, function (s) { return s.mb; }), TOT.mb);
    var txt = "top10 = " + f(sum(top, function (s) { return s.mb; }), 0) + " MB ÷ " + f(TOT.mb, 0) + " MB = " + p(sh);
    return { html: figs([
        [t("نصيب أكبر 10", "Top-10 share"), p(sh), "", "of total volume", "w10.share", sh],
        [t("حجمها", "Their volume"), f(sum(top, function (s) { return s.mb; }) / 1024, 2), "GB", "", "w10.mb", sum(top, function (s) { return s.mb; })],
        [t("أكبرها", "Largest"), f(top[0].mb, 0), "MB", esc(title(top[0])).slice(0, 34), "w10.max", top[0].mb],
        [t("دراسات بأحجام", "Studies with a size"), n(sorted.length), "", "", "w10.n", sorted.length]]) +
      tbl([t("الدراسة", "Study"), t("السنة", "Year"), t("ميجابايت", "MB")],
        top.map(function (s) { return [esc(title(s)).slice(0, 62), { html: String(s.y || "—"), cls: "num" }, { html: f(s.mb, 0), cls: "num" }]; })),
      f: txt,
      as: t("الأحجام المعلنة؛ الأرشيفات تُحسب بحجمها الكامل لا بحجم ما فيها.",
            "Declared sizes; archives count at their full size, not at what they contain."),
      cn: t("أكبر عشر دراسات بتاخد " + p(sh) + " من الحجم الكلي. التنزيل المنتقى أوفر بكتير من تنزيل الكتالوج كله.",
            "The ten largest studies take " + p(sh) + " of the total volume. Selective downloading is far cheaper than taking the whole catalogue.") };
  });
A("weight", ["دراسات أكبر من 100 ميجابايت", "Studies above 100 MB"],
  ["الدراسات التي يتجاوز حجمها 100 ميجابايت.", "Studies whose declared volume exceeds 100 MB."],
  ["بيفلتر الدراسات بالحجم ويعدّ اللي فوق 100 ميجا.",
   "It filters by size and counts those above 100 MB."],
  ["زي ما تعرف إن فيه ملفات في الأرشيف محتاجة قرص كامل مش إيميل.",
   "Like knowing some archive files need a disk, not an email."],
  ["عشان تخطط للتحميل: دول اللي محتاجين نت سريع ومساحة.",
   "So you can plan downloads: these need bandwidth and space."],
  function () {
    var big = S.filter(function (s) { return (s.mb || 0) > 100; });
    var txt = "count(size > 100 MB) = " + n(big.length) + " = " + p(pctOf(big.length, TOT.n));
    return { html: figs([
        [t("أكبر من 100 ميجا", "Above 100 MB"), n(big.length), "", p(pctOf(big.length, TOT.n)), "b100.n", big.length],
        [t("حجمها", "Their volume"), f(sum(big, function (s) { return s.mb; }) / 1024, 1), "GB", p(pctOf(sum(big, function (s) { return s.mb; }), TOT.mb)) + t(" من الكل", " of all"), "b100.mb", sum(big, function (s) { return s.mb; })],
        [t("أكبرها", "Largest"), f(Math.max.apply(null, big.map(function (s) { return s.mb; }).concat([0])), 0), "MB", "", "b100.max", Math.max.apply(null, big.map(function (s) { return s.mb; }).concat([0]))],
        [t("متوسطها", "Their mean"), f(sum(big, function (s) { return s.mb; }) / (big.length || 1), 0), "MB", "", "b100.mean", sum(big, function (s) { return s.mb; }) / (big.length || 1)]]) +
      tbl([t("الدراسة", "Study"), t("السنة", "Year"), t("ميجابايت", "MB")],
        big.sort(function (a, b) { return b.mb - a.mb; }).slice(0, 8).map(function (s) { return [esc(title(s)).slice(0, 60), { html: String(s.y || "—"), cls: "num" }, { html: f(s.mb, 0), cls: "num" }]; })),
      f: txt,
      as: t("الحجم المعلن في صفحة الدراسة.",
            "The size declared on the study page."),
      cn: t(n(big.length) + " دراسة فوق 100 ميجا، وهي " + p(pctOf(sum(big, function (s) { return s.mb; }), TOT.mb)) + " من الحجم الكلي. القليل الثقيل بيحدد تكلفة التنزيل.",
            n(big.length) + " studies exceed 100 MB and account for " + p(pctOf(sum(big, function (s) { return s.mb; }), TOT.mb)) + " of all volume. A heavy few set the cost of downloading.") };
  });
A("weight", ["وسيط حجم الدراسة", "The median study size"],
  ["وسيط حجم الدراسة مقابل المتوسط.", "The median study size against the mean."],
  ["بيحسب وسيط الأحجام ويقارنه بالمتوسط.",
   "It computes the median size and compares it with the mean."],
  ["زي ما تقارن متوسط دخل حي فيه ملياردير: المتوسط بيطلع، والوسيط بيقول الحقيقة.",
   "Like average income in a neighbourhood with one billionaire: the mean rises, the median tells the truth."],
  ["عشان تعرف حجم الدراسة «العادية»، مش حجم اللي بيسحب المتوسط لفوق.",
   "So you know the size of an ordinary study, not the one pulling the average up."],
  function () {
    var sizes = S.map(function (s) { return s.mb; }).filter(function (v) { return v !== null && v !== undefined && v > 0; });
    var med = median(sizes), mean = sum(sizes, function (v) { return v; }) / sizes.length;
    var txt = "median = " + f(med, 1) + " MB\nmean = " + f(mean, 1) + " MB\nratio = " + f(mean / med, 2);
    return { html: figs([
        [t("وسيط الحجم", "Median size"), f(med, 1), "MB", "", "ms.med", med],
        [t("المتوسط", "Mean"), f(mean, 1), "MB", "", "ms.mean", mean],
        [t("النسبة", "Ratio"), f(mean / med, 2), "×", "mean ÷ median", "ms.ratio", mean / med],
        [t("دراسات بأحجام", "Studies with a size"), n(sizes.length), "", "", "ms.n", sizes.length]]),
      f: txt,
      as: t("الدراسات بلا حجم معلن مستبعدة.",
            "Studies without a declared size are excluded."),
      cn: t("نص الدراسات أقل من " + f(med, 1) + " ميجا، والمتوسط " + f(mean, 1) + " ميجا (" + f(mean / med, 2) + " أضعاف الوسيط). التوزيع ملتوي جداً.",
            "Half the studies are below " + f(med, 1) + " MB while the mean is " + f(mean, 1) + " MB (" + f(mean / med, 2) + " times the median). The distribution is heavily skewed.") };
  });
A("weight", ["الحجم عبر العقود", "Volume across the decades"],
  ["أكبر عقد في حجم الوثائق وحصته.", "The decade carrying the most volume, and its share."],
  ["بيجمع أحجام الدراسات في كل عقد ويقارن.",
   "It sums study sizes per decade and compares."],
  ["زي ما تعرف أي فترة في الأرشيف أخذت أكبر مساحة تخزين.",
   "Like knowing which period of an archive took the most storage."],
  ["عشان تعرف إن العقد الأكبر عدداً قد لا يكون الأكبر حجماً، وده يغيّر قرار التنزيل.",
   "So you know the largest decade by count may not be the largest by volume, which changes a download decision."],
  function () {
    var byD = {};
    S.forEach(function (s) { if (s.y && s.mb) { var d = Math.floor(s.y / 10) * 10; byD[d] = (byD[d] || 0) + s.mb; } });
    var keys = Object.keys(byD).map(Number).sort();
    var top = keys.slice().sort(function (a, b) { return byD[b] - byD[a]; })[0];
    var tot = sum(keys.map(function (k) { return byD[k]; }), function (v) { return v; });
    var txt = "volume(decade) = Σ size\nlargest = " + top + "s at " + f(byD[top] / 1024, 1) + " GB of " + f(tot / 1024, 1) + " GB";
    return { html: figs([
        [t("أكبر عقد حجماً", "Largest decade"), top + "s", "", f(byD[top] / 1024, 1) + " GB", "vd.top", byD[top]],
        [t("حصته", "Its share"), p(pctOf(byD[top], tot)), "", "of volume", "vd.share", pctOf(byD[top], tot)],
        [t("أكبر عقد عدداً", "Largest by count"), DECS.slice().sort(function (a, b) { return b.n - a.n; })[0].d + "s", "", n(DECS.slice().sort(function (a, b) { return b.n - a.n; })[0].n) + t(" دراسة", " studies"), "vd.count", DECS.slice().sort(function (a, b) { return b.n - a.n; })[0].n],
        [t("الحجم الكلي", "Total volume"), f(tot / 1024, 1), "GB", "", "vd.total", tot]]) +
      svgBars(keys.map(function (k) { return { label: k + "s", v: byD[k] / 1024 }; }), { dec: 1, ml: 200, aria: t("الحجم بالعقد", "volume by decade") }),
      f: txt,
      as: t("الأحجام المعلنة فقط، والعقود محسوبة على سنة بداية الدراسة.",
            "Declared sizes only, and decades use the study's start year."),
      cn: t("أكبر عقد حجماً هو " + top + "s بـ" + f(byD[top] / 1024, 1) + " جيجا (" + p(pctOf(byD[top], tot)) + " من الحجم). " +
            (top === DECS.slice().sort(function (a, b) { return b.n - a.n; })[0].d ? "وهو نفسه الأكبر عدداً." : "وهو ليس الأكبر عدداً، فالحجم مش تابع للعدد."),
            "The largest decade by volume is the " + top + "s at " + f(byD[top] / 1024, 1) + " GB (" + p(pctOf(byD[top], tot)) + " of volume). " +
            (top === DECS.slice().sort(function (a, b) { return b.n - a.n; })[0].d ? "It is also the largest by count." : "It is not the largest by count, so volume does not follow count.")) };
  });
A("weight", ["الحجم في الدراسات التي فيها جداول", "Volume in studies that carry a spreadsheet"],
  ["نصيب الدراسات التي فيها ملف جدول من الحجم الكلي.", "The share of total volume held by studies with a spreadsheet."],
  ["بيجمع أحجام الدراسات اللي فيها xlsx أو xls أو csv ويقسمها على الإجمالي.",
   "It sums the sizes of studies with xlsx, xls or csv and divides by the total."],
  ["زي ما تلاقي ملف Excel صغير فيه كل الأرقام، وملف PDF كبير فيه نفس الأرقام مصوّرة.",
   "Like a small spreadsheet holding all the numbers and a big PDF holding the same numbers as pictures."],
  ["عشان توضّح إن الحجم مش دليل على القيمة: البيانات القابلة للتحليل بتاخد جزءاً صغيراً من المساحة.",
   "To make clear that volume is not value: analysable data take a small part of the space."],
  function () {
    var t2 = S.filter(function (s) { return s.tbl; });
    var vol = sum(t2, function (s) { return s.mb || 0; });
    var txt = "table studies volume = " + f(vol, 0) + " MB of " + f(TOT.mb, 0) + " MB = " + p(pctOf(vol, TOT.mb));
    return { html: figs([
        [t("دراسات بجداول", "Studies with a table"), n(t2.length), "", p(pctOf(t2.length, TOT.n)), "tv.n", t2.length],
        [t("حجمها", "Their volume"), f(vol / 1024, 1), "GB", "", "tv.mb", vol],
        [t("نصيبها من الحجم", "Their share of volume"), p(pctOf(vol, TOT.mb)), "", "of " + f(TOT.mb / 1024, 1) + " GB", "tv.share", pctOf(vol, TOT.mb)],
        [t("متوسطها", "Their mean size"), f(vol / (t2.length || 1), 0), "MB", "", "tv.mean", vol / (t2.length || 1)]]) +
      tbl([t("الدراسة", "Study"), t("ميجابايت", "MB")],
        t2.sort(function (a, b) { return (b.mb || 0) - (a.mb || 0); }).slice(0, 8).map(function (s) { return [esc(title(s)).slice(0, 62), { html: f(s.mb, 0), cls: "num" }]; })),
      f: txt,
      as: t("الدراسات اللي فيها جدول قد يكون فيها PDF أيضاً؛ الحساب على حجم الدراسة كلها.",
            "A study with a spreadsheet may also hold PDFs; the count uses the whole study's volume."),
      cn: t("الدراسات اللي فيها جدول بتاخد " + p(pctOf(vol, TOT.mb)) + " من الحجم فقط، بمتوسط " + f(vol / (t2.length || 1), 0) + " ميجا للدراسة. البيانات القابلة للتحليل خفيفة، والوثائق هي الثقيلة.",
            "Studies with a spreadsheet take only " + p(pctOf(vol, TOT.mb)) + " of the volume, averaging " + f(vol / (t2.length || 1), 0) + " MB. Analysable data are light; documents are the weight.") };
  });
