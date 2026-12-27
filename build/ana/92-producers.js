/* Section 11 — producers (94–97) */
sec("producers", "المنتجون", "Producers");
A("producers", ["تركيز نصوص المنتج", "How concentrated the producer strings are"],
  ["مؤشر هيرفندال على نصوص حقل المنتج كما هي.", "The Herfindahl index over the producer strings as written."],
  ["بيحسب مجموع مربعات حصص كل نص منتج مضروباً في 10,000.",
   "It sums the squared shares of every producer string times 10,000."],
  ["زي ما تقيس إذا كان السوق فيه منتج واحد ولا منتجون كتار.",
   "Like measuring whether a market has one supplier or many."],
  ["عشان تعرف إن الكتالوج إنتاج جهة واحدة فعلياً، رغم تعدد النصوص.",
   "So you know the catalogue is effectively one body's output despite the many strings."],
  function () {
    var pc = prodCounts();
    var hhi = sum(pc, function (x) { return Math.pow(x.n / TOT.n, 2); }) * 10000;
    var txt = "HHI(producer strings) = Σ (n ÷ " + n(TOT.n) + ")² × 10,000 = " + n(hhi);
    return { html: figs([
        [t("HHI", "HHI"), n(hhi), "", "0–10,000", "ph.v", hhi],
        [t("نصوص", "Strings"), n(pc.length), "", "", "ph.n", pc.length],
        [t("أكبر نص", "Largest string"), p(pctOf(pc[0].n, TOT.n)), "", esc(pc[0].p).slice(0, 30), "ph.top", pctOf(pc[0].n, TOT.n)],
        [t("أعلى 3", "Top 3"), p(pctOf(sum(pc.slice(0, 3), function (x) { return x.n; }), TOT.n)), "", "", "ph.top3", pctOf(sum(pc.slice(0, 3), function (x) { return x.n; }), TOT.n)]]) +
      formula(txt),
      as: t("الحساب على النصوص كما هي مكتوبة، فالتشابه الإملائي يقلل التركيز الظاهر.",
            "Computed on strings as written, so spelling variation lowers the apparent concentration."),
      cn: t("HHI = " + n(hhi) + " على النصوص الخام، وهو رقم مرتفع جداً: نص واحد بيغطي " + p(pctOf(pc[0].n, TOT.n)) + ". الكتالوج إنتاج جهة واحدة بأسماء متعددة.",
            "An HHI of " + n(hhi) + " over raw strings is very high: one string covers " + p(pctOf(pc[0].n, TOT.n)) + ". The catalogue is one body's output under several names.") };
  });
A("producers", ["نصيب الجهاز بعد تجميع التهجئات", "The agency's share once spellings are pooled"],
  ["نسبة الدراسات التي يذكر منتجها الجهاز المركزي بأي تهجئة.", "The share of studies whose producer mentions CAPMAS in any spelling."],
  ["بيجمع كل النصوص اللي فيها اسم الجهاز ويقسم على الإجمالي.",
   "It pools every string mentioning the agency and divides by the total."],
  ["زي ما تجمع فواتير «شركة أ» و«شركة أ.ش.م» في حساب واحد.",
   "Like pooling invoices from 'Company A' and 'Company A plc' into one account."],
  ["عشان الرقم الحقيقي لنصيب الجهاز يبان بعد التطبيع، مش قبلها.",
   "So the agency's true share shows after normalising, not before."],
  function () {
    var pc = prodCounts();
    var mine = pc.filter(function (x) { return /تعبئ/.test(x.p); });
    var tot = sum(mine, function (x) { return x.n; });
    var txt = "agency studies = " + n(tot) + " of " + n(TOT.n) + " = " + p(pctOf(tot, TOT.n));
    return { html: figs([
        [t("نصيب الجهاز", "Agency share"), p(pctOf(tot, TOT.n)), "", n(tot) + t(" دراسة", " studies"), "ps.share", pctOf(tot, TOT.n)],
        [t("عدد التهجئات", "Spellings"), n(mine.length), "", "", "ps.n", mine.length],
        [t("غير الجهاز", "Other bodies"), n(TOT.n - tot), "", p(pctOf(TOT.n - tot, TOT.n)), "ps.other", TOT.n - tot],
        [t("أكبر تهجئة", "Largest spelling"), p(pctOf(mine[0].n, tot)), "", "", "ps.top", pctOf(mine[0].n, tot)]]) +
      tbl([t("التهجئة", "Spelling"), t("دراسات", "Studies")], mine.map(function (x) { return [esc(x.p).slice(0, 80), { html: n(x.n), cls: "num" }]; })),
      f: txt,
      as: t("التجميع بوجود كلمة «تعبئ» في نص المنتج؛ نصوص أخرى قد تشير للجهاز بصيغة مختلفة.",
            "Pooling is on the presence of the agency's stem in the producer string; other strings may refer to it differently."),
      cn: t("بعد التطبيع الجهاز مسؤول عن " + p(pctOf(tot, TOT.n)) + " من الكتالوج. الفرق بين " + p(pctOf(pc[0].n, TOT.n)) + " (أكبر تهجئة) و" + p(pctOf(tot, TOT.n)) + " (التجميع) هو حجم مشكلة التسمية.",
            "After normalising, the agency accounts for " + p(pctOf(tot, TOT.n)) + " of the catalogue. The gap between " + p(pctOf(pc[0].n, TOT.n)) + " (largest spelling) and " + p(pctOf(tot, TOT.n)) + " (pooled) is the size of the naming problem.") };
  });
