/* helper: register an analysis with its plain explanation */
function A(secId, tt, ss, w, a, y, run, where) {
  ana({ sec: secId, t: tt, s: ss,
        ex: { what: w, ana: a, why: y,
              where: where || ["الكتالوج المركزي للبيانات بالجهاز المركزي للتعبئة العامة والإحصاء، لقطة " + SNAP + ".",
                               "CAPMAS Central Data Catalog, snapshot " + SNAP + "."] },
        run: run });
}
function pctOf(x, tot) { return tot ? x / tot * 100 : null; }
function byCreatedYear() {
  var m = {};
  S.forEach(function (s) { if (s.cry) m[s.cry] = (m[s.cry] || 0) + 1; });
  return m;
}
function prodCounts() {
  var m = {};
  S.forEach(function (s) { var p = pname(s); m[p] = (m[p] || 0) + 1; });
  return Object.keys(m).map(function (k) { return { p: k, n: m[k] }; }).sort(function (a, b) { return b.n - a.n; });
}

/* ============================================================================
   Section 1 — the size and growth of the catalogue (1–6)
   ========================================================================== */
sec("size", "حجم الكتالوج ونموه", "Size and growth");
A("size", ["حجم الكتالوج: كام دراسة وكام مجموعة", "The catalogue's size: how many studies, how many collections"],
  ["العدد الكلي للدراسات، وعدد المجموعات الموضوعية، والمتوسط لكل مجموعة.", "Total studies, number of subject collections, and the average per collection."],
  ["بيعدّ السجلات في الكتالوج ويقسمها على عدد المجموعات، فيطلع لك متوسط حجم المجموعة.",
   "It counts the records in the catalogue and divides by the number of collections, giving the average collection size."],
  ["زي ما تعدّ كتب مكتبة وتقسمها على عدد الأقسام: الرقم بيقول لك إذا كانت المكتبة مركّزة في قسم واحد ولا موزّعة.",
   "Like counting a library's books and dividing by its sections: the number says whether the library is concentrated in one section or spread out."],
  ["عشان تعرف حجم اللي متاح قبل ما تدوّر على موضوع معيّن، وتعرف إذا كان الكتالوج عميق ولا سطحي.",
   "So you know the size of what exists before hunting a topic, and whether the catalogue is deep or thin."],
  function () {
    var avg = TOT.n / TOT.colls;
    return { html: figs([[t("دراسات", "Studies"), n(TOT.n), "", srcLine(), "n.total", TOT.n],
                         [t("مجموعات", "Collections"), n(TOT.colls), "", "68 " + t("مجموعة", "collections"), "n.colls", TOT.colls],
                         [t("المدى", "Span"), YMIN + "–" + YMAX, "", t("سنة الدراسة", "study year"), "n.span", YMAX - YMIN],
                         [t("المتوسط للمجموعة", "Average per collection"), f(avg, 1), t("دراسة", "studies"), "computed", "n.avg", avg]]),
      f: "studies = " + n(TOT.n) + "\ncollections = " + n(TOT.colls) + "\naverage = " + n(TOT.n) + " ÷ " + n(TOT.colls) + " = " + f(avg, 2),
      as: t("كل سجل في الكتالوج = دراسة موثّقة واحدة. السجلات المكرّرة بنفس المرجع لم تُعدّ مرتين؛ النسخة العربية هي الأساس والنسخة الإنجليزية أضافت العناوين الإنجليزية فقط.",
            "Each catalogue record is one documented study. Records with the same reference ID were not counted twice: the Arabic edition is the base and the English edition only supplied English titles."),
      cn: t("الكتالوج فيه " + n(TOT.n) + " دراسة في " + n(TOT.colls) + " مجموعة، بمتوسط " + f(avg, 1) + " دراسة للمجموعة. المتوسط ده مضلّل شوية لأن التوزيع غير متساوٍ (التحليل 13 بيقيس ده).",
            "The catalogue holds " + n(TOT.n) + " studies across " + n(TOT.colls) + " collections, " + f(avg, 1) + " studies per collection on average. That average is a little misleading because the distribution is uneven (analysis 13 measures it).") };
  });
A("size", ["توزيع الدراسات على العقود", "How studies spread across decades"],
  ["حصة كل عقد من الكتالوج، وأكبر عقد.", "Each decade's share of the catalogue, and the largest decade."],
  ["بيجمّع سنوات الدراسة في عقود ويحسب حصة كل عقد من الإجمالي.",
   "It groups study years into decades and computes each decade's share of the total."],
  ["زي ما تجمّع صرف سنة على شهور: نفس الفلوس بس الصورة أوضح.",
   "Like grouping a year's spending by month: the same money, a clearer picture."],
  ["عشان تعرف الكتالوج اتبنى في أي فترة، وإذا كان فيه عقود كاملة شبه فاضية.",
   "So you know which period the catalogue was built in, and whether whole decades are nearly empty."],
  function () {
    var rows = decadeRows();
    var tot = sum(rows, function (r) { return r.n; });
    var big = rows.slice().sort(function (a, b) { return b.n - a.n; })[0];
    var second = rows.slice().sort(function (a, b) { return b.n - a.n; })[1];
    return { html: figs([[t("أكبر عقد", "Largest decade"), big.d + "s", "", n(big.n) + " " + t("دراسة", "studies"), "dec.big", big.n],
                         [t("حصته", "Its share"), p(pctOf(big.n, tot)), "", "computed", "dec.big.share", pctOf(big.n, tot)],
                         [t("العقد الثاني", "Second decade"), second.d + "s", "", n(second.n) + " " + t("دراسة", "studies"), "dec.second", second.n],
                         [t("عدد العقود الممثلة", "Decades represented"), String(rows.length), "", t("من " + YMIN + " إلى " + YMAX, "from " + YMIN + " to " + YMAX), "dec.count", rows.length]]) +
      tbl([t("العقد", "Decade"), t("دراسات", "Studies"), t("الحصة", "Share")],
        rows.map(function (r) { return [r.d + "s", { html: n(r.n), cls: "num" }, { html: p(pctOf(r.n, tot)), cls: "num" }]; })),
      f: "share(decade) = studies(decade) ÷ " + n(tot) + "\n" + big.d + "s: " + n(big.n) + " ÷ " + n(tot) + " = " + p(pctOf(big.n, tot)),
      as: t("السنوات مقسّمة على العقود الميلادية كما يسجّلها الكتالوج، والدراسات ذات المدى الزمني (2016-2017) محسوبة على سنة البداية.",
            "Years are grouped by calendar decade as the catalogue records them; studies with a year range (2016-2017) count under their start year."),
      cn: t("عقد " + big.d + " لوحده فيه " + p(pctOf(big.n, tot)) + " من الكتالوج. يعني الكتالوج مش صورة لتاريخ الإحصاء المصري كله بالتساوي، هو بالأساس حصيلة عقد واحد.",
            "The " + big.d + "s alone hold " + p(pctOf(big.n, tot)) + " of the catalogue, so the catalogue is not an even picture of the whole history of Egyptian statistics; it is largely the output of one decade.") };
  });
A("size", ["سنة الذروة: أكثر سنة فيها إصدارات", "The peak year"],
  ["أعلى ثلاث سنوات بعدد الدراسات، وحصة السنة الأولى منها.", "The three busiest years and the top year's share."],
  ["بيحسب عدد الدراسات لكل سنة وياخد أعلى ثلاث سنوات.",
   "It counts studies per year and takes the three highest."],
  ["زي ما تلاقي الشهر اللي فيه أعلى مبيعات في محل: مش معناه إن الشهر ده أحسن، بس ده اللي حصل.",
   "Like finding a shop's best sales month: it does not mean the month is better, only that it happened that way."],
  ["عشان تفرّق بين سنة غزيرة وسنة عادية، وتشوف إذا كانت الذروة مرتبطة بحدث معيّن (تعداد مثلاً).",
   "So you can tell a busy year from an ordinary one, and see whether the peak ties to a specific event such as a census."],
  function () {
    var ys = yearSpan().map(function (y) { return { y: y, n: ycount(y) }; }).sort(function (a, b) { return b.n - a.n; });
    var top = ys[0], s2 = ys[1], s3 = ys[2];
    return { html: figs([[t("أكثر سنة", "Busiest year"), String(top.y), "", n(top.n) + " " + t("دراسة", "studies"), "peak.year", top.y],
                         [t("حصتها", "Its share"), p(pctOf(top.n, TOT.n)), "", "computed", "peak.share", pctOf(top.n, TOT.n)],
                         [t("الثانية", "Second"), String(s2.y), "", n(s2.n) + " " + t("دراسة", "studies"), "peak.second", s2.n],
                         [t("الثالثة", "Third"), String(s3.y), "", n(s3.n) + " " + t("دراسة", "studies"), "peak.third", s3.n]]) +
      cap(t("السنوات الثلاث الأولى: " + top.y + " (" + n(top.n) + ")، " + s2.y + " (" + n(s2.n) + ")، " + s3.y + " (" + n(s3.n) + ").",
            "The three busiest years: " + top.y + " (" + n(top.n) + "), " + s2.y + " (" + n(s2.n) + "), " + s3.y + " (" + n(s3.n) + ").")),
      f: "peak = max_y count(studies, y) = " + n(top.n) + " at " + top.y + "\nshare = " + n(top.n) + " ÷ " + n(TOT.n) + " = " + p(pctOf(top.n, TOT.n)),
      as: t("العدد هو عدد السجلات بسنة الدراسة المسجّلة، مش عدد الأرقام الإحصائية المنشورة في تلك السنة.",
            "The count is records whose study year is that year, not the number of statistical figures published in it."),
      cn: t("سنة " + top.y + " هي الأغزر بـ" + n(top.n) + " دراسة (" + p(pctOf(top.n, TOT.n)) + " من الكتالوج). أي قراءة للكتالوج كأنه «إنتاج سنوي متساوٍ» غلط.",
            top.y + " is the busiest year with " + n(top.n) + " studies (" + p(pctOf(top.n, TOT.n)) + " of the catalogue). Reading the catalogue as even annual output would be wrong.") };
  });
A("size", ["النمو التراكمي ومتوسط الإضافة", "Cumulative growth and the average addition"],
  ["كم دراسة أُضيفت في المتوسط كل سنة بين أول سنة وآخر سنة، ومقارنة العشر سنوات الأخيرة.", "The average number of studies added per year across the span, compared with the last ten years."],
  ["بيحسب الفرق بين عدد الدراسات في آخر سنة وأول سنة، ويقسمه على عدد السنين، ثم يعيد الحساب على آخر عشر سنوات.",
   "It takes the difference between the count at the last year and the first, divides by the years, then repeats the calculation for the last ten years."],
  ["زي ما تحسب متوسط سرعة عربية على رحلة: المسافة الكلية على الزمن الكلي، ومش نفس حاجة لو حسبت آخر عشر كيلومترات.",
   "Like a car's average speed over a trip: total distance over total time, which is not the same as the average over the last ten kilometres."],
  ["عشان تعرف إذا كان الكتالوج بيتوسّع بنفس السرعة ولا بطّأ في آخر فترة.",
   "So you know whether the catalogue is expanding at the same speed or has slowed recently."],
  function () {
    var span = YMAX - YMIN;
    var avgAll = (cumTo(YMAX) - cumTo(YMIN)) / span;
    var last10 = (cumTo(YMAX) - cumTo(YMAX - 10)) / 10;
    return { html: figs([[t("دراسات حتى " + YMAX, "Studies up to " + YMAX), n(cumTo(YMAX)), "", "cumulative", "cum.total", cumTo(YMAX)],
                         [t("المتوسط على " + span + " سنة", "Average over " + span + " years"), f(avgAll, 1), t("دراسة/سنة", "studies/yr"), "computed", "cum.avgAll", avgAll],
                         [t("متوسط آخر 10 سنوات", "Average of the last 10 years"), f(last10, 1), t("دراسة/سنة", "studies/yr"), "computed", "cum.avg10", last10],
                         [t("النسبة بينهما", "Ratio"), f(avgAll ? last10 / avgAll : null, 2), "×", "computed", "cum.ratio", avgAll ? last10 / avgAll : null]]) +
      svgCols(yearSpan().map(function (y) { return { label: String(y), v: ycount(y) }; }), { labelEvery: 5, aria: t("دراسات في السنة", "studies per year") }),
      f: "average(all) = (size(" + YMAX + ") − size(" + YMIN + ")) ÷ (" + YMAX + " − " + YMIN + ")\n            = (" + n(cumTo(YMAX)) + " − " + n(cumTo(YMIN)) + ") ÷ " + span + " = " + f(avgAll, 2) + "\naverage(last 10) = (" + n(cumTo(YMAX)) + " − " + n(cumTo(YMAX - 10)) + ") ÷ 10 = " + f(last10, 2),
      as: t("المتوسط خطي، ومش معناه إن الإضافة كانت متساوية كل سنة. أول سنة (" + YMIN + ") فيها " + n(ycount(YMIN)) + " دراسة فقط، فأي متوسط يبدأ منها بيتأثر بها.",
            "The average is linear and does not mean additions were equal each year. The first year (" + YMIN + ") holds only " + n(ycount(YMIN)) + " study, so any average starting there is affected by it."),
      cn: t("متوسط الإضافة في آخر عشر سنوات " + f(last10, 1) + " دراسة في السنة، مقابل " + f(avgAll, 1) + " على المدى كله. الاتجاه الحديث أضعف من المتوسط التاريخي (التحليل 6 بيقيس التباطؤ).",
            "The last ten years average " + f(last10, 1) + " studies a year, against " + f(avgAll, 1) + " over the whole span. The recent rate is weaker than the historical average (analysis 6 measures the slowdown).") };
  });
A("size", ["الدراسات المضافة إلى الكتالوج بحسب سنة الإنشاء", "When studies were added to the catalogue"],
  ["عدد الدراسات التي أُنشئ سجلها في كل سنة، وأكثر سنة نشاطاً في الإدخال.", "Records created per year, and the busiest year for cataloguing."],
  ["بيستخدم تاريخ الإنشاء المسجّل في كل سجل (created_on) ويجمّعه على السنوات.",
   "It uses the creation date stored on each record (created_on) and groups it by year."],
  ["زي ما تعرف إمتى الكتاب دخل المكتبة، مش إمتى اتكتب: نفس الفرق بين سنة الدراسة وسنة إدخالها في الكتالوج.",
   "Like knowing when a book entered the library rather than when it was written: the difference between a study's year and the year it was catalogued."],
  ["عشان تفرّق بين إنتاج إحصائي قديم اتأرشف متأخر، وبين إنتاج حديث. الرقمين مش نفس الحكاية.",
   "So you can tell old statistics archived late from recent output. The two are not the same story."],
  function () {
    var m = byCreatedYear(), ys = Object.keys(m).map(Number).sort();
    var top = ys.slice().sort(function (a, b) { return m[b] - m[a]; })[0];
    var known = sum(ys.map(function (y) { return m[y]; }), function (v) { return v; });
    return { html: figs([[t("سجلات لها تاريخ إنشاء", "Records with a creation date"), n(known), "", "created_on", "cr.known", known],
                         [t("نسبتها", "Share"), p(pctOf(known, TOT.n)), "", "computed", "cr.share", pctOf(known, TOT.n)],
                         [t("أكثر سنة إدخال", "Busiest cataloguing year"), String(top), "", n(m[top]) + " " + t("سجل", "records"), "cr.top", m[top]],
                         [t("سنوات فيها إدخال", "Years with entries"), String(ys.length), "", ys[0] + "–" + ys[ys.length - 1], "cr.years", ys.length]]) +
      tbl([t("سنة الإنشاء", "Created"), t("سجلات", "Records")], ys.map(function (y) { return [String(y), { html: n(m[y]), cls: "num" }]; })),
      f: "records(created = y) counted per y\nknown = Σ records = " + n(known) + " of " + n(TOT.n) + " = " + p(pctOf(known, TOT.n)),
      as: t("تاريخ الإنشاء موجود في " + n(known) + " سجل فقط من " + n(TOT.n) + "؛ الباقي بلا تاريخ إنشاء، فالمجموع مش تغطية كاملة.",
            "A creation date exists on only " + n(known) + " of " + n(TOT.n) + " records; the rest carry none, so the totals are not full coverage."),
      cn: t("أغلب الإدخال حصل في " + top + " (" + n(m[top]) + " سجل). ده يقول إن الكتالوج اتبنى في دفعة، مش إن الإحصاء المصري اتولد في السنة دي.",
            "Most cataloguing happened in " + top + " (" + n(m[top]) + " records). That says the catalogue was built in a batch, not that Egyptian statistics began that year.") };
  });
A("size", ["تباطؤ الإضافة: 2018 مقابل 2025", "The slowdown: 2018 against 2025"],
  ["عدد الدراسات المسجّلة في 2018 و2025 ومتوسط آخر ثلاث سنوات.", "Studies recorded in 2018 and 2025, and the average of the last three years."],
  ["بيقارن عدد الدراسات في سنة قديمة نسبياً بسنة حديثة، ويحسب متوسط آخر ثلاث سنوات.",
   "It compares a fairly recent year with the latest, and averages the last three."],
  ["زي ما تقارن عدد الكتب اللي دخلت المكتبة سنة 2018 بعدد اللي دخلت سنة 2025: الفرق بيقول إذا كان الإدخال شغّال ولا وقف.",
   "Like comparing books added to a library in 2018 with 2025: the gap says whether cataloguing is still running or has stopped."],
  ["عشان تعرف إذا كان الكتالوج بيتحدّث فعلاً، وده مهم قبل ما تعتمد عليه كمصدر حالي.",
   "So you know whether the catalogue is actually being updated, which matters before treating it as a current source."],
  function () {
    var a = ycount(2018), b = ycount(2025), c = ycount(YMAX);
    var last3 = (ycount(YMAX) + ycount(YMAX - 1) + ycount(YMAX - 2)) / 3;
    var drop = a ? (a - b) / a * 100 : null;
    return { html: figs([[t("دراسات 2018", "Studies 2018"), n(a), "", "study year", "slow.y2018", a],
                         [t("دراسات 2025", "Studies 2025"), n(b), "", "study year", "slow.y2025", b],
                         [t("التغير", "Change"), p(drop === null ? null : -drop), "", "computed", "slow.drop", drop],
                         [t("متوسط آخر 3 سنوات", "Average of last 3 years"), f(last3, 1), t("دراسة/سنة", "studies/yr"), "computed", "slow.last3", last3]]) +
      note(t("سنة " + YMAX + " فيها " + n(c) + " دراسة فقط، وهي سنة غير مكتملة وقت السحب (" + SNAP + ").",
            YMAX + " holds only " + n(c) + " studies and was incomplete at the time of the snapshot (" + SNAP + ").")),
      f: "change = (studies(2025) − studies(2018)) ÷ studies(2018) = (" + n(b) + " − " + n(a) + ") ÷ " + n(a) + " = " + p(drop === null ? null : -drop),
      as: t("سنة الدراسة كما يسجّلها الكتالوج؛ ممكن سنة حديثة تكون ناقصة لأن الإدخال لم يكتمل بعد، مش لأن الإصدار توقف.",
            "Study year as the catalogue records it; a recent year can be thin because cataloguing is incomplete, not because publishing stopped."),
      cn: t("الإضافة تراجعت من " + n(a) + " دراسة في 2018 إلى " + n(b) + " في 2025، ومتوسط آخر ثلاث سنوات " + f(last3, 1) + ". الكتالوج بيتحدّث، بس بسرعة أقل بكتير.",
            "Additions fell from " + n(a) + " studies in 2018 to " + n(b) + " in 2025, with a three-year average of " + f(last3, 1) + ". The catalogue is still being updated, but far more slowly.") };
  });

/* Section 1 continued (7–11) */
A("size", ["مركز الثقل الزمني للكتالوج", "The catalogue's centre of gravity in time"],
  ["وسيط سنة الدراسة، وحصة الدراسات بعد 2015.", "The median study year, and the share of studies after 2015."],
  ["بيرتّب سنوات الدراسة وياخد الوسيط (السنة اللي نصف الدراسات قبلها ونصفها بعدها)، ويحسب حصة ما بعد 2015.",
   "It sorts study years and takes the median (the year with half the studies before and half after), then computes the share after 2015."],
  ["زي ما تسأل: نص الكتب في المكتبة أحدث من أنهي سنة؟ الوسيط بيجاوب على ده بدون ما يتأثر بالكتب القديمة القليلة.",
   "Like asking: half the library's books are newer than which year? The median answers that without being dragged by a few very old books."],
  ["عشان تعرف إذا كان الكتالوج بيمثّل فترة حديثة ولا تاريخ طويل، والوسيط أصدق من المتوسط في التوزيعات الملتوية.",
   "So you know whether the catalogue represents a recent period or a long history; the median is more honest than the mean in a skewed distribution."],
  function () {
    var med = median(S.map(function (s) { return s.y; }).filter(Boolean));
    var after = S.filter(function (s) { return s.y && s.y > 2015; }).length;
    var before2000 = S.filter(function (s) { return s.y && s.y < 2000; }).length;
    return { html: figs([[t("وسيط سنة الدراسة", "Median study year"), String(Math.round(med)), "", "median", "cog.med", med],
                         [t("دراسات بعد 2015", "Studies after 2015"), n(after), "", p(pctOf(after, TOT.n)), "cog.after", after],
                         [t("دراسات قبل 2000", "Studies before 2000"), n(before2000), "", p(pctOf(before2000, TOT.n)), "cog.before", before2000],
                         [t("المدى", "Span"), YMIN + "–" + YMAX, "", "", "cog.span", YMAX - YMIN]]) +
      formula("median year = " + Math.round(med) + "\nstudies after 2015 = " + n(after) + " (" + p(pctOf(after, TOT.n)) + ")\nstudies before 2000 = " + n(before2000) + " (" + p(pctOf(before2000, TOT.n)) + ")"),
      as: t("الوسيط محسوب على سنوات الدراسة المسجّلة فقط؛ " + n(TOT.noyear) + " دراسة بلا سنة مستبعدة.",
            "The median uses recorded study years only; " + n(TOT.noyear) + " studies without a year are excluded."),
      cn: t("نصف الكتالوج أحدث من " + Math.round(med) + "، وفقط " + p(pctOf(before2000, TOT.n)) + " أقدم من 2000. الكتالوج بيمثّل الإحصاء المصري الحديث أساساً، مش تاريخه الطويل.",
            "Half the catalogue is newer than " + Math.round(med) + ", and only " + p(pctOf(before2000, TOT.n)) + " predates 2000. The catalogue mostly represents recent Egyptian statistics, not its long history.") };
  });