A("producers", ["وسيط الدراسات لكل نص منتج", "The median number of studies per producer string"],
  ["وسيط عدد الدراسات لكل نص، وأكثف نص.", "The median number of studies per string, and the heaviest string."],
  ["بيحسب عدد الدراسات لكل نص وياخد الوسيط.",
   "It counts studies per string and takes the median."],
  ["زي ما تعرف إن أغلب الموردين بيوردوا قطعة واحدة، وواحد بيورد الأغلب.",
   "Like most suppliers delivering one item while one delivers most of them."],
  ["عشان تعرف إن التوزيع مش متساوٍ، وإن التجميع على المنتج لازم ياخد ده في الحسبان.",
   "So you know the distribution is uneven and any producer grouping must account for it."],
  function () {
    var pc = prodCounts();
    var med = median(pc.map(function (x) { return x.n; }));
    var txt = "median studies per string = " + f(med, 1) + "   strings = " + pc.length;
    return { html: figs([
        [t("وسيط الدراسات", "Median studies"), f(med, 1), "", "per string", "pm.med", med],
        [t("أكثف نص", "Heaviest string"), n(pc[0].n), "", esc(pc[0].p).slice(0, 30), "pm.max", pc[0].n],
        [t("نصوص بدراسة واحدة", "Strings with one study"), n(pc.filter(function (x) { return x.n === 1; }).length), "", "", "pm.one", pc.filter(function (x) { return x.n === 1; }).length],
        [t("عدد النصوص", "Strings"), n(pc.length), "", "", "pm.n", pc.length]]),
      f: txt,
      as: t("الوسيط على النصوص الخام لا بعد التطبيع.",
            "The median is over raw strings, not normalised ones."),
      cn: t("وسيط الدراسات لكل نص " + f(med, 1) + "، وأكثف نص فيه " + n(pc[0].n) + " دراسة. التوزيع ملتوي بشدة لصالح نص واحد.",
            "The median is " + f(med, 1) + " studies per string while the heaviest holds " + n(pc[0].n) + ". The distribution is heavily skewed to one string.") };
  });
A("producers", ["أعلى خمسة نصوص وحصتها", "The top five strings and their share"],
  ["حصتها المجمعة من الكتالوج.", "Their combined share of the catalogue."],
  ["بيجمع أعلى خمس نصوص ويقسم على الإجمالي.",
   "It sums the top five strings and divides by the total."],
  ["زي ما تعرف إن خمس شركات بتمثل أغلب السوق.",
   "Like five firms representing most of a market."],
  ["عشان تفرّق بين تعدد الأسماء وتعدد الجهات: الأسماء كتير، الجهات قليلة.",
   "So you can tell many names from many bodies: the names are many, the bodies few."],
  function () {
    var pc = prodCounts();
    var top5 = pc.slice(0, 5);
    var sh = pctOf(sum(top5, function (x) { return x.n; }), TOT.n);
    var txt = "top5 = " + n(sum(top5, function (x) { return x.n; })) + " ÷ " + n(TOT.n) + " = " + p(sh);
    return { html: figs([
        [t("نصيب أعلى 5", "Top-5 share"), p(sh), "", "of the catalogue", "p5.share", sh],
        [t("دراساتها", "Their studies"), n(sum(top5, function (x) { return x.n; })), "", "", "p5.n", sum(top5, function (x) { return x.n; })],
        [t("بقية النصوص", "Other strings"), n(pc.length - 5), "", "", "p5.other", pc.length - 5],
        [t("دراسات البقية", "Their studies"), n(TOT.n - sum(top5, function (x) { return x.n; })), "", "", "p5.othern", TOT.n - sum(top5, function (x) { return x.n; })]]) +
      tbl([t("النص", "String"), t("دراسات", "Studies")], top5.map(function (x) { return [esc(x.p).slice(0, 80), { html: n(x.n), cls: "num" }]; })),
      f: txt,
      as: t("النصوص الخمسة الأولى كلها للجهاز نفسه بتهجئات مختلفة، وده مقصود في العرض لا خطأ في الحساب.",
            "All five top strings belong to the same agency in different spellings, which is the point of the display, not a calculation error."),
      cn: t("أعلى خمسة نصوص بتغطي " + p(sh) + " من الكتالوج، وكلها للجهاز نفسه. المشكلة تسمية لا تعدد جهات.",
            "The top five strings cover " + p(sh) + " of the catalogue and all belong to the same agency. The problem is naming, not multiple bodies.") };
  });