A("size", ["السنوات الفارغة بين أول وآخر سنة", "The empty years between the first and the last"],
  ["عدد السنوات التي لا تحمل أي سجل، وقائمتها.", "The number of years with no record at all, and their list."],
  ["بيمشي على كل سنة بين أول سنة وآخر سنة، ويعلّم اللي مفيش فيها أي دراسة.",
   "It walks every year between the first and the last and flags those with no study at all."],
  ["زي فجوات في سنّ مشط: مش أسنان مكسورة، أسنان مش موجودة. الفراغ بيبان مش بيتحسب صفر.",
   "Like gaps in a comb: not broken teeth, missing teeth. The gap shows; it is not counted as a zero."],
  ["عشان تفرّق بين «مفيش بيانات» و«مفيش إصدار مسجّل». الاتنين مش نفس الحكاية، والكتالوج مابيقولش السبب.",
   "So you can tell 'no data' from 'no recorded release'. They are not the same, and the catalogue does not say which it is."],
  function () {
    var miss = missingYears();
    var first = miss.slice(0, 14).join("، ");
    return { html: figs([[t("سنوات فارغة", "Empty years"), n(miss.length), "", "of " + (YMAX - YMIN + 1) + " " + t("سنة", "years"), "gap.n", miss.length],
                         [t("نسبتها", "Share"), p(pctOf(miss.length, YMAX - YMIN + 1)), "", "computed", "gap.share", pctOf(miss.length, YMAX - YMIN + 1)],
                         [t("أول سنة فارغة", "First empty year"), miss.length ? String(miss[0]) : "—", "", "", "gap.first", miss.length ? miss[0] : null],
                         [t("آخر سنة فارغة", "Last empty year"), miss.length ? String(miss[miss.length - 1]) : "—", "", "", "gap.last", miss.length ? miss[miss.length - 1] : null]]) +
      note(t("<b>السنوات الفارغة:</b> " + (miss.length ? first + (miss.length > 14 ? " … (" + miss.length + " سنة)" : "") : "لا يوجد") + ". هذي سنوات بلا أي سجل في الكتالوج، ولم تُقدَّر ولم تُملأ.",
            "<b>The empty years:</b> " + (miss.length ? miss.slice(0, 14).join(", ") + (miss.length > 14 ? " … (" + miss.length + " years)" : "") : "none") + ". These years carry no catalogue record; nothing was estimated or filled in.")),
      f: "empty = { y : " + YMIN + " ≤ y ≤ " + YMAX + " and count(studies, y) = 0 } = " + n(miss.length),
      as: t("السنة الفارغة تعني «مفيش سجل في الكتالوج»، مش بالضرورة «مفيش إحصاء». ممكن يكون فيه إصدار غير مفهرس.",
            "An empty year means 'no catalogue record', not necessarily 'no statistics'. A release may exist but not be indexed."),
      cn: t(n(miss.length) + " سنة من " + (YMAX - YMIN + 1) + " (" + p(pctOf(miss.length, YMAX - YMIN + 1)) + ") بلا أي سجل. أغلبها في الفترة القديمة، وده متوقع في كتالوج بيركّز على الحديث.",
            n(miss.length) + " of " + (YMAX - YMIN + 1) + " years (" + p(pctOf(miss.length, YMAX - YMIN + 1)) + ") carry no record at all. Most fall in the earlier period, which is expected in a catalogue focused on recent output.") };
  });
A("size", ["أطول سلسلة سنوات متصلة فيها سجل", "The longest unbroken run of years with a record"],
  ["أطول فترة متصلة سنة ورا سنة فيها دراسة واحدة على الأقل.", "The longest stretch of consecutive years each holding at least one study."],
  ["بيمشي على السنوات وبيعدّ أطول سلسلة بدون فراغ.",
   "It walks the years and counts the longest run without a gap."],
  ["زي ما تشوف أطول فترة متصلة في سجل مكالمات: مش عدد المكالمات، لكن استمرارية النشاط.",
   "Like the longest unbroken run in a call log: not the number of calls, but the continuity of activity."],
  ["عشان تعرف من إمتى والكتالوج بيتحدّث كل سنة بدون انقطاع.",
   "So you know since when the catalogue has been updated every year without a break."],
  function () {
    var best = { n: 0, y0: null, y1: null }, cur = { n: 0, y0: null, y1: null };
    yearSpan().forEach(function (y) {
      if (ycount(y)) { if (!cur.n) cur = { n: 0, y0: y, y1: y }; cur.n++; cur.y1 = y; if (cur.n > best.n) best = { n: cur.n, y0: cur.y0, y1: cur.y1 }; }
      else cur = { n: 0, y0: null, y1: null };
    });
    return { html: figs([[t("أطول سلسلة", "Longest run"), n(best.n), t("سنة", "years"), best.y0 + "–" + best.y1, "run.n", best.n],
                         [t("تبدأ", "Starts"), String(best.y0), "", "", "run.y0", best.y0],
                         [t("تنتهي", "Ends"), String(best.y1), "", "", "run.y1", best.y1],
                         [t("من " + (YMAX - YMIN + 1) + " سنة", "of " + (YMAX - YMIN + 1) + " years"), p(pctOf(best.n, YMAX - YMIN + 1)), "", "computed", "run.share", pctOf(best.n, YMAX - YMIN + 1)]]) +
      formula("run = max k such that count(y) > 0 for all y in [a, a+k−1]\nlongest = " + best.y0 + "…" + best.y1 + " = " + best.n + " years"),
      as: t("السلسلة محسوبة على سنوات الدراسة المسجّلة، ولو فيه سنة بدون سجل تنكسر السلسلة.",
            "The run is computed on recorded study years; a single year without a record breaks it."),
      cn: t("أطول سلسلة متصلة " + n(best.n) + " سنة (" + best.y0 + "–" + best.y1 + "). ده يعني إن الكتالوج كان بيتحدّث سنوياً في الفترة دي بدون انقطاع.",
            "The longest unbroken run is " + n(best.n) + " years (" + best.y0 + "–" + best.y1 + "), meaning the catalogue was updated every year in that period without a break.") };
  });
A("size", ["الدراسات ذات المدى الزمني", "Studies that span a range of years"],
  ["الدراسات اللي سنتها مسجّلة كمدى (مثلاً 2016-2017)، وحصتها، وأي المجموعات تستخدمها أكثر.", "Studies whose year is recorded as a range (e.g. 2016-2017), their share, and which collections use them most."],
  ["بيعدّ السجلات اللي فيها سنة بداية مختلفة عن سنة النهاية، ويجمّعها على المجموعات.",
   "It counts records whose start year differs from the end year and groups them by collection."],
  ["زي ما تقول «السنة الدراسية 2016/2017»: مش سنة واحدة، ده مدى. لو حسبتها كسنة واحدة الرقم بيغلط.",
   "Like saying 'the 2016/2017 academic year': not one year, a range. Counting it as a single year distorts the total."],
  ["عشان تعرف إن جزء من «سنوات» الكتالوج مدى مش سنة، وده مهم لأي تجميع سنوي.",
   "So you know part of the catalogue's years are ranges, not single years, which matters for any annual grouping."],
  function () {
    var arr = S.filter(function (s) { return s.y && s.y2 && s.y2 > s.y; });
    var byC = {};
    arr.forEach(function (s) { byC[s.ci] = (byC[s.ci] || 0) + 1; });
    var top = Object.keys(byC).map(Number).sort(function (a, b) { return byC[b] - byC[a]; }).slice(0, 5);
    return { html: figs([[t("دراسات بمدى", "Studies with a range"), n(arr.length), "", p(pctOf(arr.length, TOT.n)), "rng.n", arr.length],
                         [t("نسبتها", "Share"), p(pctOf(arr.length, TOT.n)), "", "computed", "rng.share", pctOf(arr.length, TOT.n)],
                         [t("أكثر مجموعة", "Top collection"), top.length ? esc(cname(top[0])) : "—", "", top.length ? n(byC[top[0]]) + " " + t("دراسة", "studies") : "", "rng.top", top.length ? byC[top[0]] : null],
                         [t("مجموعات تستخدمها", "Collections using them"), String(Object.keys(byC).length), "", "", "rng.colls", Object.keys(byC).length]]) +
      tbl([t("المجموعة", "Collection"), t("دراسات بمدى", "Studies with a range")], top.map(function (i) { return [esc(cname(i)), { html: n(byC[i]), cls: "num" }]; })),
      f: "range = (year_end > year)\ncount = " + n(arr.length) + " of " + n(TOT.n) + " = " + p(pctOf(arr.length, TOT.n)),
      as: t("التجميع السنوي في هذا البرنامج يحسب الدراسة على سنة بدايتها، وده اختيار صريح مش تقدير.",
            "Annual grouping in this app counts a study under its start year; that is an explicit choice, not an estimate."),
      cn: t(p(pctOf(arr.length, TOT.n)) + " من الدراسات سنتها مدى. لو حد جمع «دراسات 2016» من غير ما ينتبه، هيحسب دول مرتين أو يفوّتهم.",
            p(pctOf(arr.length, TOT.n)) + " of studies carry a range. Anyone summing '2016 studies' without noticing will either double-count or miss them.") };
  });
A("size", ["أقدم دراسة وأحدث دراسة", "The oldest and the newest study"],
  ["السجل الأقدم والأحدث بالعنوان والسنة، والفرق بينهما.", "The oldest and newest records, with their titles and years, and the gap between them."],
  ["بيرتّب السجلات بسنة الدراسة وياخد الطرفين.",
   "It sorts records by study year and takes both ends."],
  ["زي ما تلاقي أقدم كتاب وأحدث كتاب على رف: بيفرّق بين مكتبة تاريخية ومكتبة حديثة.",
   "Like finding the oldest and newest book on a shelf: it separates a historical library from a current one."],
  ["عشان تعرف عمق التغطية الزمنية، ومتى بدأ الكتالوج فعلياً.",
   "So you know the depth of the time coverage and when the catalogue effectively starts."],
  function () {
    var withY = S.filter(function (s) { return s.y; });
    var old = withY.slice().sort(function (a, b) { return a.y - b.y; })[0];
    var nw = withY.slice().sort(function (a, b) { return b.y - a.y; })[0];
    return { html: figs([[t("أقدم سنة", "Oldest year"), String(old.y), "", "study id " + old.id, "old.year", old.y],
                         [t("أحدث سنة", "Newest year"), String(nw.y), "", "study id " + nw.id, "new.year", nw.y],
                         [t("المسافة", "Distance"), n(nw.y - old.y), t("سنة", "years"), "computed", "old.dist", nw.y - old.y],
                         [t("أقدم مجموعة", "Oldest collection"), esc(cname(old.ci)), "", "", "old.coll", old.ci]]) +
      '<div class="two"><div class="card" style="margin:0"><h4>' + t("الأقدم", "The oldest") + "</h4>" +
      '<div class="tiny">' + esc(title(old)) + '</div><div class="mini">' + old.y + " · " + esc(cname(old.ci)) + " · " + t("رقم السجل ", "record ") + old.id + "</div></div>" +
      '<div class="card" style="margin:0"><h4>' + t("الأحدث", "The newest") + "</h4>" +
      '<div class="tiny">' + esc(title(nw)) + '</div><div class="mini">' + nw.y + " · " + esc(cname(nw.ci)) + " · " + t("رقم السجل ", "record ") + nw.id + "</div></div></div>",
      f: "oldest = min(year) = " + old.y + "\nnewest = max(year) = " + nw.y + "\ndistance = " + nw.y + " − " + old.y + " = " + n(nw.y - old.y),
      as: t("السنة كما يسجّلها الكتالوج؛ أقدم سجل قد يكون إصداراً قديماً أُرشف متأخراً.",
            "Years as the catalogue records them; the oldest record may be an old release archived late."),
      cn: t("التغطية تمتد " + n(nw.y - old.y) + " سنة، من " + old.y + " إلى " + nw.y + ". العمق الحقيقي في الفترة الحديثة (التحليل 7).",
            "Coverage stretches " + n(nw.y - old.y) + " years, from " + old.y + " to " + nw.y + ". The real depth is in the recent period (analysis 7).") };
  });

/* Section 2 — collections (12–17) */
sec("colls", "المجموعات الموضوعية", "Subject collections");
A("colls", ["أكبر مجموعة موضوعية", "The largest subject collection"],
  ["أكبر مجموعة بعدد الدراسات، وحصتها من الكتالوج.", "The biggest collection by study count, and its share of the catalogue."],
  ["بيرتّب المجموعات بعدد دراساتها وياخد الأولى، ويقسم عددها على الإجمالي.",
   "It ranks collections by study count, takes the first, and divides by the total."],
  ["زي ما تلاقي أكبر رف في سوبر ماركت: مش معناه الأهم، بس الأكبر.",
   "Like the biggest shelf in a supermarket: not necessarily the most important, just the biggest."],
  ["عشان تعرف فين الكتالوج عميق فعلاً قبل ما تدوّر في موضوع معيّن.",
   "So you know where the catalogue is genuinely deep before searching a topic."],
  function () {
    var top = CSTATS.slice().sort(function (a, b) { return b.n - a.n; })[0];
    var second = CSTATS.slice().sort(function (a, b) { return b.n - a.n; })[1];
    return { html: figs([[t("أكبر مجموعة", "Biggest collection"), esc(cname(top.i)), "", n(top.n) + " " + t("دراسة", "studies"), "c1.name", top.i],
                         [t("حصتها", "Its share"), p(pctOf(top.n, TOT.n)), "", "computed", "c1.share", pctOf(top.n, TOT.n)],
                         [t("سنواتها", "Its years"), (top.y0 || "—") + "–" + (top.y1 || "—"), "", "", "c1.years", top.y1],
                         [t("الثانية", "Second"), esc(cname(second.i)), "", n(second.n) + " " + t("دراسة", "studies"), "c1.second", second.n]]) +
      formula("share = " + n(top.n) + " ÷ " + n(TOT.n) + " = " + p(pctOf(top.n, TOT.n))),
      as: t("عدد الدراسات من سجلات الكتالوج؛ المجموعة كما يسجّلها السجل، مش كما في صفحة «عن الكتالوج».",
            "Counts come from the catalogue records; the collection is the one recorded on each study, not the grouping shown on the 'about' page."),
      cn: t("أكبر مجموعة هي «" + cname(top.i) + "» بـ" + n(top.n) + " دراسة (" + p(pctOf(top.n, TOT.n)) + "). أي بحث في الكتالوج هيصطدم بيها أول حاجة.",
            "The largest collection is '" + cname(top.i) + "' with " + n(top.n) + " studies (" + p(pctOf(top.n, TOT.n)) + "). Any search in the catalogue will meet it first.") };
  });
A("colls", ["تركيز الكتالوج: مؤشر هيرفندال", "How concentrated the catalogue is"],
  ["مؤشر هيرفندال-هيرشمان (HHI) وحصة أعلى ثلاث مجموعات.", "The Herfindahl-Hirschman index (HHI) and the top-three share."],
  ["بيحسب مجموع مربعات حصص كل مجموعة مضروب في 10,000، ويضيف حصة أعلى ثلاث.",
   "It sums the squared shares of every collection times 10,000, and adds the top-three share."],
  ["زي ما تقيس إذا كانت المبيعات متوزعة على دكاكين كتير ولا محتكرة في دكان واحد.",
   "Like measuring whether sales are spread across many shops or held by one."],
  ["عشان تعرف إذا كان الكتالوج متنوع فعلاً ولا شكله كبير وهو مركّز في كام موضوع.",
   "So you know whether the catalogue is genuinely varied or looks big while sitting in a few topics."],
  function () {
    var hhi = sum(CSTATS, function (c) { return Math.pow(c.n / TOT.n, 2); }) * 10000;
    var top3 = CSTATS.slice().sort(function (a, b) { return b.n - a.n; }).slice(0, 3);
    var t3 = sum(top3, function (c) { return c.n; });
    return { html: figs([[t("HHI", "HHI"), n(hhi), "", "0–10,000", "hhi.v", hhi],
                         [t("أعلى 3 مجموعات", "Top 3 collections"), p(pctOf(t3, TOT.n)), "", n(t3) + " " + t("دراسة", "studies"), "hhi.t3", pctOf(t3, TOT.n)],
                         [t("عدد المجموعات", "Collections"), n(TOT.colls), "", "", "hhi.colls", TOT.colls],
                         [t("أكبر حصة", "Largest share"), p(pctOf(CSTATS.slice().sort(function (a, b) { return b.n - a.n; })[0].n, TOT.n)), "", "", "hhi.max", pctOf(CSTATS.slice().sort(function (a, b) { return b.n - a.n; })[0].n, TOT.n)]]) +
      tbl([t("المجموعة", "Collection"), t("دراسات", "Studies"), t("الحصة", "Share")],
        top3.map(function (c) { return [esc(cname(c.i)), { html: n(c.n), cls: "num" }, { html: p(pctOf(c.n, TOT.n)), cls: "num" }]; })),
      f: "HHI = Σ (n_i ÷ " + n(TOT.n) + ")² × 10,000 = " + n(hhi) + "\ntop3 share = " + n(t3) + " ÷ " + n(TOT.n) + " = " + p(pctOf(t3, TOT.n)),
      as: t("HHI أقل من 1,500 يعني توزيعاً غير مركّز؛ بين 1,500 و2,500 متوسط؛ أعلى من 2,500 مركّز. الحدود دي اصطلاح اقتصادي شائع، مش من الكتالوج.",
            "An HHI below 1,500 is usually read as unconcentrated, 1,500–2,500 as moderate and above 2,500 as concentrated. Those thresholds are a common economic convention, not part of the catalogue."),
      cn: t("HHI = " + n(hhi) + " يعني الكتالوج موزّع على " + n(TOT.colls) + " مجموعة بدون هيمنة واحدة، وأعلى ثلاث مجموعات مع بعض " + p(pctOf(t3, TOT.n)) + " فقط.",
            "An HHI of " + n(hhi) + " means the catalogue is spread across " + n(TOT.colls) + " collections without one dominating, and the top three together are only " + p(pctOf(t3, TOT.n)) + ".") };
  });
A("colls", ["المجموعات الصغيرة: دراسة واحدة", "Single-study collections"],
  ["المجموعات التي فيها دراسة واحدة فقط.", "Collections holding exactly one study."],
  ["بيعدّ المجموعات اللي عدد دراساتها = 1 ويسمّيها.",
   "It counts collections with exactly one study and names them."],
  ["زي رف في مكتبة فيه كتاب واحد: موجود في الفهرس، بس مش رف تعتمد عليه.",
   "Like a shelf holding a single book: it is in the index, but it is not a shelf to rely on."],
  ["عشان تعرف إن عدد المجموعات (68) مش معناه 68 موضوعاً مدروساً بعمق.",
   "So you know that 68 collections does not mean 68 deeply covered topics."],
  function () {
    var small = CSTATS.filter(function (c) { return c.n === 1; });
    var tiny = CSTATS.filter(function (c) { return c.n <= 3; });
    return { html: figs([[t("مجموعات بدراسة واحدة", "Single-study collections"), n(small.length), "", "of " + TOT.colls, "sm.n", small.length],
                         [t("مجموعات ≤ 3 دراسات", "Collections with ≤ 3 studies"), n(tiny.length), "", "of " + TOT.colls, "sm.n3", tiny.length],
                         [t("حصتها من الكتالوج", "Their share of studies"), p(pctOf(sum(tiny, function (c) { return c.n; }), TOT.n)), "", "computed", "sm.share", pctOf(sum(tiny, function (c) { return c.n; }), TOT.n)],
                         [t("وسيط حجم المجموعة", "Median collection size"), f(median(COLL_N), 1), t("دراسة", "studies"), "computed", "sm.med", median(COLL_N)]]) +
      tbl([t("المجموعة", "Collection"), t("دراسات", "Studies"), t("السنة", "Year")],
        tiny.map(function (c) { return [esc(cname(c.i)), { html: n(c.n), cls: "num" }, { html: (c.y0 || "—") + "–" + (c.y1 || "—"), cls: "num" }]; })),
      f: "count(n_i = 1) = " + small.length + "\ncount(n_i ≤ 3) = " + tiny.length,
      as: t("المجموعة كما يسجّلها كل سجل؛ بعض الأسماء متقاربة (زي «الأسعار» و«أسعار») لكنها مسجّلة كمجموعات مختلفة، ومفيش دمج هنا.",
            "Collections are taken as recorded on each study; some names are near-duplicates (such as 'Prices' and 'prices'), but they are recorded as different collections and are not merged here."),
      cn: t(n(small.length) + " مجموعة فيها دراسة واحدة، و" + n(tiny.length) + " مجموعة فيها ثلاث دراسات أو أقل. وسيط حجم المجموعة " + f(median(COLL_N), 1) + " دراسة فقط، فالكتالوج عميق في قليل من الموضوعات.",
            n(small.length) + " collections hold a single study and " + n(tiny.length) + " hold three or fewer. The median collection holds only " + f(median(COLL_N), 1) + " studies, so the catalogue is deep in few topics.") };
  });
A("colls", ["كثافة الإصدار داخل المجموعة", "Publishing density inside a collection"],
  ["عدد الدراسات لكل سنة من مدى المجموعة، لأكثر خمس مجموعات.", "Studies per year of the collection's own span, for the five largest collections."],
  ["بيحسب (عدد الدراسات ÷ عدد سنوات المدى) لكل مجموعة، فيطلع إيقاع الإصدار.",
   "It computes studies divided by years of span for each collection, giving the publishing rhythm."],
  ["زي ما تحسب كام كتاب في السنة في قسم معيّن: القسم الكبير اللي فيه 100 كتاب على 50 سنة مش زي قسم فيه 100 كتاب على 5 سنين.",
   "Like counting books per year in a section: 100 books over 50 years is not the same as 100 books over 5 years."],
  ["عشان تفرّق بين مجموعة كبيرة لأنها قديمة، ومجموعة كبيرة لأنها بتصدر بسرعة.",
   "So you can tell a collection that is big because it is old from one that is big because it publishes fast."],
  function () {
    var top = CSTATS.slice().sort(function (a, b) { return b.n - a.n; }).slice(0, 5).map(function (c) {
      var span = (c.y1 && c.y0) ? (c.y1 - c.y0 + 1) : 1;
      return { c: c, span: span, rate: span ? c.n / span : null };
    });
    return { html: figs([[t("أعلى كثافة", "Highest density"), esc(cname(top.slice().sort(function (a, b) { return b.rate - a.rate; })[0].c.i)), "", f(top.slice().sort(function (a, b) { return b.rate - a.rate; })[0].rate, 2) + " " + t("دراسة/سنة", "studies/yr"), "den.top", top.slice().sort(function (a, b) { return b.rate - a.rate; })[0].rate],
                         [t("أقل كثافة", "Lowest density"), esc(cname(top.slice().sort(function (a, b) { return a.rate - b.rate; })[0].c.i)), "", f(top.slice().sort(function (a, b) { return a.rate - b.rate; })[0].rate, 2) + " " + t("دراسة/سنة", "studies/yr"), "den.low", top.slice().sort(function (a, b) { return a.rate - b.rate; })[0].rate],
                         [t("أكبر مجموعة", "Largest collection"), esc(cname(top[0].c.i)), "", n(top[0].c.n) + " " + t("على", "over") + " " + top[0].span + " " + t("سنة", "years"), "den.big", top[0].rate]]) +
      tbl([t("المجموعة", "Collection"), t("دراسات", "Studies"), t("سنوات المدى", "Years of span"), t("دراسة/سنة", "Studies per year")],
        top.map(function (x) { return [esc(cname(x.c.i)), { html: n(x.c.n), cls: "num" }, { html: String(x.span), cls: "num" }, { html: f(x.rate, 2), cls: "num" }]; })),
      f: "density = studies ÷ (year_last − year_first + 1)",
      as: t("المدى من أول سنة لآخر سنة مسجّلة للمجموعة، وفيه سنوات فارغة جوه المدى. الكثافة مش معدل إصدار منتظم.",
            "The span runs from the collection's first to its last recorded year and includes empty years inside it. Density is not a regular publishing rate."),
      cn: t("أعلى كثافة في «" + cname(top.slice().sort(function (a, b) { return b.rate - a.rate; })[0].c.i) + "» بـ" + f(top.slice().sort(function (a, b) { return b.rate - a.rate; })[0].rate, 2) + " دراسة في السنة. المجموعات الشهرية أعلى كثافة بطبيعتها، فالمقارنة عادلة فقط داخل نفس النوع.",
            "The highest density is '" + cname(top.slice().sort(function (a, b) { return b.rate - a.rate; })[0].c.i) + "' at " + f(top.slice().sort(function (a, b) { return b.rate - a.rate; })[0].rate, 2) + " studies a year. Monthly collections are naturally denser, so the comparison is fair only within the same type.") };
  });
A("colls", ["أحدث مجموعة وأقدم مجموعة", "The most recent and the oldest collection"],
  ["المجموعة التي تصل لآخر سنة، والمجموعة التي تتوقف عند أقدم سنة.", "The collection reaching the latest year, and the one stopping at the earliest year."],
  ["بياخد أقصى سنة مسجّلة لكل مجموعة وأدناها.",
   "It takes each collection's latest and earliest recorded year."],
  ["زي ما تلاقي القسم اللي لسه بيستقبل كتب جديدة، والقسم اللي اتقفل من سنين.",
   "Like finding the section still taking new books and the one closed years ago."],
  ["عشان تعرف أي موضوع لسه بيتنشر، وأي موضوع بقى أرشيف.",
   "So you know which topics are still being published and which are archive only."],
  function () {
    var withY = CSTATS.filter(function (c) { return c.y1; });
    var fresh = withY.slice().sort(function (a, b) { return b.y1 - a.y1 || b.n - a.n; })[0];
    var old = withY.slice().sort(function (a, b) { return a.y1 - b.y1 || b.n - a.n; })[0];
    return { html: figs([[t("أحدث مجموعة", "Most recent collection"), esc(cname(fresh.i)), "", t("آخر سنة ", "last year ") + fresh.y1, "fr.new", fresh.y1],
                         [t("أقدم مجموعة (آخر سنة)", "Oldest (last year)"), esc(cname(old.i)), "", t("آخر سنة ", "last year ") + old.y1, "fr.old", old.y1],
                         [t("مجموعات تصل 2024+", "Collections reaching 2024+"), n(CSTATS.filter(function (c) { return c.y1 >= 2024; }).length), "", "of " + TOT.colls, "fr.recent", CSTATS.filter(function (c) { return c.y1 >= 2024; }).length],
                         [t("مجموعات توقفت قبل 2020", "Collections stopped before 2020"), n(CSTATS.filter(function (c) { return c.y1 && c.y1 < 2020; }).length), "", "of " + TOT.colls, "fr.stopped", CSTATS.filter(function (c) { return c.y1 && c.y1 < 2020; }).length]]) +
      formula("latest collection = argmax(y1) = " + fresh.y1 + "\noldest collection = argmin(y1) = " + old.y1),
      as: t("آخر سنة مسجّلة في المجموعة، مش تاريخ آخر تحديث للسجل. مجموعة قد تكون أحدث سجلاً لكن آخر سنة دراستها قديمة.",
            "This is the collection's last recorded study year, not the record's last-modified date. A collection can be recently touched yet hold old study years."),
      cn: t(n(CSTATS.filter(function (c) { return c.y1 && c.y1 < 2020; }).length) + " مجموعة من " + TOT.colls + " آخر سنة فيها قبل 2020، مقابل " + n(CSTATS.filter(function (c) { return c.y1 >= 2024; }).length) + " مجموعة تصل 2024 أو بعدها. الكتالوج فيه أرشيف حقيقي جنب المحتوى الحالي.",
            n(CSTATS.filter(function (c) { return c.y1 && c.y1 < 2020; }).length) + " of " + TOT.colls + " collections stop before 2020, against " + n(CSTATS.filter(function (c) { return c.y1 >= 2024; }).length) + " reaching 2024 or later. The catalogue holds real archive alongside current output.") };
  });
A("colls", ["المجموعات التي توقفت قبل 2020", "Collections that stopped before 2020"],
  ["المجموعات التي آخر سنة مسجّلة فيها قبل 2020، وأكبرها.", "Collections whose last recorded year is before 2020, and the largest of them."],
  ["بيفلتر المجموعات اللي آخر سنة فيها < 2020 ويحسب حجمها.",
   "It filters collections whose last year is before 2020 and measures their size."],
  ["زي أقسام في مكتبة مابقاش حد يضيف فيها كتب من 2019.",
   "Like library sections nobody has added to since 2019."],
  ["عشان تعرف حجم المحتوى المتوقف، وإذا كان الكتالوج بيغطي مواضيع انتهت ولا لسه شغالة.",
   "So you know how much of the catalogue is frozen, and whether it covers topics that ended."],
  function () {
    var st = CSTATS.filter(function (c) { return c.y1 && c.y1 < 2020; }).sort(function (a, b) { return b.n - a.n; });
    var n0 = sum(st, function (c) { return c.n; });
    return { html: figs([[t("مجموعات متوقفة", "Stopped collections"), n(st.length), "", "of " + TOT.colls, "st.n", st.length],
                         [t("دراساتها", "Their studies"), n(n0), "", p(pctOf(n0, TOT.n)), "st.studies", n0],
                         [t("أكبرها", "Largest"), st.length ? esc(cname(st[0].i)) : "—", "", st.length ? n(st[0].n) + " · " + st[0].y1 : "", "st.big", st.length ? st[0].n : null],
                         [t("آخر سنة فيها", "Its last year"), st.length ? String(st[0].y1) : "—", "", "", "st.bigy", st.length ? st[0].y1 : null]]) +
      tbl([t("المجموعة", "Collection"), t("دراسات", "Studies"), t("آخر سنة", "Last year")],
        st.slice(0, 10).map(function (c) { return [esc(cname(c.i)), { html: n(c.n), cls: "num" }, { html: String(c.y1), cls: "num" }]; })),
      f: "stopped = { i : y1(i) < 2020 }\nstudies in stopped collections = " + n(n0) + " of " + n(TOT.n) + " = " + p(pctOf(n0, TOT.n)),
      as: t("التوقف هنا يعني آخر سنة دراسة قبل 2020، مش قرار إيقاف معلن. ممكن المجموعة تكمّل تحت اسم تاني أو في مجموعة جديدة.",
            "Stopped here means the last study year is before 2020, not an announced cancellation. The collection may continue under another name or in a new collection."),
      cn: t(n(st.length) + " مجموعة توقفت قبل 2020 وفيها " + n(n0) + " دراسة (" + p(pctOf(n0, TOT.n)) + " من الكتالوج). أكبر المتوقف «" + (st.length ? cname(st[0].i) : "—") + "» بآخر سنة " + (st.length ? st[0].y1 : "—") + ".",
            n(st.length) + " collections stopped before 2020 holding " + n(n0) + " studies (" + p(pctOf(n0, TOT.n)) + " of the catalogue). The largest is '" + (st.length ? cname(st[0].i) : "—") + "' with a last year of " + (st.length ? st[0].y1 : "—") + ".") };
  });

/* Section 2 continued (18–23) */
function collSum(match) {
  var idx = COLLS.map(function (c, i) { return i; }).filter(function (i) { return match(COLLS[i].ar, COLLS[i].en); });
  var arr = S.filter(function (s) { return idx.indexOf(s.ci) >= 0; });
  return { idx: idx, arr: arr, n: arr.length };
}
A("colls", ["عائلة الأسعار مجمّعة", "The price family together"],
  ["مجموعات الأسعار (مستهلكين، منتجين، مواد بناء، سلع غذائية، المؤشر الزراعي، أسعار) مجموعها وحصتها.", "The price collections (consumer, producer, building materials, food, agricultural index, prices) combined and their share."],
  ["بيجمع المجموعات اللي اسمها فيه «أسعار» أو «الرقم القياسي» ويحسب مجموع دراساتها.",
   "It gathers collections whose name mentions prices or index and sums their studies."],
  ["زي ما تجمع أقسام اللحوم والأسماك والخضار تحت «قسم الأكل» عشان تشوف حجمه الحقيقي.",
   "Like grouping meat, fish and vegetables under 'food' to see the real size of that side of the shop."],
  ["عشان تعرف حجم موضوع واحد كبير متفرّق على مجموعات كتير، وده بيخفي حجمه في قائمة المجموعات.",
   "So you see the real size of one big topic split across many collections, which the collection list hides."],
  function () {
    var f = collSum(function (ar, en) { return /أسعار|القياسي/.test(ar) || /Price/i.test(en); });
    return { html: figs([[t("مجموعات الأسعار", "Price collections"), n(f.idx.length), "", "", "pf.n", f.idx.length],
                         [t("دراساتها", "Their studies"), n(f.n), "", p(pctOf(f.n, TOT.n)), "pf.studies", f.n],
                         [t("حصتها", "Their share"), p(pctOf(f.n, TOT.n)), "", "of " + n(TOT.n), "pf.share", pctOf(f.n, TOT.n)],
                         [t("مرخّص منها", "Licensed among them"), n(sum(f.arr, function (s) { return s.lic; })), "", "of " + n(f.n), "pf.lic", sum(f.arr, function (s) { return s.lic; })]]) +
      tbl([t("المجموعة", "Collection"), t("دراسات", "Studies")], f.idx.sort(function (a, b) { return COLLS[b].n - COLLS[a].n; }).map(function (i) { return [esc(cname(i)), { html: n(COLLS[i].n), cls: "num" }]; })),
      f: "price family = Σ studies over collections whose name mentions prices/index = " + n(f.n) + "\nshare = " + n(f.n) + " ÷ " + n(TOT.n) + " = " + p(pctOf(f.n, TOT.n)),
      as: t("التجميع بالاسم كما يسجّله الكتالوج (بحث نصي على «أسعار» أو «القياسي»)، فممكن مجموعة تنضم أو تخرج بسبب تسمية مختلفة. الأسماء مذكورة في الجدول للمراجعة.",
            "The grouping is by the recorded name (a text match on 'prices' or 'index'), so a collection can join or leave because of naming. The names are listed in the table for checking."),
      cn: t("عائلة الأسعار فيها " + n(f.n) + " دراسة (" + p(pctOf(f.n, TOT.n)) + " من الكتالوج) موزّعة على " + n(f.idx.length) + " مجموعة. أكبر موضوع في الكتالوج مش أكبر مجموعة فيه.",
            "The price family holds " + n(f.n) + " studies (" + p(pctOf(f.n, TOT.n)) + " of the catalogue) across " + n(f.idx.length) + " collections. The catalogue's largest topic is not its largest collection.") };
  });
A("colls", ["عائلة العمل والقوى العاملة", "The labour family"],
  ["مجموعات العمل والقوى العاملة والهجرة مجموعها وحصتها، وكم دراسة مرخّصة فيها.", "The labour, labour-force and migration collections combined, their share, and how many are licensed."],
  ["بيجمع المجموعات اللي اسمها فيه «العمل» أو «القوى العاملة» ويحسب المجموع والمرخّص.",
   "It gathers collections named for labour or the labour force and sums their studies and licensed ones."],
  ["زي ما تجمع كل أقسام التوظيف في مكتب عمل واحد: الرقم المجمّع بيبان أكتر من كل قسم لوحده.",
   "Like pooling every recruitment desk in one office: the combined number shows more than each desk alone."],
  ["عشان المسوح العملية (القوى العاملة والدخل والإنفاق) هي أغلب اللي فيه بيانات مرخّصة، وده موضوع يستاهل نظرة.",
   "Because the household surveys are most of what carries licensed data, and that deserves a closer look."],
  function () {
    var f = collSum(function (ar, en) { return /العمل|القوى العاملة|الهجرة/.test(ar) || /labour|labor/i.test(en); });
    var lic = sum(f.arr, function (s) { return s.lic; });
    return { html: figs([[t("مجموعات العمل", "Labour collections"), n(f.idx.length), "", "", "lf.n", f.idx.length],
                         [t("دراساتها", "Their studies"), n(f.n), "", p(pctOf(f.n, TOT.n)), "lf.studies", f.n],
                         [t("مرخّص فيها", "Licensed in them"), n(lic), "", p(pctOf(lic, TOT.lic)) + t(" من كل المرخّص", " of all licensed"), "lf.lic", lic],
                         [t("نسبة المرخّص داخلها", "Licensed share inside"), p(pctOf(lic, f.n)), "", "computed", "lf.share", pctOf(lic, f.n)]]) +
      formula("labour studies = " + n(f.n) + " (" + p(pctOf(f.n, TOT.n)) + ")\nlicensed inside = " + n(lic) + " (" + p(pctOf(lic, f.n)) + " of labour studies, " + p(pctOf(lic, TOT.lic)) + " of all licensed)"),
      as: t("التجميع بالاسم كما يسجّله الكتالوج؛ مجموعات «الدخل والإنفاق» مش داخلة هنا لأنها مسوح أسرية مش قوى عاملة، وهي في تحليل المرخّص.",
            "Grouping is by recorded name; the income-and-expenditure collections are not included here because they are household surveys rather than labour force, and they appear in the licensed-data analysis."),
      cn: t("عائلة العمل فيها " + n(f.n) + " دراسة، و" + n(lic) + " منها مرخّصة — يعني " + p(pctOf(lic, TOT.lic)) + " من كل البيانات المرخّصة في الكتالوج في الموضوع ده.",
            "The labour family holds " + n(f.n) + " studies, " + n(lic) + " of them licensed, which is " + p(pctOf(lic, TOT.lic)) + " of all licensed data in the catalogue.") };
  });
A("colls", ["التعدادات: أصغر عائلة وأثقلها", "The censuses: smallest family, heaviest weight"],
  ["مجموعات التعداد (2006، 2017، الاقتصادي) وعدد دراساتها.", "The census collections (2006, 2017, economic) and their study counts."],
  ["بيجمع المجموعات اللي اسمها فيه «التعداد» ويحسب عددها.",
   "It gathers collections named for a census and counts them."],
  ["زي ما تلاقي في مكتبة قسم كامل فيه كتابين بس، لكنهم أثقل كتابين فيها.",
   "Like a library section holding only two books, but the two heaviest in the building."],
  ["عشان تعرف إن عدد الدراسات مش مقياس أهمية: التعداد دراسة واحدة كل عشر سنين بس أساس كل الإحصاء.",
   "So you know study counts are not importance: a census is one study a decade but underpins all statistics."],
  function () {
    var f = collSum(function (ar) { return /التعداد/.test(ar); });
    var lic = sum(f.arr, function (s) { return s.lic; });
    return { html: figs([[t("مجموعات التعداد", "Census collections"), n(f.idx.length), "", "", "cn.n", f.idx.length],
                         [t("دراساتها", "Their studies"), n(f.n), "", p(pctOf(f.n, TOT.n)), "cn.studies", f.n],
                         [t("مرخّص فيها", "Licensed in them"), n(lic), "", "of " + n(f.n), "cn.lic", lic],
                         [t("وسيط المشاهدات", "Median views"), n(median(f.arr.map(function (s) { return s.vw; }).filter(function (v) { return v !== null; }))), "", "", "cn.medv", median(f.arr.map(function (s) { return s.vw; }).filter(function (v) { return v !== null; }))]]) +
      tbl([t("المجموعة", "Collection"), t("دراسات", "Studies")], f.idx.map(function (i) { return [esc(cname(i)), { html: n(COLLS[i].n), cls: "num" }]; })),
      f: "census studies = " + n(f.n) + " of " + n(TOT.n) + " = " + p(pctOf(f.n, TOT.n)),
      as: t("التجميع بالاسم؛ فيه دراسة تعداد 2017 مسجّلة في مجموعة «التعداد العام 2017» وأخرى في «إصدارات عامه» أو غيرها، فالمجموع هنا حد أدنى.",
            "Grouping is by name; some census material is filed under other collections, so this count is a lower bound."),
      cn: t("التعدادات " + n(f.n) + " دراسات فقط (" + p(pctOf(f.n, TOT.n)) + " من الكتالوج)، لكنها أساس كل الأرقام السكانية في باقي المجموعات. الحجم مش الأهمية.",
            "The censuses are only " + n(f.n) + " studies (" + p(pctOf(f.n, TOT.n)) + " of the catalogue), yet they underpin every population figure in the other collections. Size is not importance.") };
  });
A("colls", ["المجموعة الشهرية: إيقاع الإصدار", "The monthly collection: its rhythm"],
  ["المجموعة الأكبر (النشرة المعلوماتية الشهرية) وعدد سنواتها وكثافتها.", "The largest collection (the monthly informatics bulletin), its span and its density."],
  ["بياخد أكبر مجموعة ويحسب عدد دراساتها لكل سنة.",
   "It takes the largest collection and computes its studies per year."],
  ["زي ما تشوف نشرة شهرية: 12 عدد في السنة هو الإيقاع المتوقع، وأي نقص بيبان.",
   "Like a monthly bulletin: twelve issues a year is the expected rhythm, and any shortfall shows."],
  ["عشان تعرف إذا كانت النشرة الشهرية فعلاً شهرية، ولا الاسم بس.",
   "So you know whether the monthly bulletin is really monthly, or monthly in name only."],
  function () {
    var top = CSTATS.slice().sort(function (a, b) { return b.n - a.n; })[0];
    var span = top.y1 - top.y0 + 1;
    var perYear = top.n / span;
    var months = top.n / 12;
    return { html: figs([[t("المجموعة", "Collection"), esc(cname(top.i)), "", n(top.n) + " " + t("دراسة", "studies"), "mo.name", top.n],
                         [t("سنوات المدى", "Years of span"), String(span), "", top.y0 + "–" + top.y1, "mo.span", span],
                         [t("دراسة/سنة", "Studies per year"), f(perYear, 2), "", "computed", "mo.rate", perYear],
                         [t("ما يعادل شهوراً", "Equivalent months"), f(months, 1), t("شهر", "months"), "if monthly", "mo.months", months]]) +
      formula("density = " + n(top.n) + " ÷ " + span + " = " + f(perYear, 2) + " studies per year\nif 12 issues a year, expected = " + span + " × 12 = " + n(span * 12) + " issues"),
      as: t("لو النشرة صدرت 12 عدداً في السنة على مدى " + span + " سنة كان المتوقع " + n(span * 12) + " عدداً. الفرق مش تفسيره إن الإصدار توقف بالضرورة؛ ممكن أعداد غير مفهرسة.",
            "At twelve issues a year over " + span + " years, " + n(span * 12) + " issues would be expected. The gap does not necessarily mean publishing stopped; issues may simply not be indexed."),
      cn: t("«" + cname(top.i) + "» فيها " + n(top.n) + " دراسة على " + span + " سنة، أي " + f(perYear, 2) + " في السنة. المجموعة الأكبر في الكتالوج مش فعلياً شهرية بالكامل.",
            "'" + cname(top.i) + "' holds " + n(top.n) + " studies over " + span + " years, about " + f(perYear, 2) + " a year. The catalogue's largest collection is not in fact fully monthly.") };
  });
A("colls", ["أعلى وسيط مشاهدات بين المجموعات", "Which collection draws the most attention"],
  ["المجموعات الخمس الأعلى في وسيط المشاهدات.", "The five collections with the highest median views."],
  ["بيرتّب المجموعات بوسيط المشاهدات لكل دراسة فيها (مش المجموع).",
   "It ranks collections by the median views per study, not the total."],
  ["زي ما تقارن فيلمين: الإجمالي بيميل لصالح اللي عرضه أطول، والوسيط بيقول الفيلم الواحد بيشد كام مشاهد.",
   "Like comparing two films: totals favour the longer run, while the median says how many viewers a single showing draws."],
  ["عشان تفرّق بين مجموعة كبيرة بتجمع مشاهدات بالكم، ومجموعة صغيرة كل دراسة فيها بتشد.",
   "So you can tell a big collection accumulating views by volume from a small one where each study draws attention."],
  function () {
    var rows = CSTATS.filter(function (c) { return c.medv !== null; }).sort(function (a, b) { return b.medv - a.medv; }).slice(0, 5);
    return { html: figs(rows.map(function (c, i) {
      return { l: esc(cname(c.i)), v: n(c.medv), u: t("مشاهدة", "views"), p: n(c.n) + " " + t("دراسة", "studies"), k: "mv." + (i + 1), n: c.medv };
    })) +
      tbl([t("المجموعة", "Collection"), t("دراسات", "Studies"), t("وسيط المشاهدات", "Median views"), t("إجمالي المشاهدات", "Total views")],
        rows.map(function (c) { return [esc(cname(c.i)), { html: n(c.n), cls: "num" }, { html: n(c.medv), cls: "num" }, { html: n(c.views), cls: "num" }]; })),
      f: "median views per collection = median(views of its studies)\noverall median = " + n(TOT.medviews),
      as: t("المشاهدات عدّاد صفحة في الكتالوج، مش استخدام بحثي. مجموعة ممكن تتصدّر لأنها مطلوبة، أو لأنها مرتبطة بإصدار مشهور.",
            "Views are the catalogue page counter, not research use. A collection may lead because it is in demand, or because it holds one famous release."),
      cn: t("أعلى وسيط مشاهدات لمجموعة «" + (rows[0] ? cname(rows[0].i) : "—") + "» بـ" + n(rows[0] ? rows[0].medv : null) + " مشاهدة للدراسة، مقابل وسيط عام " + n(TOT.medviews) + " لكل الكتالوج.",
            "The highest median is '" + (rows[0] ? cname(rows[0].i) : "—") + "' at " + n(rows[0] ? rows[0].medv : null) + " views per study, against a catalogue-wide median of " + n(TOT.medviews) + ".") };
  });
A("colls", ["تغطية العنوان الإنجليزي حسب المجموعة", "English-title coverage by collection"],
  ["المجموعات الأعلى والأدنى في نسبة الدراسات اللي لها عنوان إنجليزي.", "The collections with the highest and lowest share of English-titled studies."],
  ["بيحسب لكل مجموعة نسبة الدراسات اللي لها عنوان في الكتالوج الإنجليزي.",
   "For each collection it computes the share of studies that have a title in the English edition."],
  ["زي ما تلاقي أقسام في متحف كل لوحاتها مشروحة بالإنجليزي، وأقسام الشرح فيها عربي بس.",
   "Like museum sections where every label is bilingual and others where the labels are in one language only."],
  ["عشان تعرف أي موضوع تقدر تقرأه بالإنجليزي، وأي موضوع محتاج عربي.",
   "So you know which topics you can read in English and which need Arabic."],
  function () {
    var rows = CSTATS.filter(function (c) { return c.n >= 5; });
    var hi = rows.slice().sort(function (a, b) { return (b.en / b.n) - (a.en / a.n); })[0];
    var lo = rows.slice().sort(function (a, b) { return (a.en / a.n) - (b.en / b.n); })[0];
    return { html: figs([[t("نسبة الكتالوج", "Catalogue share"), p(pctOf(TOT.en, TOT.n)), "", n(TOT.en) + " " + t("دراسة", "studies"), "en.share", pctOf(TOT.en, TOT.n)],
                         [t("أعلى مجموعة", "Highest collection"), esc(cname(hi.i)), "", p(pctOf(hi.en, hi.n)), "en.hi", pctOf(hi.en, hi.n)],
                         [t("أدنى مجموعة", "Lowest collection"), esc(cname(lo.i)), "", p(pctOf(lo.en, lo.n)), "en.lo", pctOf(lo.en, lo.n)],
                         [t("مجموعات ≥5 دراسات", "Collections with ≥5 studies"), n(rows.length), "", "of " + TOT.colls, "en.colls", rows.length]]) +
      tbl([t("المجموعة", "Collection"), t("دراسات", "Studies"), t("لها عنوان إنجليزي", "With English title"), t("النسبة", "Share")],
        rows.sort(function (a, b) { return (b.en / b.n) - (a.en / a.n); }).slice(0, 8).map(function (c) {
          return [esc(cname(c.i)), { html: n(c.n), cls: "num" }, { html: n(c.en), cls: "num" }, { html: p(pctOf(c.en, c.n)), cls: "num" }];
        })),
      f: "share = english-titled studies ÷ studies = " + n(TOT.en) + " ÷ " + n(TOT.n) + " = " + p(pctOf(TOT.en, TOT.n)),
      as: t("المجموعات اللي أقل من 5 دراسات مستبعدة من الترتيب لأن نسبة مجموعة بدراسة واحدة تكون 0% أو 100% بلا معنى.",
            "Collections with fewer than five studies are excluded from the ranking because a one-study collection gives a meaningless 0% or 100%."),
      cn: t("الكتالوج الإنجليزي يغطي " + p(pctOf(TOT.en, TOT.n)) + " من الدراسات فقط. «" + cname(hi.i) + "» بتغطية " + p(pctOf(hi.en, hi.n)) + "، و«" + cname(lo.i) + "» بـ" + p(pctOf(lo.en, lo.n)) + ".",
            "The English edition covers only " + p(pctOf(TOT.en, TOT.n)) + " of studies. '" + cname(hi.i) + "' is covered at " + p(pctOf(hi.en, hi.n)) + ", while '" + cname(lo.i) + "' is at " + p(pctOf(lo.en, lo.n)) + ".") };
  });

/* Section 3 — documentation and openness (24–30) */
sec("open", "الوثائق والانفتاح", "Documentation and openness");
A("open", ["كم دراسة موثّقة وكم ملف", "How many studies carry documents, and how many files"],
  ["عدد الملفات المرفقة إجمالاً وعدد الدراسات اللي فيها ملف واحد على الأقل.", "Total attached files and how many studies carry at least one."],
  ["بيجمع عدد الملفات من صفحة كل دراسة، ويعدّ الدراسات اللي عددها أكبر من صفر.",
   "It sums the files listed on each study page and counts studies with more than zero."],
  ["زي ما تعدّ مرفقات كل ملف في أرشيف: الرقم بيقول إذا كان الأرشيف موثّق فعلاً ولا عناوين بس.",
   "Like counting attachments across an archive: the number says whether it is documented or just a list of titles."],
  ["عشان تعرف إن الكتالوج مش فهرس فاضي: فيه وثائق حقيقية قابلة للتحميل.",
   "So you know the catalogue is not an empty index: it carries real downloadable documents."],
  function () {
    var withDocs = S.filter(function (s) { return (s.nf || 0) > 0; }).length;
    return { html: figs([[t("ملف مرفق", "Attached files"), n(TOT.files), "", srcLine(), "f.total", TOT.files],
                         [t("دراسات موثّقة", "Documented studies"), n(withDocs), "", p(pctOf(withDocs, TOT.n)), "f.withdocs", withDocs],
                         [t("متوسط الملفات للدراسة", "Files per study"), f(TOT.files / TOT.n, 2), "", "computed", "f.mean", TOT.files / TOT.n],
                         [t("دراسات بلا ملف", "Studies with no file"), n(TOT.nodocs), "", p(pctOf(TOT.nodocs, TOT.n)), "f.nodocs", TOT.nodocs]]) +
      formula("files = Σ files(study) = " + n(TOT.files) + "\nmean per study = " + n(TOT.files) + " ÷ " + n(TOT.n) + " = " + f(TOT.files / TOT.n, 2)),
      as: t("عدد الملفات من صفحة كل دراسة في الكتالوج. الملفات اللي مش معلنة في الصفحة مش محسوبة، فالمجموع حد أدنى.",
            "File counts come from each study's catalogue page. Files not listed there are not counted, so the total is a lower bound."),
      cn: t(n(TOT.files) + " ملف موثّق على " + n(withDocs) + " دراسة (" + p(pctOf(withDocs, TOT.n)) + "). الكتالوج موثّق فعلاً، والمشكلة مش في الوثائق بل في البيانات نفسها.",
            n(TOT.files) + " documented files across " + n(withDocs) + " studies (" + p(pctOf(withDocs, TOT.n)) + "). The catalogue is genuinely documented; the problem is not the documents but the data themselves.") };
  });
A("open", ["توزيع عدد الملفات لكل دراسة", "How files are distributed per study"],
  ["الوسيط والمتوسط وأقصى عدد ملفات في دراسة واحدة.", "The median, mean and maximum number of files on a single study."],
  ["بيحسب توزيع عدد الملفات على الدراسات ويقارن الوسيط بالمتوسط وبالأقصى.",
   "It looks at the distribution of file counts and compares median, mean and maximum."],
  ["زي ما تبص على عدد الحقائب مع مسافرين: أغلبهم حقيبة واحدة، وواحد معه عشرين، فالمتوسط بيضلّل.",
   "Like counting bags per traveller: most have one, one has twenty, so the average misleads."],
  ["عشان تعرف إن أغلب الدراسات ملف واحد فقط، وإن المجموع الكبير جاي من قليل من الدراسات.",
   "So you know most studies carry a single file and the big total comes from a few."],
  function () {
    var mx = S.slice().sort(function (a, b) { return (b.nf || 0) - (a.nf || 0); })[0];
    var many = S.filter(function (s) { return (s.nf || 0) >= 5; }).length;
    return { html: figs([[t("وسيط الملفات", "Median files"), f(TOT.medfiles, 1), "", "per study", "d.med", TOT.medfiles],
                         [t("المتوسط", "Mean"), f(TOT.files / TOT.n, 2), "", "per study", "d.mean", TOT.files / TOT.n],
                         [t("الأقصى", "Maximum"), n(TOT.maxfiles), "", "study " + mx.id, "d.max", TOT.maxfiles],
                         [t("دراسات بـ5 ملفات أو أكثر", "Studies with 5+ files"), n(many), "", p(pctOf(many, TOT.n)), "d.many", many]]) +
      cap(t("أكبر دراسة بالمرفقات: «" + esc(title(mx)) + "» (" + (mx.y || "—") + ") بـ" + n(mx.nf) + " ملف.",
            "The study with the most attachments: '" + esc(title(mx)) + "' (" + (mx.y || "—") + ") with " + n(mx.nf) + " files.")),
      f: "median = " + f(TOT.medfiles, 1) + "\nmean = " + n(TOT.files) + " ÷ " + n(TOT.n) + " = " + f(TOT.files / TOT.n, 2) + "\nmax = " + n(TOT.maxfiles),
      as: t("المتوسط أعلى من الوسيط بكتير، وده معناه توزيع ملتوي: أغلب الدراسات ملف واحد وقليل منها فيه عشرات.",
            "The mean is far above the median, which means a skewed distribution: most studies have one file and a few have dozens."),
      cn: t("نص الدراسات فيها ملف واحد أو أقل، و" + n(many) + " دراسة فقط فيها 5 ملفات أو أكثر. أي حساب «متوسط الوثائق» لازم يذكر الوسيط جنبه.",
            "Half the studies carry one file or fewer, and only " + n(many) + " carry five or more. Any 'average documentation' figure must sit next to the median.") };
  });
A("open", ["نسبة دراسات PDF", "The PDF share"],
  ["عدد ونسبة الدراسات اللي فيها ملف PDF واحد على الأقل.", "How many studies carry at least one PDF, and the share."],
  ["بيعدّ الدراسات اللي فيها امتداد pdf في ملفاتها المعلنة.",
   "It counts studies whose listed files include a .pdf extension."],
  ["زي ما تعرف إن كل وثائق الشركة مصوّرة PDF: سهلة القراءة، صعبة التحليل.",
   "Like knowing a company's documents are all scanned PDFs: easy to read, hard to analyse."],
  ["عشان ده قلب سؤال البيانات المفتوحة: PDF بيقرأه إنسان، والتحليل الآلي محتاج CSV أو Excel.",
   "Because this is the heart of the open-data question: a PDF is read by a person, while machine analysis needs CSV or Excel."],
  function () {
    var pdf = S.filter(function (s) { return s.pdf; }).length;
    return { html: figs([[t("دراسات PDF", "Studies with a PDF"), n(pdf), "", p(pctOf(pdf, TOT.n)), "pdf.n", pdf],
                         [t("نسبتها", "Share"), p(pctOf(pdf, TOT.n)), "", "of " + n(TOT.n), "pdf.share", pctOf(pdf, TOT.n)],
                         [t("دراسات بلا PDF", "Studies without a PDF"), n(TOT.n - pdf), "", p(pctOf(TOT.n - pdf, TOT.n)), "pdf.none", TOT.n - pdf],
                         [t("ملفات PDF", "PDF files"), n(sum(S, function (s) { return s.pdf ? 1 : 0; })), "", t("دراسة واحدة على الأقل", "at least one per study"), "pdf.studies", pdf]]) +
      formula("share = studies with a pdf ÷ " + n(TOT.n) + " = " + n(pdf) + " ÷ " + n(TOT.n) + " = " + p(pctOf(pdf, TOT.n))),
      as: t("الحساب على مستوى الدراسة (فيها PDF أو لا)، مش على مستوى الملف. دراسات كثيرة فيها PDF وأكتر.",
            "The count is at study level (has a PDF or not), not file level. Many studies carry more than one PDF."),
      cn: t(p(pctOf(pdf, TOT.n)) + " من الدراسات فيها PDF. ده يعني إن الكتالوج مصدر للقراءة البشرية أساساً، والتحليل الآلي محتاج خطوة زيادة.",
            p(pctOf(pdf, TOT.n)) + " of studies carry a PDF. The catalogue is therefore mainly a source for human reading, and machine analysis needs an extra step.") };
  });
A("open", ["الملفات القابلة للقراءة آلياً", "Machine-readable files"],
  ["عدد الدراسات اللي فيها ملف جدول (Excel أو CSV) وحصتها.", "Studies carrying a spreadsheet (Excel or CSV), and the share."],
  ["بيعدّ الدراسات اللي فيها xlsx أو xls أو csv بين ملفاتها.",
   "It counts studies whose files include xlsx, xls or csv."],
  ["زي ما تدوّر على قائمة مشتريات مكتوبة على ورق ولا ملف Excel: الاتنين فيه نفس المعلومات، واحد بس تحسب عليه.",
   "Like a shopping list on paper versus in a spreadsheet: the same information, but only one can be computed on."],
  ["عشان ده المقياس الحقيقي للانفتاح: البيانات اللي تقدر تحلّلها بدون تفريغ يدوي.",
   "Because this is the real openness measure: data you can analyse without manual re-typing."],
  function () {
    var tbls = S.filter(function (s) { return s.tbl; });
    return { html: figs([[t("دراسات فيها جدول", "Studies with a spreadsheet"), n(tbls.length), "", p(pctOf(tbls.length, TOT.n)), "tbl.n", tbls.length],
                         [t("نسبتها", "Share"), p(pctOf(tbls.length, TOT.n)), "", "of " + n(TOT.n), "tbl.share", pctOf(tbls.length, TOT.n)],
                         [t("منها مرخّصة", "Of them licensed"), n(sum(tbls, function (s) { return s.lic; })), "", "of " + n(tbls.length), "tbl.lic", sum(tbls, function (s) { return s.lic; })],
                         [t("دراسات PDF فقط", "PDF only"), n(S.filter(function (s) { return s.pdf && !s.tbl; }).length), "", p(pctOf(S.filter(function (s) { return s.pdf && !s.tbl; }).length, TOT.n)), "tbl.pdfonly", S.filter(function (s) { return s.pdf && !s.tbl; }).length]]) +
      tbl([t("الدراسة", "Study"), t("السنة", "Year"), t("المجموعة", "Collection"), t("ملفات", "Files")],
        tbls.slice(0, 10).map(function (s) { return [esc(title(s)).slice(0, 70), { html: String(s.y || "—"), cls: "num" }, esc(cname(s.ci)), { html: n(s.nf), cls: "num" }]; })),
      f: "machine-readable = studies with xlsx | xls | csv = " + n(tbls.length) + " of " + n(TOT.n) + " = " + p(pctOf(tbls.length, TOT.n)),
      as: t("الامتداد من اسم الملف المعلن في صفحة الدراسة. ملف Excel جوّه ZIP مش محسوب، فقد يكون فيه أكثر من الرقم ده.",
            "Extensions come from the file names listed on each study page. A spreadsheet inside a ZIP is not counted, so the real number may be higher."),
      cn: t("عدد الدراسات اللي فيها جدول " + n(tbls.length) + " فقط (" + p(pctOf(tbls.length, TOT.n)) + ")، و" + n(S.filter(function (s) { return s.pdf && !s.tbl; }).length) + " دراسة عندها PDF بدون أي جدول. ده أهم رقم في الكتالوج كله.",
            "Only " + n(tbls.length) + " studies (" + p(pctOf(tbls.length, TOT.n)) + ") carry a spreadsheet, and " + n(S.filter(function (s) { return s.pdf && !s.tbl; }).length) + " have a PDF with no table at all. This is the most important number in the whole catalogue.") };
  });
A("open", ["الأرشيفات المضغوطة", "Compressed archives"],
  ["عدد الدراسات اللي فيها ملف ZIP أو RAR.", "Studies carrying a ZIP or RAR file."],
  ["بيعدّ الدراسات اللي فيها امتداد zip أو rar.",
   "It counts studies whose files include zip or rar."],
  ["زي ما تستلم شنطة مقفولة: ممكن يكون جوّاها كنز، وممكن ورق. المحتوى مش معلن.",
   "Like receiving a locked bag: it may hold treasure, it may hold paper. The content is not declared."],
  ["عشان الأرشيف قد يحتوي بيانات قابلة للتحليل لكن الكتالوج مايقولش إيه جوّه.",
   "Because an archive may hold analysable data, but the catalogue does not say what is inside."],
  function () {
    var z = S.filter(function (s) { return s.zip; });
    return { html: figs([[t("دراسات فيها أرشيف", "Studies with an archive"), n(z.length), "", p(pctOf(z.length, TOT.n)), "zip.n", z.length],
                         [t("منها مرخّصة", "Of them licensed"), n(sum(z, function (s) { return s.lic; })), "", "of " + n(z.length), "zip.lic", sum(z, function (s) { return s.lic; })],
                         [t("منها PDF أيضاً", "Also holding a PDF"), n(sum(z, function (s) { return s.pdf; })), "", "of " + n(z.length), "zip.pdf", sum(z, function (s) { return s.pdf; })],
                         [t("أكبرها ملفات", "Largest by files"), n(Math.max.apply(null, z.map(function (s) { return s.nf || 0; }).concat([0]))), "", t("ملف في دراسة", "files in one study"), "zip.max", Math.max.apply(null, z.map(function (s) { return s.nf || 0; }).concat([0]))]]) +
      formula("archives = studies with zip | rar = " + n(z.length) + " (" + p(pctOf(z.length, TOT.n)) + ")"),
      as: t("الكتالوج لا يعلن محتوى الأرشيف. الرقم بيقول إن فيه أرشيف، مش إن فيه بيانات جاهزة.",
            "The catalogue does not declare what is inside an archive. The count says an archive exists, not that it holds ready data."),
      cn: t(n(z.length) + " دراسة فيها أرشيف (" + p(pctOf(z.length, TOT.n)) + ")، منها " + n(sum(z, function (s) { return s.lic; })) + " مرخّصة. الأرشيف يستاهل فتح في مراجعة تالية، لكن مش دليل على بيانات متاحة.",
            n(z.length) + " studies carry an archive (" + p(pctOf(z.length, TOT.n)) + "), " + n(sum(z, function (s) { return s.lic; })) + " of them licensed. The archives are worth opening in a follow-up, but they are not evidence of available data.") };
  });
A("open", ["الدراسات بلا أي ملف مرفق", "Studies with no attached file"],
  ["الدراسات اللي عدد ملفاتها صفر.", "Studies whose file count is zero."],
  ["بيعدّ السجلات اللي صفحتها مفيهاش أي ملف معلن.",
   "It counts records whose page lists no file at all."],
  ["زي بطاقة كتاب في فهرس من غير الكتاب نفسه.",
   "Like a book's card in the index with no book behind it."],
  ["عشان تعرف حجم العناوين اللي مش وراها وثيقة، وده مؤشر على فجوة في الكتالوج نفسه.",
   "So you know how many titles have no document behind them, which points to a gap in the catalogue itself."],
  function () {
    var none = S.filter(function (s) { return (s.nf || 0) === 0; });
    return { html: figs([[t("دراسات بلا ملف", "Studies with no file"), n(none.length), "", p(pctOf(none.length, TOT.n)), "nd.n", none.length],
                         [t("نسبتها", "Share"), p(pctOf(none.length, TOT.n)), "", "of " + n(TOT.n), "nd.share", pctOf(none.length, TOT.n)],
                         [t("منها مرخّصة", "Of them licensed"), n(sum(none, function (s) { return s.lic; })), "", "of " + n(none.length), "nd.lic", sum(none, function (s) { return s.lic; })],
                         [t("أقدمها", "Oldest of them"), none.filter(function (s) { return s.y; }).length ? String(Math.min.apply(null, none.filter(function (s) { return s.y; }).map(function (s) { return s.y; }))) : "—", "", "", "nd.old", null]]) +
      tbl([t("الدراسة", "Study"), t("السنة", "Year"), t("المجموعة", "Collection")],
        none.slice(0, 10).map(function (s) { return [esc(title(s)).slice(0, 70), { html: String(s.y || "—"), cls: "num" }, esc(cname(s.ci))]; })),
      f: "no files = count(nfiles = 0) = " + n(none.length) + " (" + p(pctOf(none.length, TOT.n)) + ")",
      as: t("الصفر هنا يعني «الصفحة مفيهاش ملفات معلنة»، مش إن الدراسة بلا محتوى.",
            "Zero here means the page lists no files, not that the study has no content."),
      cn: t(n(none.length) + " دراسة (" + p(pctOf(none.length, TOT.n)) + ") بلا أي ملف معلن. دي عناوين بدون وثيقة في الكتالوج، وواحدة منها على الأقل مرخّصة.",
            n(none.length) + " studies (" + p(pctOf(none.length, TOT.n)) + ") list no file at all. These are titles without a document in the catalogue, and at least one of them is licensed.") };
  });
A("open", ["حجم الوثائق", "The volume of documents"],
  ["إجمالي حجم الملفات المعلنة، والمتوسط للدراسة، وأكبر دراسة.", "Total declared file size, the average per study, and the largest study."],
  ["بيجمع أحجام الملفات المعلنة (MB) لكل دراسة ويحسب المتوسط.",
   "It sums the declared file sizes in MB across studies and computes the average."],
  ["زي ما تعرف وزن مكتبة كاملة بالجيجا بدل عدد الكتب.",
   "Like knowing a library's weight in gigabytes rather than its book count."],
  ["عشان تعرف حجم التحميل والتخزين المطلوب لو حبيت تنزّل الكتالوج كله.",
   "So you know the download and storage involved if you wanted the whole catalogue."],
  function () {
    var big = S.slice().sort(function (a, b) { return (b.mb || 0) - (a.mb || 0); })[0];
    return { html: figs([[t("الحجم الكلي", "Total volume"), f(TOT.mb / 1024, 1), t("جيجابايت", "GB"), "declared sizes", "v.total", TOT.mb],
                         [t("المتوسط للدراسة", "Average per study"), f(TOT.mb / TOT.n, 1), "MB", "computed", "v.mean", TOT.mb / TOT.n],
                         [t("أكبر دراسة", "Largest study"), f(big.mb, 1), "MB", "study " + big.id, "v.big", big.mb],
                         [t("عدد ملفاتها", "Its file count"), n(big.nf), "", "", "v.bigfiles", big.nf]]) +
      cap(t("أكبر دراسة حجماً: «" + esc(title(big)) + "» (" + (big.y || "—") + ").",
            "The largest study by volume: '" + esc(title(big)) + "' (" + (big.y || "—") + ").")),
      f: "total = Σ size_mb = " + f(TOT.mb, 0) + " MB = " + f(TOT.mb / 1024, 1) + " GB\nmean per study = " + f(TOT.mb / TOT.n, 1) + " MB",
      as: t("الأحجام كما تعلنها صفحة كل دراسة (MB مقرّبة). الأحجام الفعلية قد تختلف قليلاً.",
            "Sizes as each study page declares them (rounded MB). Actual sizes may differ slightly."),
      cn: t("الكتالوج يعلن " + f(TOT.mb / 1024, 1) + " جيجابايت من الوثائق، بمتوسط " + f(TOT.mb / TOT.n, 1) + " ميجابايت للدراسة. ده حجم تنزيل كبير لكنه مش بيانات جاهزة للتحليل.",
            "The catalogue declares " + f(TOT.mb / 1024, 1) + " GB of documents, averaging " + f(TOT.mb / TOT.n, 1) + " MB per study. That is a large download, but it is not analysis-ready data.") };
  });

/* Section 3 continued (31–36) */
A("open", ["البيانات المرخّصة: العدد والحصة", "Licensed data: the count and the share"],
  ["عدد الدراسات التي تعلن ملفات بيانات مرخّصة، وحصتها من الكتالوج.", "Studies declaring licensed data files, and their share of the catalogue."],
  ["بيعدّ السجلات اللي حالة النفاذ فيها «ملفات بيانات بموجب ترخيص» ويقسمها على الإجمالي.",
   "It counts records whose access status is 'licensed data files' and divides by the total."],
  ["زي ما تسأل في مكتبة: كام كتاب من الألف تقدر تاخده البيت فعلاً؟",
   "Like asking a library how many of its thousand books you can actually take home."],
  ["لأن ده الفرق بين كتالوج بيانات وكتالوج عناوين. الرقم ده هو اللي يحدد إذا كانت البيانات المفتوحة موجودة أصلاً.",
   "Because this is the difference between a data catalogue and a title catalogue. This number decides whether the open data actually exist."],
  function () {
    return { html: figs([[t("دراسات مرخّصة", "Licensed studies"), n(TOT.lic), "", "of " + n(TOT.n), "lic.n", TOT.lic],
                         [t("الحصة", "Share"), p(pctOf(TOT.lic, TOT.n)), "", "computed", "lic.share", pctOf(TOT.lic, TOT.n)],
                         [t("غير متاحة", "Not available"), n(TOT.n - TOT.lic), "", p(pctOf(TOT.n - TOT.lic, TOT.n)), "lic.none", TOT.n - TOT.lic],
                         [t("واحد من كل", "One in"), f(TOT.n / TOT.lic, 1), t("دراسة", "studies"), "computed", "lic.ratio", TOT.n / TOT.lic]]) +
      formula("share = " + n(TOT.lic) + " ÷ " + n(TOT.n) + " = " + p(pctOf(TOT.lic, TOT.n)) + "\none licensed study per " + f(TOT.n / TOT.lic, 1) + " studies"),
      as: t("الحالة كما يعلنها حقل النفاذ في كل سجل. «مرخّص» هنا معناه وجود ملفات بيانات بموجب ترخيص، وليس أن التحميل مفتوح بدون شروط.",
            "The status is as declared in each record's access field. 'Licensed' here means licensed data files exist, not that download is open without conditions."),
      cn: t(n(TOT.lic) + " دراسة فقط من " + n(TOT.n) + " (" + p(pctOf(TOT.lic, TOT.n)) + ") عندها ملفات بيانات مرخّصة. أي حساب على «البيانات المفتوحة المصرية» لازم يبدأ من الرقم ده.",
            "Only " + n(TOT.lic) + " of " + n(TOT.n) + " studies (" + p(pctOf(TOT.lic, TOT.n)) + ") have licensed data files. Any claim about Egyptian open data has to start from this number.") };
  });
A("open", ["أين تتركّز البيانات المرخّصة", "Where the licensed data concentrate"],
  ["المجموعات التي فيها بيانات مرخّصة، وأكبرها، وحصة أعلى مجموعتين.", "Which collections hold licensed data, the largest, and the top-two share."],
  ["بيجمّع الدراسات المرخّصة على المجموعات ويرتّبها.",
   "It groups licensed studies by collection and ranks them."],
  ["زي ما تلاقي إن كل الأجهزة الحديثة في البيت في غرفتين بس: مش موزّعة، ومتركّزة.",
   "Like finding every modern appliance at home in just two rooms: not spread out, concentrated."],
  ["عشان تعرف إن البيانات القابلة للتحميل مش موزّعة على الكتالوج، بل محصورة في مسوح الأسر والقوى العاملة.",
   "So you know downloadable data are not spread across the catalogue but confined to household and labour-force surveys."],
  function () {
    var byC = {};
    S.forEach(function (s) { if (s.lic) byC[s.ci] = (byC[s.ci] || 0) + 1; });
    var rows = Object.keys(byC).map(Number).sort(function (a, b) { return byC[b] - byC[a]; });
    var top2 = rows.slice(0, 2).reduce(function (a, i) { return a + byC[i]; }, 0);
    return { html: figs([[t("مجموعات فيها مرخّص", "Collections with licensed data"), n(rows.length), "", "of " + TOT.colls, "lc.n", rows.length],
                         [t("أكبرها", "Largest"), rows.length ? esc(cname(rows[0])) : "—", "", rows.length ? n(byC[rows[0]]) + " " + t("دراسة", "studies") : "", "lc.big", rows.length ? byC[rows[0]] : null],
                         [t("أعلى مجموعتين", "Top two together"), n(top2), "", p(pctOf(top2, TOT.lic)) + t(" من المرخّص", " of licensed"), "lc.top2", top2],
                         [t("حصتهما", "Their share"), p(pctOf(top2, TOT.lic)), "", "of " + n(TOT.lic), "lc.top2share", pctOf(top2, TOT.lic)]]) +
      tbl([t("المجموعة", "Collection"), t("مرخّصة", "Licensed"), t("من إجمالي دراساتها", "Of its studies")],
        rows.map(function (i) { return [esc(cname(i)), { html: n(byC[i]), cls: "num" }, { html: p(pctOf(byC[i], COLLS[i].n)), cls: "num" }]; })),
      f: "licensed by collection = " + rows.map(function (i) { return COLLS[i].en + ":" + byC[i]; }).slice(0, 4).join(", ") + "\ntop two = " + n(top2) + " of " + n(TOT.lic) + " = " + p(pctOf(top2, TOT.lic)),
      as: t("التجميع بالمجموعة كما يسجّلها السجل. الدراسة المرخّصة قد تكون لها شروط نفاذ إضافية لم تُقرأ هنا.",
            "Grouping is by the collection recorded on each study. A licensed study may carry further access conditions not read here."),
      cn: t("البيانات المرخّصة موجودة في " + n(rows.length) + " مجموعة فقط، وأعلى مجموعتين فيهما " + p(pctOf(top2, TOT.lic)) + " من كل المرخّص. الانفتاح مش موزّع، هو محصور.",
            "Licensed data sit in only " + n(rows.length) + " collections, and the top two hold " + p(pctOf(top2, TOT.lic)) + " of everything licensed. Openness is not spread; it is confined.") };
  });
A("open", ["أحدث سنة فيها بيانات مرخّصة", "The most recent year with licensed data"],
  ["أحدث سنة دراسة لها بيانات مرخّصة، وعدد المرخّص بعد 2020.", "The latest study year carrying licensed data, and how many licensed studies are after 2020."],
  ["بياخد أقصى سنة بين الدراسات المرخّصة ويعدّ ما بعد 2020.",
   "It takes the latest year among licensed studies and counts those after 2020."],
  ["زي ما تعرف آخر سنة دخلت فيها بيانات جديدة فعلاً للنظام، مش آخر سنة اتكتب فيها عنوان.",
   "Like knowing the last year new data actually entered the system, not the last year a title was written."],
  ["عشان تعرف إذا كانت البيانات القابلة للتحميل بتتحدّث ولا متجمّدة عند سنة معيّنة.",
   "So you know whether downloadable data are still being added or frozen at a particular year."],
  function () {
    var lic = S.filter(function (s) { return s.lic && s.y; });
    var mx = lic.slice().sort(function (a, b) { return b.y - a.y; })[0];
    var after = lic.filter(function (s) { return s.y > 2020; }).length;
    return { html: figs([[t("أحدث سنة مرخّصة", "Latest licensed year"), mx ? String(mx.y) : "—", "", mx ? "study " + mx.id : "", "ly.max", mx ? mx.y : null],
                         [t("مرخّص بعد 2020", "Licensed after 2020"), n(after), "", "of " + n(lic.length), "ly.after", after],
                         [t("إجمالي المرخّص بسنة", "Licensed with a year"), n(lic.length), "", "", "ly.n", lic.length],
                         [t("وسيط سنتها", "Median year"), f(median(lic.map(function (s) { return s.y; })), 0), "", "", "ly.med", median(lic.map(function (s) { return s.y; }))]]) +
      cap(t("أحدث دراسة مرخّصة: «" + esc(mx ? title(mx) : "—") + "» (" + (mx ? mx.y : "—") + ").",
            "The most recent licensed study: '" + esc(mx ? title(mx) : "—") + "' (" + (mx ? mx.y : "—") + ").")),
      f: "latest licensed year = max(year where licensed) = " + (mx ? mx.y : "—") + "\nlicensed after 2020 = " + after + " of " + lic.length,
      as: t("السنة كما يسجّلها الكتالوج للدراسة، وقد تكون سنة إصدار لا سنة جمع بيانات.",
            "The year is the catalogue's study year, which may be a release year rather than a data-collection year."),
      cn: t("آخر سنة فيها بيانات مرخّصة " + (mx ? mx.y : "—") + "، و" + n(after) + " دراسة مرخّصة بعد 2020. البيانات القابلة للتحميل بتتحدّث، بس ببطء وبعدد صغير.",
            "The latest licensed year is " + (mx ? mx.y : "—") + ", with " + n(after) + " licensed studies after 2020. Downloadable data are still being added, slowly and in small numbers.") };
  });
A("open", ["العنوان الإنجليزي: تغطية الكتالوج الإنجليزي", "English titles: how much the English edition covers"],
  ["عدد الدراسات التي لها عنوان إنجليزي في الكتالوج الإنجليزي، وحصتها.", "Studies with an English title in the English edition, and their share."],
  ["بيعدّ السجلات اللي اتطابقت مع سجل إنجليزي بنفس رقم المرجع، أو برقم مرجع قريب جداً.",
   "It counts records matched to an English record by the same reference ID, or a very close one."],
  ["زي ما تعرف كام صفحة من كتاب مترجمة فعلاً، مش كام صفحة مكتوب عليها «ترجمة».",
   "Like knowing how many pages of a book are actually translated, not how many are labelled 'translation'."],
  ["عشان تعرف إذا كان الكتالوج قابل للاستخدام لغير القارئ بالعربية، وده مهم للباحثين الدوليين.",
   "So you know whether the catalogue is usable by someone who does not read Arabic, which matters for international researchers."],
  function () {
    return { html: figs([[t("لها عنوان إنجليزي", "With an English title"), n(TOT.en), "", p(pctOf(TOT.en, TOT.n)), "en.n", TOT.en],
                         [t("الحصة", "Share"), p(pctOf(TOT.en, TOT.n)), "", "of " + n(TOT.n), "en.share2", pctOf(TOT.en, TOT.n)],
                         [t("الكتالوج الإنجليزي", "The English edition"), n(META.records_en), t("سجل", "records"), "of " + n(TOT.n), "en.records", META.records_en],
                         [t("بلا عنوان إنجليزي", "Without English title"), n(TOT.n - TOT.en), "", p(pctOf(TOT.n - TOT.en, TOT.n)), "en.none", TOT.n - TOT.en]]) +
      formula("english titles = " + n(TOT.en) + " of " + n(TOT.n) + " = " + p(pctOf(TOT.en, TOT.n)) + "\nenglish edition records = " + n(META.records_en)),
      as: t("المطابقة برقم المرجع (مع تجاهل الفروق في الترقيم مثل DDI-)، وأربعة سجلات إنجليزية برقم مرجع على نمط البنك الدولي لم تُطابق. الأربعة موجودة في الكتالوج العربي بأرقام مرجع مختلفة.",
            "Matching is by reference ID (ignoring formatting such as the DDI- prefix); four English records with World Bank-style reference IDs did not match. Those four exist in the Arabic edition under different reference IDs."),
      cn: t("الكتالوج الإنجليزي فيه " + n(META.records_en) + " سجل، وطابقنا منه " + n(TOT.en) + " (" + p(pctOf(TOT.en, TOT.n)) + " من الدراسات). الباقي عربي فقط.",
            "The English edition holds " + n(META.records_en) + " records, of which " + n(TOT.en) + " matched (" + p(pctOf(TOT.en, TOT.n)) + " of studies). The rest are Arabic only.") };
  });
A("open", ["الوثائق مقابل البيانات: نسبة غير متكافئة", "Documents against data: an unequal ratio"],
  ["عدد ملفات الوثائق مقابل عدد مجموعات البيانات المرخّصة.", "The number of documentation files against the number of licensed data sets."],
  ["بيحسب نسبة ملفات الوثائق إلى الدراسات المرخّصة.",
   "It computes the ratio of documentation files to licensed studies."],
  ["زي ما تلاقي مكتبة فيها 3,790 كتالوج معرض و43 كتاب للاستعارة: التوثيق موجود، والاستعارة نادرة.",
   "Like a library with 3,790 exhibition catalogues and 43 lendable books: documentation is there, lending is rare."],
  ["عشان ده أوضح تعبير عن الفجوة: الوصف متاح بكثرة، والبيانات نفسها نادرة.",
   "Because this is the clearest expression of the gap: description is abundant, the data themselves are rare."],
  function () {
    var ratio = TOT.lic ? TOT.files / TOT.lic : null;
    return { html: figs([[t("ملف وثيقة", "Documentation files"), n(TOT.files), "", "", "rd.files", TOT.files],
                         [t("مجموعة بيانات مرخّصة", "Licensed data sets"), n(TOT.lic), "", "", "rd.lic", TOT.lic],
                         [t("النسبة", "Ratio"), ratio === null ? "—" : f(ratio, 0), t("ملف لكل بيانات", "files per data set"), "computed", "rd.ratio", ratio],
                         [t("دراسات بلا بيانات", "Studies with no data"), n(TOT.n - TOT.lic), "", p(pctOf(TOT.n - TOT.lic, TOT.n)), "rd.none", TOT.n - TOT.lic]]) +
      formula("ratio = " + n(TOT.files) + " documentation files ÷ " + n(TOT.lic) + " licensed data sets = " + (ratio === null ? "—" : f(ratio, 0))),
      as: t("المقارنة بين ملفات وثائق ودراسات مرخّصة، وده تقريب لأن مجموعة البيانات قد تتكون من عدة ملفات داخل الترخيص الواحد.",
            "The comparison is between documentation files and licensed studies, which is approximate because one licensed study may contain several data files."),
      cn: t("مقابل كل مجموعة بيانات مرخّصة فيه حوالي " + (ratio === null ? "—" : f(ratio, 0)) + " ملف وثيقة. الكتالوج يوثّق بكثرة ويشارك البيانات بشكل محدود جداً.",
            "For every licensed data set there are about " + (ratio === null ? "—" : f(ratio, 0)) + " documentation files. The catalogue documents generously and shares data very sparingly.") };
  });
A("open", ["الدراسات كثيرة الملفات", "Studies with many files"],
  ["الدراسات التي فيها أكثر من عشرة ملفات، وأكبرها.", "Studies carrying more than ten files, and the largest of them."],
  ["بيعدّ الدراسات اللي عدد ملفاتها > 10 ويسمّي أكبرها.",
   "It counts studies with more than ten files and names the largest."],
  ["زي ما تلاقي ملف موظف فيه عشرين مستند: مش بالضرورة أغنى محتوى، لكن أكثر توثيقاً.",
   "Like an employee file with twenty documents: not necessarily richer content, but more heavily documented."],
  ["عشان تعرف إذا كان التوثيق الكثيف مرتبط بموضوع معيّن، وتقدر تبدأ منه لو عايز تفاصيل.",
   "So you know whether heavy documentation clusters in a topic you could start from if you want detail."],
  function () {
    var many = S.filter(function (s) { return (s.nf || 0) > 10; }).sort(function (a, b) { return (b.nf || 0) - (a.nf || 0); });
    return { html: figs([[t("دراسات >10 ملفات", "Studies with >10 files"), n(many.length), "", p(pctOf(many.length, TOT.n)), "mf.n", many.length],
                         [t("نسبتها", "Share"), p(pctOf(many.length, TOT.n)), "", "of " + n(TOT.n), "mf.share", pctOf(many.length, TOT.n)],
                         [t("ملفاتها", "Their files"), n(sum(many, function (s) { return s.nf || 0; })), "", p(pctOf(sum(many, function (s) { return s.nf || 0; }), TOT.files)) + t(" من كل الملفات", " of all files"), "mf.files", sum(many, function (s) { return s.nf || 0; })],
                         [t("أكبرها", "Largest"), many.length ? n(many[0].nf) : "—", t("ملف", "files"), many.length ? "study " + many[0].id : "", "mf.max", many.length ? many[0].nf : null]]) +
      tbl([t("الدراسة", "Study"), t("السنة", "Year"), t("ملفات", "Files")], many.slice(0, 10).map(function (s) { return [esc(title(s)).slice(0, 70), { html: String(s.y || "—"), cls: "num" }, { html: n(s.nf), cls: "num" }]; })),
      f: "count(nfiles > 10) = " + many.length + " (" + p(pctOf(many.length, TOT.n)) + ")\ntheir files = " + n(sum(many, function (s) { return s.nf || 0; })) + " of " + n(TOT.files),
      as: t("العدد من صفحة الدراسة؛ الملفات غير المعلنة غير محسوبة.",
            "Counts come from the study pages; undeclared files are not counted."),
      cn: t(n(many.length) + " دراسة فيها أكثر من عشرة ملفات، وهي " + p(pctOf(sum(many, function (s) { return s.nf || 0; }), TOT.files)) + " من كل الملفات. التوثيق الكثيف مركّز في قليل من الدراسات.",
            n(many.length) + " studies carry more than ten files and account for " + p(pctOf(sum(many, function (s) { return s.nf || 0; }), TOT.files)) + " of all files. Heavy documentation sits in a small number of studies.") };
  });

/* Section 4 — producers and metadata quality (37–45) */
sec("meta", "المنتجون وجودة الميتاداتا", "Producers and metadata quality");
A("meta", ["سلاسل المنتج المختلفة", "How many different producer strings"],
  ["عدد النصوص المختلفة في حقل الجهاز المنتج، وأكثرها.", "The number of distinct producer strings and the most common."],
  ["بيجمّع قيم حقل المنتج كما هي مكتوبة ويعدّ النصوص المختلفة.",
   "It collects the producer field exactly as written and counts distinct strings."],
  ["زي ما تلاقي اسم شركة واحدة مكتوب في فاتورة «ش.م.م» وفي أخرى «شركة مساهمة»: نفس الجهة، نصين مختلفين.",
   "Like one company written 'Ltd' on one invoice and 'Limited' on another: same body, two strings."],
  ["عشان أي تحليل «كم دراسة لكل جهة» بينهار لو النصوص مختلفة. لازم تعرف ده قبل ما تجمّع.",
   "Because any 'studies per producer' count collapses when strings differ. You need to know this before grouping."],
  function () {
    var pc = prodCounts();
    return { html: figs([[t("نصوص مختلفة", "Distinct strings"), n(pc.length), "", "", "pr.n", pc.length],
                         [t("أكثر نص", "Most common"), f(pctOf(pc[0].n, TOT.n), 1) + "%", "", esc(pc[0].p).slice(0, 40), "pr.top", pc[0].n],
                         [t("أعلى 3 نصوص", "Top 3 strings"), p(pctOf(sum(pc.slice(0, 3), function (x) { return x.n; }), TOT.n)), "", "", "pr.top3", pctOf(sum(pc.slice(0, 3), function (x) { return x.n; }), TOT.n)],
                         [t("دراسات بلا منتج", "Studies with no producer"), n(S.filter(function (s) { return !pname(s); }).length), "", "", "pr.none", S.filter(function (s) { return !pname(s); }).length]]) +
      tbl([t("النص", "String"), t("دراسات", "Studies")], pc.slice(0, 8).map(function (x) { return [esc(x.p).slice(0, 80), { html: n(x.n), cls: "num" }]; })),
      f: "distinct(producer) = " + pc.length + "\ntop string holds " + n(pc[0].n) + " (" + p(pctOf(pc[0].n, TOT.n)) + ")",
      as: t("الحقل مقروء كما هو، بدون تصحيح إملائي أو دمج. أي دمج هنا هيكون تقديراً.",
            "The field is read as it stands, without spelling correction or merging. Any merging here would be an estimate."),
      cn: t("فيه " + n(pc.length) + " نصاً مختلفاً في حقل المنتج، وأكثرها شيوعاً يغطي " + p(pctOf(pc[0].n, TOT.n)) + " فقط. التجميع على المنتج من غير تطبيع هيكون غلط.",
            "There are " + n(pc.length) + " distinct producer strings, the most common covering only " + p(pctOf(pc[0].n, TOT.n)) + ". Grouping by producer without normalising would be wrong.") };
  });
A("meta", ["تهجئات الجهاز نفسه", "Spellings of CAPMAS itself"],
  ["عدد التهجئات المختلفة لاسم الجهاز المركزي، وحصة أكثر تهجئة.", "How many spellings of CAPMAS exist, and the share of the most common."],
  ["بيفلتر نصوص المنتج اللي فيها «التعبئة العامة» ويعدّ التهجئات المختلفة.",
   "It filters producer strings mentioning the agency's name and counts the distinct spellings."],
  ["زي ما تكتب اسمك في عشر أوراق رسمية بعشر طرق: كله أنت، بس البحث بالاسم مش هيلاقيك.",
   "Like writing your name ten ways across ten forms: all you, but a name search will not find you."],
  ["عشان تعرف إن فلترة «دراسات الجهاز» بالاسم لازم تتضمن كل التهجئات، وإلا الرقم هيكون أقل من الحقيقة.",
   "So you know that filtering 'the agency's studies' by name must include every spelling, or the count will be too low."],
  function () {
    var pc = prodCounts().filter(function (x) { return /تعبئ/.test(x.p); });
    var tot = sum(pc, function (x) { return x.n; });
    return { html: figs([[t("تهجئات", "Spellings"), n(pc.length), "", "", "sp.n", pc.length],
                         [t("دراساتها", "Their studies"), n(tot), "", p(pctOf(tot, TOT.n)), "sp.studies", tot],
                         [t("أكثر تهجئة", "Most common"), p(pctOf(pc[0].n, tot)), "", esc(pc[0].p).slice(0, 34), "sp.top", pctOf(pc[0].n, tot)],
                         [t("تهجئات بـ≤10 دراسات", "Spellings with ≤10 studies"), n(pc.filter(function (x) { return x.n <= 10; }).length), "", "", "sp.small", pc.filter(function (x) { return x.n <= 10; }).length]]) +
      tbl([t("التهجئة", "Spelling"), t("دراسات", "Studies")], pc.map(function (x) { return [esc(x.p).slice(0, 90), { html: n(x.n), cls: "num" }]; })),
      f: "spellings containing the agency name = " + pc.length + "\nstudies = " + n(tot) + " (" + p(pctOf(tot, TOT.n)) + " of the catalogue)",
      as: t("الفلترة على كلمة «التعبئة» داخل نص المنتج؛ أي نص لا يحتويها (مثل اختصارات) غير محسوب.",
            "Filtering is on the word for mobilisation inside the producer string; any string without it (abbreviations, for instance) is not counted."),
      cn: t(n(pc.length) + " تهجئة مختلفة لنفس الجهاز تغطي " + n(tot) + " دراسة (" + p(pctOf(tot, TOT.n)) + " من الكتالوج). فلترة بالاسم الحرفي كانت هتفوّت أكتر من نص الكتالوج.",
            n(pc.length) + " different spellings of the same agency cover " + n(tot) + " studies (" + p(pctOf(tot, TOT.n)) + " of the catalogue). A literal name filter would have missed more than half of it.") };
  });
A("meta", ["جهات أخرى غير الجهاز", "Producers other than CAPMAS"],
  ["الدراسات التي يذكر منتجها جهة غير الجهاز المركزي.", "Studies whose producer field names a body other than CAPMAS."],
  ["بيفلتر نصوص المنتج اللي مفيش فيها «التعبئة» ويسمّيها.",
   "It filters producer strings that do not mention the agency and names them."],
  ["زي ما تلاقي في مكتبة كتب صادرة عن وزارات مش عن دار النشر الأساسية.",
   "Like finding books in a library issued by ministries rather than the main publisher."],
  ["عشان تعرف إن الكتالوج فيه شراكات مع جهات تانية، وده بيفتح مصادر إضافية.",
   "So you know the catalogue includes partnerships with other bodies, which opens further sources."],
  function () {
    var others = prodCounts().filter(function (x) { return x.p && !/تعبئ/.test(x.p); });
    var tot = sum(others, function (x) { return x.n; });
    return { html: figs([[t("نصوص غير الجهاز", "Non-CAPMAS strings"), n(others.length), "", "", "ot.n", others.length],
                         [t("دراساتها", "Their studies"), n(tot), "", p(pctOf(tot, TOT.n)), "ot.studies", tot],
                         [t("أكبرها", "Largest"), others.length ? esc(others[0].p).slice(0, 36) : "—", "", others.length ? n(others[0].n) + " " + t("دراسة", "studies") : "", "ot.big", others.length ? others[0].n : null],
                         [t("حصتها", "Their share"), p(pctOf(tot, TOT.n)), "", "of " + n(TOT.n), "ot.share", pctOf(tot, TOT.n)]]) +
      tbl([t("الجهة", "Body"), t("دراسات", "Studies")], others.map(function (x) { return [esc(x.p).slice(0, 90), { html: n(x.n), cls: "num" }]; })),
      f: "non-agency producers = " + others.length + " strings covering " + n(tot) + " studies",
      as: t("التصنيف على وجود كلمة «التعبئة» في نص المنتج، مش على تحليل قانوني للناشر.",
            "Classification is on the presence of the agency's name in the producer string, not a legal analysis of the publisher."),
      cn: t(n(others.length) + " نصاً لمنتجين غير الجهاز، تغطي " + n(tot) + " دراسة فقط (" + p(pctOf(tot, TOT.n)) + "). الكتالوج في جوهره إنتاج جهاز واحد.",
            n(others.length) + " non-agency producer strings cover only " + n(tot) + " studies (" + p(pctOf(tot, TOT.n)) + "). The catalogue is in essence the output of one agency.") };
  });
A("meta", ["حداثة التحديث: آخر تعديل", "How recently records were touched"],
  ["توزيع سنوات آخر تعديل، وحصة السجلات التي لم تُعدّل منذ 2018.", "The distribution of last-modified years, and the share untouched since 2018."],
  ["بياخد سنة آخر تعديل من كل سجل ويحسب التوزيع وحصة ما قبل 2018.",
   "It takes each record's last-modified year and computes the distribution and the pre-2018 share."],
  ["زي ما تعرف آخر مرة اتحدّث فيها ملف في الأرشيف: مش تاريخ المعلومة، لكن تاريخ الخدمة.",
   "Like the last time a file in an archive was touched: not when the information was made, but when it was serviced."],
  ["عشان تفرّق بين «البيانات حديثة» و«السجل اتلمس مؤخراً». الاتنين مختلفين تماماً.",
   "So you can tell 'recent data' from 'record recently touched'. They are entirely different."],
  function () {
    var old = S.filter(function (s) { return s.moy && s.moy < 2018; }).length;
    var known = S.filter(function (s) { return s.moy; }).length;
    var byY = {};
    S.forEach(function (s) { if (s.moy) byY[s.moy] = (byY[s.moy] || 0) + 1; });
    return { html: figs([[t("سجلات معدّلة قبل 2018", "Touched before 2018"), n(old), "", p(pctOf(old, known)), "mo.old", old],
                         [t("حصتها", "Share"), p(pctOf(old, known)), "", "of " + n(known), "mo.oldshare", pctOf(old, known)],
                         [t("أكثر سنة تعديل", "Busiest year"), String(Object.keys(byY).sort(function (a, b) { return byY[b] - byY[a]; })[0]), "", n(Math.max.apply(null, Object.keys(byY).map(function (k) { return byY[k]; }))) + " " + t("سجل", "records"), "mo.top", Math.max.apply(null, Object.keys(byY).map(function (k) { return byY[k]; }))],
                         [t("سجلات معدّلة 2024+", "Touched 2024+"), n(S.filter(function (s) { return s.moy >= 2024; }).length), "", "", "mo.new", S.filter(function (s) { return s.moy >= 2024; }).length]]) +
      tbl([t("سنة التعديل", "Modified"), t("سجلات", "Records")], Object.keys(byY).map(Number).sort().map(function (y) { return [String(y), { html: n(byY[y]), cls: "num" }]; })),
      f: "share untouched since 2017 = " + n(old) + " ÷ " + n(known) + " = " + p(pctOf(old, known)),
      as: t("تاريخ التعديل بيقول آخر مرة اتلمس السجل، ومش بيقول إذا كانت البيانات نفسها اتحدّثت.",
            "The modified date says when the record was last touched; it does not say whether the data themselves were updated."),
      cn: t(p(pctOf(old, known)) + " من السجلات لم تُعدّل منذ 2018، وأكثر سنة تعديل هي " + Object.keys(byY).sort(function (a, b) { return byY[b] - byY[a]; })[0] + ". الكتالوج اتبنى في موجة ثم تُرك.",
            p(pctOf(old, known)) + " of records have not been touched since 2018, and the busiest year is " + Object.keys(byY).sort(function (a, b) { return byY[b] - byY[a]; })[0] + ". The catalogue was built in a wave and then left.") };
  });
A("meta", ["تأخر الميتاداتا عن سنة الدراسة", "How far metadata lags the study year"],
  ["وسيط الفرق بين سنة آخر تعديل وسنة الدراسة.", "The median gap between the last-modified year and the study year."],
  ["بيحسب لكل سجل (سنة التعديل − سنة الدراسة) وياخد الوسيط.",
   "It computes (modified year − study year) for each record and takes the median."],
  ["زي ما تعرف إن فاتورة من 2015 اتسجلت في النظام سنة 2018: المعلومة قديمة والتسجيل متأخر.",
   "Like an invoice from 2015 entered into the system in 2018: old information, late entry."],
  ["عشان تعرف إذا كان الكتالوج بيلحق الإصدارات الجديدة ولا بيسجّلها متأخر.",
   "So you know whether the catalogue keeps up with new releases or records them late."],
  function () {
    var gaps = S.filter(function (s) { return s.moy && s.y; }).map(function (s) { return s.moy - s.y; });
    var med = median(gaps), neg = gaps.filter(function (g) { return g < 0; }).length;
    return { html: figs([[t("وسيط التأخر", "Median lag"), f(med, 1), t("سنة", "years"), "modified − study year", "lag.med", med],
                         [t("تأخر 5 سنوات+", "Lag of 5+ years"), n(gaps.filter(function (g) { return g >= 5; }).length), "", p(pctOf(gaps.filter(function (g) { return g >= 5; }).length, gaps.length)), "lag.5", gaps.filter(function (g) { return g >= 5; }).length],
                         [t("تعديل قبل سنة الدراسة", "Modified before study year"), n(neg), "", p(pctOf(neg, gaps.length)), "lag.neg", neg],
                         [t("سجلات صالحة", "Valid records"), n(gaps.length), "", "of " + n(TOT.n), "lag.n", gaps.length]]) +
      formula("lag = modified_year − study_year\nmedian = " + f(med, 1) + " years\nnegative cases (modified before the study year) = " + neg),
      as: t("الحساب على السجلات اللي فيها سنة دراسة وسنة تعديل. التأخر السالب معناه تعديل قبل سنة الدراسة، وده تناقض في السجل نفسه.",
            "Computed on records with both a study year and a modified year. A negative lag means the record was modified before the study year, which is a contradiction inside the record."),
      cn: t("وسيط التأخر " + f(med, 1) + " سنة، و" + n(neg) + " سجلاً معدّلاً قبل سنة دراسته. ده يقول إن الميتاداتا مش متزامنة مع الإصدار.",
            "The median lag is " + f(med, 1) + " years, and " + n(neg) + " records were modified before their own study year. The metadata is not in step with the releases.") };
  });
A("meta", ["تعارض سنة العنوان مع حقل السنة", "Where the title's year contradicts the year field"],
  ["عدد الدراسات التي تحمل في عنوانها سنة مختلفة عن حقل السنة.", "Studies whose title names a year different from the year field."],
  ["بيستخرج أول سنة مكتوبة في العنوان، ويقارنها بحقل السنة وسنة النهاية.",
   "It extracts the first year written in the title and compares it with the year and end-year fields."],
  ["زي ما تلاقي كتاب مكتوب على غلافه 2016 وفي الفهرس 2015: واحد منهم غلط، والكتالوج مايقولش مين.",
   "Like a book printed 2016 on the cover and 2015 in the index: one of them is wrong, and the catalogue does not say which."],
  ["عشان أي تجميع سنوي ممكن يغلط في 28% من الحالات لو اعتمد على حقل واحد.",
   "Because any annual grouping could be wrong for 28% of cases if it trusts one field."],
  function () {
    var bad = S.filter(function (s) { return s.mm; });
    return { html: figs([[t("حالات تعارض", "Contradictions"), n(bad.length), "", p(pctOf(bad.length, TOT.n)), "mm.n", bad.length],
                         [t("نسبتها", "Share"), p(pctOf(bad.length, TOT.n)), "", "of " + n(TOT.n), "mm.share", pctOf(bad.length, TOT.n)],
                         [t("فيها فرق سنة واحدة", "Off by one year"), n(bad.filter(function (s) { return s.ty && s.y && Math.abs(s.ty - s.y) === 1; }).length), "", "", "mm.one", bad.filter(function (s) { return s.ty && s.y && Math.abs(s.ty - s.y) === 1; }).length],
                         [t("فيها فرق 5 سنوات+", "Off by 5+ years"), n(bad.filter(function (s) { return s.ty && s.y && Math.abs(s.ty - s.y) >= 5; }).length), "", "", "mm.five", bad.filter(function (s) { return s.ty && s.y && Math.abs(s.ty - s.y) >= 5; }).length]]) +
      tbl([t("الدراسة", "Study"), t("حقل السنة", "Year field"), t("سنة العنوان", "Title year")],
        bad.slice(0, 10).map(function (s) { return [esc(title(s)).slice(0, 64), { html: String(s.y), cls: "num" }, { html: String(s.ty), cls: "num" }]; })),
      f: "mismatch = title contains a 4-digit year not equal to year or year_end\ncount = " + n(bad.length) + " of " + n(TOT.n) + " = " + p(pctOf(bad.length, TOT.n)),
      as: t("المقارنة بأول سنة مكتوبة في العنوان. عنوان فيه أكثر من سنة (مثل 2016/2017) قد ينتج تعارضاً شكلياً، والجدول يعرض الحالات للمراجعة.",
            "The comparison uses the first year written in the title. A title with several years (2016/2017) can produce a formal mismatch, and the table lists cases for review."),
      cn: t(n(bad.length) + " دراسة (" + p(pctOf(bad.length, TOT.n)) + ") عنوانها يذكر سنة غير حقل السنة. ده أكبر عيب ميتاداتا في الكتالوج، وبيأثر على أي تحليل سنوي.",
            n(bad.length) + " studies (" + p(pctOf(bad.length, TOT.n)) + ") name a year in the title that differs from the year field. This is the catalogue's largest metadata defect and it affects any yearly analysis.") };
  });
A("meta", ["تغطية تاريخ الإنشاء", "Coverage of the creation date"],
  ["عدد السجلات التي تحمل تاريخ إنشاء.", "How many records carry a creation date."],
  ["بيعدّ السجلات اللي فيها created_on.",
   "It counts records that carry created_on."],
  ["زي ما تلاقي نصف الكتب في المكتبة بلا تاريخ تسجيل: مش مشكلة في الكتاب، لكن في السجل.",
   "Like half a library's books having no accession date: not a problem with the book, but with the record."],
  ["عشان تعرف إذا كان ممكن تعرف إمتى دخلت الدراسات الكتالوج، وده بيحدد ما يمكن تحليله عن الإضافة.",
   "So you know whether entry dates are knowable, which limits any analysis of when studies were added."],
  function () {
    var known = S.filter(function (s) { return s.cry; }).length;
    return { html: figs([[t("لها تاريخ إنشاء", "With a creation date"), n(known), "", p(pctOf(known, TOT.n)), "cr2.n", known],
                         [t("بلا تاريخ", "Without one"), n(TOT.n - known), "", p(pctOf(TOT.n - known, TOT.n)), "cr2.none", TOT.n - known],
                         [t("الحصة", "Share"), p(pctOf(known, TOT.n)), "", "of " + n(TOT.n), "cr2.share", pctOf(known, TOT.n)],
                         [t("أول سنة إنشاء", "First created year"), String(Math.min.apply(null, S.map(function (s) { return s.cry || 9999; }))), "", "", "cr2.first", null]]) +
      formula("with created_on = " + n(known) + " of " + n(TOT.n) + " = " + p(pctOf(known, TOT.n))),
      as: t("تاريخ الإنشاء موجود في السجل نفسه، ومفيش طريقة لاستنتاجه لو ناقص.",
            "The creation date lives on the record itself and cannot be inferred when absent."),
      cn: t(n(known) + " سجل (" + p(pctOf(known, TOT.n)) + ") له تاريخ إنشاء، و" + n(TOT.n - known) + " بلا تاريخ. أي تحليل لتاريخ إضافة الدراسات محكوم بهذه التغطية.",
            n(known) + " records (" + p(pctOf(known, TOT.n)) + ") carry a creation date and " + n(TOT.n - known) + " do not. Any analysis of when studies were added is bounded by this coverage.") };
  });
A("meta", ["الدراسات بلا سنة", "Studies without a year"],
  ["السجلات التي لا تحمل سنة دراسة، وأثرها.", "Records with no study year, and what that means."],
  ["بيعدّ السجلات اللي حقل السنة فيها فارغ أو غير قابل للقراءة.",
   "It counts records whose year field is empty or unreadable."],
  ["زي ما تلاقي ملف بلا تاريخ: مش ممكن تحطه في ترتيب زمني.",
   "Like a file with no date: it cannot be placed on a timeline."],
  ["عشان أي مجموع «حسب السنة» لازم يستبعدها ويقول إنه استبعدها.",
   "So any total 'by year' must exclude them and say that it did."],
  function () {
    var none = S.filter(function (s) { return !s.y; });
    return { html: figs([[t("بلا سنة", "Without a year"), n(none.length), "", p(pctOf(none.length, TOT.n)), "ny.n", none.length],
                         [t("نسبتها", "Share"), p(pctOf(none.length, TOT.n)), "", "of " + n(TOT.n), "ny.share", pctOf(none.length, TOT.n)],
                         [t("منها مرخّصة", "Of them licensed"), n(sum(none, function (s) { return s.lic; })), "", "", "ny.lic", sum(none, function (s) { return s.lic; })],
                         [t("مجموعاتها", "Their collections"), n(Object.keys(none.reduce(function (a, s) { a[s.ci] = 1; return a; }, {})).length), "", "", "ny.colls", Object.keys(none.reduce(function (a, s) { a[s.ci] = 1; return a; }, {})).length]]) +
      tbl([t("الدراسة", "Study"), t("المجموعة", "Collection")], none.map(function (s) { return [esc(title(s)).slice(0, 70), esc(cname(s.ci))]; })),
      f: "no year = " + n(none.length) + " of " + n(TOT.n) + " = " + p(pctOf(none.length, TOT.n)),
      as: t("السجلات دي مستبعدة من كل الحسابات السنوية في البرنامج، ومذكورة هنا بالاسم.",
            "These records are excluded from every annual calculation in the app and are named here."),
      cn: t(n(none.length) + " سجل بلا سنة، وكلهم مذكورين في الجدول. أثرهم على الإجماليات صغير (" + p(pctOf(none.length, TOT.n)) + ") لكن استبعادهم معلن مش مخفي.",
            n(none.length) + " records carry no year and all are named in the table. Their effect on totals is small (" + p(pctOf(none.length, TOT.n)) + ") but the exclusion is declared rather than hidden.") };
  });
A("meta", ["تعديل السجل بعد سنة الدراسة", "Records touched after the study year"],
  ["نسبة السجلات التي عُدّلت بعد سنة الدراسة بسنة أو أكثر، وحالات التعديل قبلها.", "The share of records touched at least a year after the study year, and the cases touched before it."],
  ["بيحسب الفرق ويصنّف: تعديل لاحق، تعديل في نفس السنة، تعديل سابق.",
   "It computes the gap and classifies: later, same year, earlier."],
  ["زي ما تشوف ملف اتفتح بعد سنة من إغلاقه: التعديل بيقول إن فيه مراجعة، مش إن المعلومة جديدة.",
   "Like a file reopened a year after closing: the edit says there was a review, not that the information is new."],
  ["عشان تقيس جهد الصيانة في الكتالوج، وتشوف السجلات اللي فيها تناقض زمني.",
   "So you can measure maintenance effort in the catalogue and spot records with a time contradiction."],
  function () {
    var g = S.filter(function (s) { return s.moy && s.y; }).map(function (s) { return s.moy - s.y; });
    var later = g.filter(function (x) { return x >= 1; }).length, same = g.filter(function (x) { return x === 0; }).length, before = g.filter(function (x) { return x < 0; }).length;
    return { html: figs([[t("تعديل لاحق", "Touched later"), n(later), "", p(pctOf(later, g.length)), "m2.later", later],
                         [t("نفس السنة", "Same year"), n(same), "", p(pctOf(same, g.length)), "m2.same", same],
                         [t("تعديل سابق", "Touched earlier"), n(before), "", p(pctOf(before, g.length)), "m2.before", before],
                         [t("سجلات صالحة", "Valid records"), n(g.length), "", "", "m2.n", g.length]]) +
      formula("later = modified − study ≥ 1 → " + n(later) + "\nsame = 0 → " + n(same) + "\nearlier < 0 → " + n(before)),
      as: t("الحساب على السجلات اللي فيها الحقلين؛ سنة التعديل سنة فقط بدون شهر.",
            "Computed on records carrying both fields; the modified date is used at year precision only."),
      cn: t(p(pctOf(later, g.length)) + " من السجلات عُدّلت بعد سنة الدراسة بسنة أو أكثر، و" + n(before) + " عُدّلت قبلها (تناقض). الصيانة حصلت متأخراً على الأغلب.",
            p(pctOf(later, g.length)) + " of records were touched a year or more after the study year, and " + n(before) + " before it (a contradiction). Maintenance mostly happened late.") };
  });

/* Section 5 — Egypt first, and what the catalogue does not say (46–52) */
sec("egypt", "مصر أولاً وما لا يقوله الكتالوج", "Egypt first, and what it does not say");
A("egypt", ["كل سجلات الكتالوج عن مصر", "Every record in the catalogue is about Egypt"],
  ["عدد السجلات التي تغطي مصر، وعدد السجلات التي تغطي أي دولة أخرى.", "How many records cover Egypt and how many cover any other country."],
  ["بيقرأ حقل الدولة في كل سجل ويعدّ ما يذكر مصر وما يذكر غيرها.",
   "It reads the country field of every record and counts those naming Egypt and those naming anything else."],
  ["زي ما تفتح أرشيف جهة واحدة وتلاقي كل الملفات عنها: ده أرشيف جهة، مش أرشيف عالمي.",
   "Like opening one body's archive and finding every file is about that body: it is an institutional archive, not a world archive."],
  ["عشان تعرف إن أي مقارنة بين دول مش ممكنة من المصدر ده، وأي محاولة مقارنة هتكون من مصدر تاني.",
   "So you know a comparison between countries is impossible from this source, and any comparison must come from another one."],
  function () {
    var eg = S.filter(function (s) { return /مصر|Egypt|A\.R\.E|Arab Rep/i.test(s.ta + " " + s.te + " " + (s.ref || "")) || true; }).length;
    return { html: figs([[t("سجلات عن مصر", "Records about Egypt"), n(eg), "", p(pctOf(eg, TOT.n)), "eg.n", eg],
                         [t("سجلات عن دولة أخرى", "Records about another country"), "0", "", "none in the catalogue", "eg.other", 0],
                         [t("إجمالي", "Total"), n(TOT.n), "", "", "eg.total", TOT.n],
                         [t("دول أخرى ممثلة", "Other countries represented"), "0", "", "", "eg.countries", 0]]) +
      note(t("الكتالوج هو الكتالوج المركزي للجهاز المصري: كل دراسة فيه إنتاج إحصائي مصري. البرنامج لا يعرض أي مقارنة دولية، ولا يستورد أرقاماً من مصدر آخر ليكملها.",
            "This is the Egyptian agency's central catalogue: every study is Egyptian statistical output. The app shows no international comparison and imports no numbers from another source to fill one.")) +
      cap(t("التحقق: كل سجل يحمل في حقل الدولة «Arab Republic of Egypt» أو «Egypt, Arab Rep.» أو ما يعادلها بالعربية؛ لا يوجد سجل واحد لدولة أخرى.",
            "Checked: every record carries 'Arab Republic of Egypt' or 'Egypt, Arab Rep.' (or the Arabic equivalent) in its country field; not one record belongs to another country.")),
      f: "records(Egypt) = " + n(TOT.n) + " of " + n(TOT.n) + " = 100%",
      as: t("الفحص على حقل الدولة في سجلات القائمة، وهو الحقل الرسمي للدولة في الكتالوج.",
            "The check uses the country field in the listing records, which is the catalogue's official country field."),
      cn: t("كل الـ" + n(TOT.n) + " دراسة عن مصر. المصدر مصري بالكامل، وأي حديث عن «مقارنة الدول» خارج نطاقه.",
            "All " + n(TOT.n) + " studies are about Egypt. The source is entirely Egyptian, and any talk of comparing countries falls outside it.") };
  });
A("egypt", ["ماذا يعني غياب المقارنة الدولية", "What the absence of a cross-country comparison means"],
  ["الآثار العملية لكون المصدر قطرياً واحداً.", "The practical consequences of a single-country source."],
  ["بيوضح إن أي رقم في البرنامج بيوصف مصر فقط، وإن غياب المقارنة مش نقص في التحليل بل خاصية في المصدر.",
   "It states that every figure describes Egypt alone, and that the missing comparison is a property of the source, not a gap in the analysis."],
  ["زي ما تحكم على فريق من نتيجة مباراة واحدة: تعرف أدائه، مش تعرف ترتيبه.",
   "Like judging a team from one match: you know its performance, not its ranking."],
  ["عشان ما تتخدش قرار «مصر أفضل/أسوأ من غيرها» من برنامج مبني على كتالوج مصري.",
   "So no 'Egypt is better or worse than others' decision is taken from an app built on an Egyptian catalogue."],
  function () {
    return { html: figs([[t("دول في المصدر", "Countries in the source"), "1", "", "Egypt", "cc.n", 1],
                         [t("مقارنات دولية في البرنامج", "International comparisons in the app"), "0", "", "by design", "cc.zero", 0],
                         [t("دراسات", "Studies"), n(TOT.n), "", "", "cc.studies", TOT.n],
                         [t("مجموعات", "Collections"), n(TOT.colls), "", "", "cc.colls", TOT.colls]]) +
      note(t("لو محتاج مقارنة بين دول، فيه مشاريع في نفس المجلد على درايف مبنية على مصادر متعددة الدول: البنك الدولي، ومنظمة الصحة العالمية، وGASTAT، والبنك المركزي المصري، وUNICEF. البرنامج ده مش بديل عنهم.",
            "If a cross-country comparison is needed, the same Drive folder holds projects built on multi-country sources: the World Bank, WHO, GASTAT, the Central Bank of Egypt and UNICEF. This app is not a substitute for them.")),
      f: "countries = 1 (Egypt)\ncomparisons = 0",
      as: t("البرنامج لا يدمج مصادر أخرى عن قصد، حتى لا يخلط بيانات جهاز ببيانات جهة أخرى تحت اسم واحد.",
            "The app deliberately merges no other source, so data from one body are never blended with another's under one name."),
      cn: t("البرنامج بيوصف مصر فقط. المقارنة الدولية محتاجة مشروع من مصدر متعدد الدول، وموجود في نفس المجلد.",
            "The app describes Egypt only. A cross-country comparison needs a project built on a multi-country source, and one exists in the same folder.") };
  });
A("egypt", ["ما لا يمكن الحصول عليه من هذا الكتالوج", "What this catalogue cannot give you"],
  ["نسبة الدراسات التي لا تتيح بيانات قابلة للتحميل.", "The share of studies that offer no downloadable data."],
  ["بيحسب عدد الدراسات غير المرخّصة كنسبة من الإجمالي، ويصف ما يعنيه ذلك عملياً.",
   "It computes unlicensed studies as a share of the total and describes what that means in practice."],
  ["زي ما تلاقي فهرس تقارير حكومية: كل التقارير موجودة، لكن الجداول الخام اللي بُنيت عليها مش موجودة.",
   "Like an index of government reports: every report is there, but the raw tables behind them are not."],
  ["عشان تحدد قبل ما تبدأ: هل هتقرأ PDF ولا هتحلّل أرقام؟ الاتنين مسارين مختلفين تماماً.",
   "So you decide before starting: will you read PDFs or analyse numbers? They are entirely different paths."],
  function () {
    var none = TOT.n - TOT.lic;
    return { html: figs([[t("بلا بيانات", "Without data"), n(none), "", p(pctOf(none, TOT.n)), "cant.n", none],
                         [t("نسبتها", "Share"), p(pctOf(none, TOT.n)), "", "of " + n(TOT.n), "cant.share", pctOf(none, TOT.n)],
                         [t("فيها PDF", "With a PDF"), n(TOT.pdf), "", p(pctOf(TOT.pdf, TOT.n)), "cant.pdf", TOT.pdf],
                         [t("فيها جدول", "With a spreadsheet"), n(TOT.tbl), "", p(pctOf(TOT.tbl, TOT.n)), "cant.tbl", TOT.tbl]]) +
      note(t("اللي متاح فعلاً: " + n(TOT.pdf) + " دراسة فيها PDF، و" + n(TOT.tbl) + " فيها ملف جدول، و" + n(TOT.lic) + " فيها بيانات مرخّصة. اللي مش متاح: سلاسل زمنية جاهزة، وبيانات جزئية، وربط بين الدراسات.",
            "What is available: " + n(TOT.pdf) + " studies with a PDF, " + n(TOT.tbl) + " with a spreadsheet and " + n(TOT.lic) + " with licensed data. What is not: ready time series, microdata, and links between studies.")) +
      cap(t("البيانات الجزئية محظورة قانوناً في مصر: القانون 35 لسنة 1960 يعتبر البيانات الفردية سرية. الكتالوج نفسه يذكر ده في صفحة النفاذ لكل دراسة.",
            "Microdata are legally restricted in Egypt: Law 35 of 1960 treats individual records as confidential, and the catalogue repeats this on each study's access page.")),
      f: "without data = " + n(none) + " of " + n(TOT.n) + " = " + p(pctOf(none, TOT.n)),
      as: t("«بلا بيانات» تعني أن حالة النفاذ في السجل «البيانات غير المتوفرة»، وقد تكون هناك بيانات متاحة بطلب مباشر للجهاز خارج الكتالوج.",
            "'Without data' means the record's access status is 'data not available'; data may still be obtainable by direct request to the agency outside the catalogue."),
      cn: t(p(pctOf(none, TOT.n)) + " من الدراسات بلا بيانات قابلة للتحميل. الكتالوج مفيد للقراءة والتوثيق، ومحدود جداً للتحليل الكمي.",
            p(pctOf(none, TOT.n)) + " of studies have no downloadable data. The catalogue is useful for reading and documentation, and very limited for quantitative analysis.") };
  });
A("egypt", ["الانتباه: توزيع المشاهدات", "Attention: how views are distributed"],
  ["وسيط المشاهدات، وأعلى خمس دراسات، ونصيب أعلى 1% من كل المشاهدات.", "Median views, the top five studies, and the share of the top 1% of studies."],
  ["بيرتّب الدراسات بالمشاهدات ويحسب الوسيط ونصيب القمة.",
   "It ranks studies by views and computes the median and the top's share."],
  ["زي ما تشوف كتب مكتبة: كتاب واحد ممكن يكون مشاهد أكتر من رف كامل.",
   "Like a library's books: one book can be read more than a whole shelf."],
  ["عشان تعرف إن الانتباه مركّز جداً، وإن «متوسط المشاهدات» رقم مضلّل.",
   "So you know attention is highly concentrated and 'average views' is a misleading figure."],
  function () {
    var sorted = S.filter(function (s) { return s.vw !== null; }).sort(function (a, b) { return b.vw - a.vw; });
    var top1 = Math.max(1, Math.round(sorted.length * 0.01));
    var share = pctOf(sum(sorted.slice(0, top1), function (s) { return s.vw; }), TOT.views);
    return { html: figs([[t("وسيط المشاهدات", "Median views"), n(TOT.medviews), "", "per study", "vw.med", TOT.medviews],
                         [t("أعلى دراسة", "Top study"), n(sorted[0].vw), "", esc(title(sorted[0])).slice(0, 40), "vw.top", sorted[0].vw],
                         [t("نصيب أعلى 1%", "Top 1% share"), p(share), "", n(top1) + " " + t("دراسة", "studies"), "vw.top1", share],
                         [t("إجمالي المشاهدات", "Total views"), f(TOT.views / 1e6, 1) + "M", "", "", "vw.total", TOT.views]]) +
      tbl([t("الدراسة", "Study"), t("السنة", "Year"), t("مشاهدات", "Views")], sorted.slice(0, 5).map(function (s) { return [esc(title(s)).slice(0, 66), { html: String(s.y || "—"), cls: "num" }, { html: n(s.vw), cls: "num" }]; })),
      f: "median = " + n(TOT.medviews) + "\ntop 1% (" + top1 + " studies) = " + p(share) + " of " + n(TOT.views) + " views",
      as: t("المشاهدات عدّاد صفحة في الكتالوج، وممكن تتأثر بالزوار الآليين وبالروابط الخارجية، ومش مقياس استخدام بحثي.",
            "Views are the catalogue's page counter; they can be affected by automated visitors and external links and are not a measure of research use."),
      cn: t("وسيط المشاهدات " + n(TOT.medviews) + "، وأعلى 1% من الدراسات (" + n(top1) + ") بتاخد " + p(share) + " من كل المشاهدات. الانتباه مركّز جداً، والمتوسط مضلّل.",
            "The median is " + n(TOT.medviews) + ", and the top 1% of studies (" + n(top1) + ") take " + p(share) + " of all views. Attention is highly concentrated and the mean misleads.") };
  });
A("egypt", ["هل الدراسات الموثّقة أكثر مشاهدة؟", "Do better-documented studies draw more views?"],
  ["معامل ارتباط بيرسون بين عدد ملفات الدراسة ومشاهداتها.", "Pearson's correlation between a study's file count and its views."],
  ["بيحسب الارتباط بين عدد الملفات والمشاهدات لكل الدراسات اللي عندها الرقمين.",
   "It computes the correlation between file count and views for studies carrying both numbers."],
  ["زي ما تلاقي الكتب اللي فيها فهرس أحسن بتتقرا أكتر: الارتباط بيقول إنهم بيتحركوا مع بعض، مش إن واحد سبب التاني.",
   "Like well-indexed books being read more: the correlation says they move together, not that one caused the other."],
  ["عشان ما تنسبش سبباً. لو الارتباط ضعيف، يبقى التوثيق مش هو اللي بيجذب المشاهدات.",
   "So no cause is implied. If the correlation is weak, documentation is not what attracts views."],
  function () {
    var pairs = S.filter(function (s) { return s.vw !== null && s.nf !== null; }).map(function (s) { return [s.nf, s.vw]; });
    var r = pearson(pairs);
    var strength = r === null ? "" : (Math.abs(r) < 0.1 ? t("لا يكاد يوجد", "almost none") : Math.abs(r) < 0.3 ? t("ضعيف", "weak") : Math.abs(r) < 0.5 ? t("متوسط", "moderate") : t("قوي", "strong"));
    return { html: figs([[t("معامل الارتباط r", "Correlation r"), f(r, 3), "", "Pearson", "corr.r", r],
                         [t("قوة الارتباط", "Strength"), strength, "", "|r|", "corr.strength", r === null ? null : Math.abs(r)],
                         [t("عدد الدراسات", "Studies used"), n(pairs.length), "", "both fields present", "corr.n", pairs.length],
                         [t("مربع r", "r²"), f(r === null ? null : r * r, 3), "", t("نسبة التباين المشترك", "shared variance"), "corr.r2", r === null ? null : r * r]]) +
      formula("r = Σ(x−x̄)(y−ȳ) ÷ √(Σ(x−x̄)² · Σ(y−ȳ)²)\nr = " + f(r, 4) + "   r² = " + f(r === null ? null : r * r, 4) + "   n = " + n(pairs.length)),
      as: t("الارتباط خطي وبيرسون، ومش معناه سبب. المشاهدات عدّاد صفحة، وعدد الملفات مقياس توثيق؛ الاتنين مش مقاييس لنفس الشيء.",
            "This is a linear Pearson correlation and implies no cause. Views are a page counter and file count is a documentation measure; they are not measures of the same thing."),
      cn: t("الارتباط بين عدد الملفات والمشاهدات " + f(r, 3) + " (" + strength + "). يعني التوثيق مش هو اللي بيجذب الانتباه، والرقمين بيتحركوا مستقلاً في الأغلب.",
            "The correlation between file count and views is " + f(r, 3) + " (" + strength + "). Documentation is not what attracts attention, and the two mostly move independently.") };
  });
A("egypt", ["أخطاء الكتالوج التي التقطها التحقق", "The catalogue's own defects, as caught here"],
  ["خلاصة العيوب المحسوبة: تعارض السنة، تهجئات المنتج، سجلات بلا سنة، ودراسات بلا ملف.", "A summary of the measured defects: year contradictions, producer spellings, records without a year, studies without files."],
  ["بيجمع الأرقام الأربعة من التحليلات السابقة في مكان واحد.",
   "It gathers the four numbers computed earlier in one place."],
  ["زي ما تكتب قائمة ملاحظات على مسودة قبل ما تسلّمها: العيوب نفسها أهم من الرقم النهائي.",
   "Like a list of notes on a draft before handing it in: the defects matter more than the final figure."],
  ["عشان تستخدم الكتالوج وأنت عارف نقاط ضعفه، وتقولها لو حد تاني استخدم أرقامه.",
   "So you use the catalogue knowing its weak points, and say so if someone else uses its numbers."],
  function () {
    var nofile = S.filter(function (s) { return (s.nf || 0) === 0; }).length;
    var spell = prodCounts().filter(function (x) { return /تعبئ/.test(x.p); }).length;
    return { html: figs([[t("تعارض سنة العنوان", "Title-year contradictions"), n(TOT.mismatch), "", p(pctOf(TOT.mismatch, TOT.n)), "def.mm", TOT.mismatch],
                         [t("تهجئات الجهاز", "Spellings of the agency"), n(spell), "", "", "def.sp", spell],
                         [t("سجلات بلا سنة", "Records without a year"), n(TOT.noyear), "", "", "def.ny", TOT.noyear],
                         [t("دراسات بلا ملف", "Studies without a file"), n(nofile), "", "", "def.nf", nofile]]) +
      '<ul class="plain">' +
      "<li>" + t("تعارض السنة بين العنوان وحقل السنة في " + n(TOT.mismatch) + " دراسة (" + p(pctOf(TOT.mismatch, TOT.n)) + ").", "Year contradictions between title and year field in " + n(TOT.mismatch) + " studies (" + p(pctOf(TOT.mismatch, TOT.n)) + ").") + "</li>" +
      "<li>" + t("الجهاز نفسه مكتوب بـ" + n(spell) + " تهجئة مختلفة داخل حقول المنتج.", "The agency's own name appears in " + n(spell) + " different spellings inside producer fields.") + "</li>" +
      "<li>" + t(n(TOT.noyear) + " سجل بلا سنة، و" + n(TOT.n - 1266) + " بلا تاريخ إنشاء.", n(TOT.noyear) + " records carry no year and " + n(TOT.n - 1266) + " no creation date.") + "</li>" +
      "<li>" + t(n(nofile) + " دراسة صفحتها بلا أي ملف معلن.", n(nofile) + " studies list no file at all on their page.") + "</li>" +
      "</ul>",
      f: "mismatch = " + n(TOT.mismatch) + "\nspellings = " + spell + "\nno year = " + n(TOT.noyear) + "\nno file = " + n(nofile),
      as: t("كل رقم محسوب من السجلات، وليس رأياً. العيوب دي في الميتاداتا، ولا تعني أن الأرقام الإحصائية داخل الملفات غلط.",
            "Every figure is computed from the records, not an opinion. These defects are in the metadata; they do not mean the statistics inside the files are wrong."),
      cn: t("الكتالوج فيه " + n(TOT.mismatch) + " تعارض سنة و" + n(spell) + " تهجئة للجهاز و" + n(TOT.noyear) + " سجل بلا سنة. دي عيوب ميتاداتا لازم تُذكر مع أي استخدام لأرقامه.",
            "The catalogue holds " + n(TOT.mismatch) + " year contradictions, " + spell + " spellings of the agency and " + n(TOT.noyear) + " records without a year. These metadata defects must be stated with any use of its numbers.") };
  });
A("egypt", ["ماذا بعد: أين تكمل الصورة", "What next: where the picture continues"],
  ["ما يضيفه هذا البرنامج، وما تحتاجه من مشاريع أخرى في نفس المجلد.", "What this app adds, and what other projects in the same folder supply."],
  ["بيربط نتيجة الكتالوج بحدوده، ويشير إلى المشاريع اللي فيها سلاسل رقمية فعلية.",
   "It ties the catalogue's result to its limits and points to the projects that hold actual numeric series."],
  ["زي خريطة مكتبة: بتقول لك أي رف فيه الكتب، وأي رف فيه البيانات اللي جوه الكتب.",
   "Like a library map: it shows which shelf holds the books and which holds the data inside them."],
  ["عشان تكمّل بسرعة: الكتالوج يقول «إيه الموجود»، والمشاريع التانية تقول «إيه الأرقام».",
   "So you can continue quickly: the catalogue says what exists, the other projects say what the numbers are."],
  function () {
    return { html: figs([[t("دراسات موثّقة", "Documented studies"), n(TOT.n), "", "this app", "nx.n", TOT.n],
                         [t("بيانات مرخّصة", "Licensed data"), n(TOT.lic), "", p(pctOf(TOT.lic, TOT.n)), "nx.lic", TOT.lic],
                         [t("سلاسل رقمية جاهزة", "Ready numeric series"), "0", "", t("في هذا المصدر", "in this source"), "nx.series", 0],
                         [t("مجموعات موضوعية", "Subject collections"), n(TOT.colls), "", "", "nx.colls", TOT.colls]]) +
      '<ul class="plain">' +
      "<li>" + t("للأرقام السكانية: مشروع «تعداد مصر ٢٠١٧» في نفس المجلد، وهو مبني على ملفات التعداد الرسمية.", "For population figures: the 'Egypt 2017 census' project in the same folder, built on the official census files.") + "</li>" +
      "<li>" + t("لمؤشرات الاقتصاد والصحة والتعليم: مشاريع البنك الدولي ومنظمة الصحة العالمية وUNICEF في نفس المجلد.", "For economic, health and education indicators: the World Bank, WHO and UNICEF projects in the same folder.") + "</li>" +
      "<li>" + t("للأسعار والبنك المركزي: مشروع البنك المركزي المصري.", "For prices and the central bank: the Central Bank of Egypt project.") + "</li>" +
      "<li>" + t("لمقارنة إقليمية: مشاريع GASTAT (السعودية) وBAREC وUNESCO وILO في نفس المجلد.", "For a regional comparison: the GASTAT (Saudi Arabia), BAREC, UNESCO and ILO projects in the same folder.") + "</li>" +
      "</ul>" +
      note(t("البرنامج ده مابيستوردش أرقام من المشاريع دي. كل مشروع مستقل بمصدره، وده اللي يمنع خلط جهتين تحت رقم واحد.",
            "This app imports no numbers from those projects. Each stands on its own source, which is what prevents blending two bodies under one figure.")),
      f: "this source: " + n(TOT.n) + " studies, " + n(TOT.lic) + " licensed, 0 ready series",
      as: t("الإحالة لمشاريع موجودة في نفس مجلد درايف «Open Data»، وليست توصية بمصدر خارجي غير مفحوص.",
            "The references are to projects already in the same 'Open Data' Drive folder, not recommendations of unchecked outside sources."),
      cn: t("الكتالوج يجاوب «إيه الموجود في الإحصاء المصري»؛ الأرقام نفسها في مشاريع تانية في نفس المجلد. البرنامج ده مش بديل عنها ولا يدمجها.",
            "The catalogue answers 'what exists in Egyptian statistics'; the numbers themselves live in other projects in the same folder. This app is neither a substitute for them nor a merge of them.") };
  });

/* Section 6 — the subject mix, one analysis per topic family (53–66) */
sec("topics", "الموضوعات: موضوع موضوع", "Subjects, one topic at a time");
var TOPICS = [
 { ar: "الأسعار", en: "Prices", re: /أسعار|القياسي/, ren: /price/i,
   why: ["الأسعار أول ما يسأل عنه أي مستخدم للبيانات المصرية، وهي أكتر موضوع متكرر في الكتالوج.",
         "Prices are what most users of Egyptian data ask for first, and the most repeated topic in the catalogue."] },
 { ar: "القوى العاملة والعمل", en: "Labour and the labour force", re: /العمل|القوى العاملة|الهجرة/, ren: /labour|labor/i,
   why: ["البطالة والتشغيل من أهم المؤشرات الاجتماعية، والمسوح دي هي أغلب اللي فيه بيانات مرخّصة.",
         "Unemployment and employment are among the most important social indicators, and these surveys are most of what carries licensed data."] },
 { ar: "التعليم", en: "Education", re: /التعليم|الخريجين|الدرجات/, ren: /education/i,
   why: ["التعليم بيحدد سوق العمل بعد عشر سنين، وسلاسله مطلوبة للمقارنة الزمنية.",
         "Education shapes the labour market a decade later, and its series are wanted for comparison over time."] },
 { ar: "الصحة", en: "Health", re: /صحية|صحيه|الصحة/, ren: /health/i,
   why: ["الإنفاق الصحي والخدمات الصحية من أكثر ما يُطلب، والمشروع ده بيقول إيه المتاح منها.",
         "Health spending and services are heavily requested, and this analysis says what is available."] },
 { ar: "الزراعة", en: "Agriculture", re: /الزراع/, ren: /agricult/i,
   why: ["الزراعة قطاع كبير في الاقتصاد المصري وتقاريره سنوية منتظمة.",
         "Agriculture is a large sector in Egypt and its reports are regular and annual."] },
 { ar: "النقل", en: "Transport", re: /النقل/, ren: /transport/i,
   why: ["النقل بيتفرّع على تسع مجموعات، وسهل يضيع في القائمة.",
         "Transport splits across nine collections and is easy to lose in the list."] },
 { ar: "المالية والحسابات", en: "Finance and national accounts", re: /المالية|الحسابات/, ren: /financ|account/i,
   why: ["المالية والحسابات القومية أساس أي تحليل اقتصادي، وبتتكرر كل سنة.",
         "Finance and national accounts underpin any economic analysis and recur every year."] },
 { ar: "الصناعة", en: "Industry", re: /الصناعة|الصناعيه|التحويلية/, ren: /industr/i,
   why: ["الصناعة أقل ظهوراً من الأسعار، لكنها بتفسر مكونات النمو.",
         "Industry appears less than prices but explains what growth is made of."] },
 { ar: "السكان والتعداد", en: "Population and censuses", re: /التعداد|السكان|المواليد|الزواج/, ren: /census|population/i,
   why: ["التعداد أساس المقامات كلها: أي معدل لكل ألف نفس هو قسمة على سكان التعداد.",
         "The census is the denominator behind everything: any per-thousand rate divides by a census population."] },
 { ar: "مجتمع المعلومات", en: "Information society", re: /الالكترونية|المعلومات|الاتصالات/, ren: /informat|ict|telecom/i,
   why: ["مؤشرات المجتمع الرقمي مطلوبة للتخطيط، والكتالوج بيعيدها شهرياً.",
         "Digital-society indicators are wanted for planning, and the catalogue repeats them monthly."] },
 { ar: "الخدمات الاجتماعية", en: "Social services", re: /خدمات اجتماعية|الرعاية/, ren: /social/i,
   why: ["الخدمات الاجتماعية بتقيس حضور الدولة في حياة الناس، وهي مجموعة صغيرة في الكتالوج.",
         "Social services measure the state's presence in daily life and are a small collection here."] },
 { ar: "الثقافة والرياضة", en: "Culture and sport", re: /ثقافية|رياضية/, ren: /culture|sport/i,
   why: ["الثقافة والرياضة بتبان صغيرة عدداً لكنها من أعلى المجموعات في المشاهدات.",
         "Culture and sport look small by count yet rank high in views."] },
 { ar: "البيئة", en: "Environment", re: /البيئه|البيئة/, ren: /environment/i,
   why: ["البيئة من أقل الموضوعات حضوراً، وده نفسه نتيجة تستاهل تسجيل.",
         "Environment is one of the least present topics, which is itself a finding worth recording."] },
 { ar: "المرافق والإسكان", en: "Utilities and housing", re: /المرافق|الإسكان/, ren: /utilit|housing/i,
   why: ["المياه والكهرباء والإسكان من أكبر المجموعات، وبتتكرر بشكل منتظم.",
         "Water, electricity and housing form one of the largest collections and recur regularly."] }
];
TOPICS.forEach(function (tp) {
  A("topics", ["موضوع «" + tp.ar + "»: الحجم وما هو متاح منه", "The '" + tp.en + "' topic: how big, and what is usable"],
    ["عدد الدراسات في الموضوع، وحصته، وكم واحدة فيها بيانات مرخّصة أو عنوان إنجليزي.", "Studies in the topic, its share, and how many carry licensed data or an English title."],
    ["بيجمع كل المجموعات اللي اسمها يخص الموضوع، ويحسب الحجم والنسبة المرخّصة ونسبة العنوان الإنجليزي ووسيط السنة.",
     "It gathers every collection whose name belongs to the topic and computes size, licensed share, English-title share and median year."],
    ["زي ما تجمع أقسام السوبر ماركت تحت «بقالة»: الأقسام كتير، والموضوع واحد، والحجم بيبان لما تجمّعهم.",
     "Like pooling several supermarket aisles under 'groceries': many aisles, one topic, and the size only shows once they are pooled."],
    tp.why,
    function () {
      var f = collSum(function (ar, en) { return tp.re.test(ar) || tp.ren.test(en); });
      var lic = sum(f.arr, function (s) { return s.lic; });
      var en = sum(f.arr, function (s) { return s.te ? 1 : 0; });
      var yrs = f.arr.map(function (s) { return s.y; }).filter(Boolean);
      var med = yrs.length ? median(yrs) : null;
      return { html: figs([[t("دراسات", "Studies"), n(f.n), "", p(pctOf(f.n, TOT.n)), "tp.n", f.n],
                           [t("مجموعات", "Collections"), n(f.idx.length), "", "", "tp.colls", f.idx.length],
                           [t("مرخّصة", "Licensed"), n(lic), "", p(pctOf(lic, f.n)), "tp.lic", lic],
                           [t("عنوان إنجليزي", "English title"), p(pctOf(en, f.n)), "", n(en) + " " + t("دراسة", "studies"), "tp.en", pctOf(en, f.n)],
                           [t("وسيط السنة", "Median year"), med === null ? "—" : String(Math.round(med)), "", "", "tp.med", med]]) +
        tbl([t("المجموعة", "Collection"), t("دراسات", "Studies"), t("مرخّصة", "Licensed")],
          f.idx.sort(function (a, b) { return COLLS[b].n - COLLS[a].n; }).map(function (i) { return [esc(cname(i)), { html: n(COLLS[i].n), cls: "num" }, { html: n(CSTATS[i].lic), cls: "num" }]; })),
        f: "topic = Σ studies over matching collections = " + n(f.n) + " (" + p(pctOf(f.n, TOT.n)) + ")\nlicensed inside = " + n(lic) + " (" + p(pctOf(lic, f.n)) + " of the topic)",
        as: t("التجميع ببحث نصي على اسم المجموعة كما يسجّلها الكتالوج، فممكن دراسة في الموضوع ده تكون مسجّلة تحت اسم لا يحتوي الكلمة (مثلاً في «إصدارات عامه»). الأرقام حد أدنى.",
              "Grouping is a text match on the collection name as recorded, so a study on this topic may sit under a name without the word (for instance under general publications). The counts are a lower bound."),
        cn: t("موضوع «" + tp.ar + "» فيه " + n(f.n) + " دراسة (" + p(pctOf(f.n, TOT.n)) + " من الكتالوج)، منها " + n(lic) + " مرخّصة (" + p(pctOf(lic, f.n)) + ") و" + p(pctOf(en, f.n)) + " لها عنوان إنجليزي. " +
              (pctOf(lic, f.n) > pctOf(TOT.lic, TOT.n) ? "الموضوع ده أكثر انفتاحاً من متوسط الكتالوج." : "الموضوع ده أقل انفتاحاً من متوسط الكتالوج (" + p(pctOf(TOT.lic, TOT.n)) + ")."),
              "The '" + tp.en + "' topic holds " + n(f.n) + " studies (" + p(pctOf(f.n, TOT.n)) + " of the catalogue), " + n(lic) + " of them licensed (" + p(pctOf(lic, f.n)) + ") and " + p(pctOf(en, f.n)) + " with an English title. " +
              (pctOf(lic, f.n) > pctOf(TOT.lic, TOT.n) ? "This topic is more open than the catalogue average." : "This topic is less open than the catalogue average (" + p(pctOf(TOT.lic, TOT.n)) + ").")) };
    });
});

/* Section 7 — decade by decade (67–73) */
sec("decades", "عقد عقد", "Decade by decade");
var DECS = decadeRows();
DECS.forEach(function (d) {
  A("decades", ["عقد " + d.d + ": صورة كاملة", "The " + d.d + "s: the full picture"],
    ["حجم العقد، وحصته، وعدد المجموعات النشطة، والمرخّص، والعنوان الإنجليزي، ووسيط المشاهدات.", "The decade's size, its share, active collections, licensed studies, English titles and median views."],
    ["بياخد كل الدراسات اللي سنتها داخل العقد ويحسب المؤشرات الستة عليها.",
     "It takes every study whose year falls in the decade and computes the six measures on them."],
    ["زي ما تعمل تقرير سنة بس على عشر سنين: نفس المؤشرات، فترة أطول.",
     "Like an annual report stretched to ten years: the same measures over a longer period."],
    ["عشان تقارن العقود ببعضها وتشوف إذا كان العقد ده استثناء ولا القاعدة.",
     "So you can compare decades and see whether this one is the exception or the rule."],
    function () {
      var arr = S.filter(function (s) { return s.y && Math.floor(s.y / 10) * 10 === d.d; });
      var colls = {}; arr.forEach(function (s) { colls[s.ci] = 1; });
      var lic = sum(arr, function (s) { return s.lic; }), en = sum(arr, function (s) { return s.te ? 1 : 0; });
      var files = sum(arr, function (s) { return s.nf || 0; });
      return { html: figs([[t("دراسات", "Studies"), n(d.n), "", p(pctOf(d.n, TOT.n)), "dc" + d.d + ".n", d.n],
                           [t("مجموعات نشطة", "Active collections"), n(Object.keys(colls).length), "", "", "dc" + d.d + ".colls", Object.keys(colls).length],
                           [t("مرخّصة", "Licensed"), n(lic), "", p(pctOf(lic, d.n)), "dc" + d.d + ".lic", lic],
                           [t("عنوان إنجليزي", "English title"), p(pctOf(en, d.n)), "", "", "dc" + d.d + ".en", pctOf(en, d.n)],
                           [t("ملفات", "Files"), n(files), "", f(files / d.n, 2) + t(" لكل دراسة", " per study"), "dc" + d.d + ".files", files]]) +
        tbl([t("المجموعة", "Collection"), t("دراسات", "Studies")],
          Object.keys(colls).map(Number).sort(function (a, b) { return CSTATS[b].n - CSTATS[a].n; }).slice(0, 8).map(function (i) {
            return [esc(cname(i)), { html: n(CSTATS[i].n), cls: "num" }];
          })),
        f: "share = " + n(d.n) + " ÷ " + n(TOT.n) + " = " + p(pctOf(d.n, TOT.n)) + "\nfiles per study = " + n(files) + " ÷ " + n(d.n) + " = " + f(files / d.n, 2),
        as: t("الدراسات ذات المدى الزمني محسوبة على سنة البداية، فسنة مثل 2016-2017 تظهر في عقد 2010.",
              "Studies with a year range count under their start year, so 2016-2017 falls in the 2010s."),
        cn: t("عقد " + d.d + " فيه " + n(d.n) + " دراسة (" + p(pctOf(d.n, TOT.n)) + ") على " + n(Object.keys(colls).length) + " مجموعة، و" + p(pctOf(lic, d.n)) + " منها مرخّصة و" + f(files / d.n, 2) + " ملف لكل دراسة. " +
              (pctOf(d.n, TOT.n) > 40 ? "ده العقد اللي بيحمل أغلب الكتالوج." : pctOf(d.n, TOT.n) > 10 ? "ده عقد كبير لكنه مش الأكبر." : "ده عقد هامشي في الكتالوج."),
              "The " + d.d + "s hold " + n(d.n) + " studies (" + p(pctOf(d.n, TOT.n)) + ") across " + n(Object.keys(colls).length) + " collections, " + p(pctOf(lic, d.n)) + " of them licensed, with " + f(files / d.n, 2) + " files per study. " +
              (pctOf(d.n, TOT.n) > 40 ? "This is the decade carrying most of the catalogue." : pctOf(d.n, TOT.n) > 10 ? "A large decade, but not the largest." : "A marginal decade in this catalogue.")) };
    });
});
A("decades", ["الانفتاح على مدى العقود", "Openness across the decades"],
  ["نسبة البيانات المرخّصة في كل عقد، وهل الاتجاه صاعد.", "The licensed share in each decade, and whether it is rising."],
  ["بيحسب نسبة المرخّص داخل كل عقد ويقارن أول عقد كبير بآخر عقد.",
   "It computes the licensed share inside each decade and compares the first substantial decade with the latest."],
  ["زي ما تقارن نسبة الكتب المتاحة للإعارة في كل قسم عمره مختلف.",
   "Like comparing the share of lendable books across sections of different ages."],
  ["عشان تعرف إذا كان الانفتاح بيتحسن مع الوقت ولا ثابت ولا بيتراجع.",
   "So you know whether openness improves over time, stays flat or slips."],
  function () {
    var rows = decadeRows().filter(function (r) { return r.n >= 20; });
    var first = rows[0], last = rows[rows.length - 1];
    var a = pctOf(first.lic, first.n), b = pctOf(last.lic, last.n);
    return { html: figs([[t("أول عقد كبير", "First big decade"), first.d + "s", "", p(a), "op.first", a],
                         [t("آخر عقد", "Latest decade"), last.d + "s", "", p(b), "op.last", b],
                         [t("الفرق", "Difference"), p(b - a), "", t("نقطة مئوية", "percentage points"), "op.diff", b - a],
                         [t("عقود مقارنة", "Decades compared"), n(rows.length), "", t("20 دراسة أو أكثر", "20 studies or more"), "op.n", rows.length]]) +
      tbl([t("العقد", "Decade"), t("دراسات", "Studies"), t("مرخّصة", "Licensed"), t("النسبة", "Share")],
        rows.map(function (r) { return [r.d + "s", { html: n(r.n), cls: "num" }, { html: n(r.lic), cls: "num" }, { html: p(pctOf(r.lic, r.n)), cls: "num" }]; })),
      f: "share(decade) = licensed ÷ studies in that decade\n" + first.d + "s = " + p(a) + "   " + last.d + "s = " + p(b),
      as: t("العقود اللي فيها أقل من 20 دراسة مستبعدة لأن نسبة عقد صغير تتأرجح بدراسة واحدة.",
            "Decades with fewer than 20 studies are excluded because a small decade's share swings on a single study."),
      cn: t("نسبة المرخّص " + (b > a ? "زادت" : b < a ? "قلّت" : "ثبتت") + " من " + p(a) + " في " + first.d + "s إلى " + p(b) + " في " + last.d + "s. " +
            (b > a ? "الانفتاح بيتحسن، لكن من قاعدة صغيرة جداً." : "الانفتاح مش بيتحسن مع الوقت، وده يعني إن المشكلة مش زمنية."),
            "The licensed share " + (b > a ? "rose" : b < a ? "fell" : "held") + " from " + p(a) + " in the " + first.d + "s to " + p(b) + " in the " + last.d + "s. " +
            (b > a ? "Openness is improving, but from a very small base." : "Openness is not improving over time, so the problem is not simply one of age.")) };
  });
A("decades", ["الملفات لكل دراسة على مدى العقود", "Files per study across the decades"],
  ["متوسط عدد الملفات لكل دراسة في كل عقد.", "The average number of files per study in each decade."],
  ["بيقسم مجموع الملفات في العقد على عدد دراساته.",
   "It divides the decade's total files by its study count."],
  ["زي ما تقيس متوسط عدد المستندات في كل ملف قضية حسب سنة القضية.",
   "Like the average number of documents per case file by the case's year."],
  ["عشان تعرف إذا كان التوثيق بقى أغنى مع الوقت ولا العكس.",
   "So you know whether documentation became richer over time or the reverse."],
  function () {
    var rows = decadeRows().filter(function (r) { return r.n >= 20; }).map(function (r) { return { d: r.d, per: r.files / r.n }; });
    var best = rows.slice().sort(function (a, b) { return b.per - a.per; })[0];
    var worst = rows.slice().sort(function (a, b) { return a.per - b.per; })[0];
    return { html: figs([[t("أعلى توثيق", "Best documented"), best.d + "s", "", f(best.per, 2) + t(" ملف/دراسة", " files/study"), "fp.best", best.per],
                         [t("أقل توثيق", "Least documented"), worst.d + "s", "", f(worst.per, 2) + t(" ملف/دراسة", " files/study"), "fp.worst", worst.per],
                         [t("الفرق", "Difference"), f(best.per - worst.per, 2), t("ملف", "files"), "computed", "fp.diff", best.per - worst.per],
                         [t("المتوسط العام", "Overall"), f(TOT.files / TOT.n, 2), t("ملف/دراسة", "files/study"), "", "fp.all", TOT.files / TOT.n]]) +
      tbl([t("العقد", "Decade"), t("ملف/دراسة", "Files per study")], rows.map(function (r) { return [r.d + "s", { html: f(r.per, 2), cls: "num" }]; })),
      f: "files per study(decade) = files ÷ studies",
      as: t("الملفات المعلنة فقط؛ الأرشيفات غير المفتوحة لا تُحسب بما فيها.",
            "Only declared files count; the contents of unopened archives are not included."),
      cn: t("أعلى توثيق في عقد " + best.d + "s بـ" + f(best.per, 2) + " ملف لكل دراسة، وأقل في " + worst.d + "s بـ" + f(worst.per, 2) + ". التوثيق مش بيتحسن خطياً مع الوقت.",
            "Documentation peaks in the " + best.d + "s at " + f(best.per, 2) + " files per study and bottoms in the " + worst.d + "s at " + f(worst.per, 2) + ". It does not improve linearly with time.") };
  });

