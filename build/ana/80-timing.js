/* Section 8 — timing: when records were catalogued (76–82) */
sec("timing", "التوقيت: متى اتسجّل", "Timing: when it was catalogued");
A("timing", ["الفجوة بين سنة الدراسة وسنة إنشاء السجل", "The gap between the study year and the record's creation"],
  ["وسيط الفجوة (سنة الإنشاء − سنة الدراسة) للسجلات التي فيها الحقلان.", "The median gap (creation year minus study year) for records carrying both fields."],
  ["بيحسب الفجوة لكل سجل وياخد الوسيط ويقارنه بصفر.",
   "It computes the gap for each record, takes the median and compares it with zero."],
  ["زي ما تعرف إن كتاباً صدر 2010 ودخل المكتبة 2015: خمس سنين تأخير في التسجيل.",
   "Like a book published in 2010 entering the library in 2015: five years of cataloguing delay."],
  ["عشان تعرف إذا كان الكتالوج بيلحق الإصدار ولا بيسجّله بعد سنين.",
   "So you know whether the catalogue keeps up with releases or records them years later."],
  function () {
    var g = S.filter(function (s) { return s.cry && s.y; }).map(function (s) { return s.cry - s.y; });
    var med = median(g);
    var pos = g.filter(function (x) { return x > 0; }).length;
    var neg = g.filter(function (x) { return x < 0; }).length;
    var txt = "gap = created_year − study_year\nmedian = " + f(med, 1) + " years\npositive = " + pos + ", negative = " + neg;
    return { html: figs([
        [t("وسيط الفجوة", "Median gap"), f(med, 1), t("سنة", "years"), "created − study", "tg.med", med],
        [t("تسجيل متأخر", "Recorded later"), n(pos), "", p(pctOf(pos, g.length)), "tg.pos", pos],
        [t("تسجيل قبل الدراسة", "Recorded earlier"), n(neg), "", p(pctOf(neg, g.length)), "tg.neg", neg],
        [t("سجلات صالحة", "Valid records"), n(g.length), "", "", "tg.n", g.length]]),
      f: txt,
      as: t("الحقلان موجودان في " + n(g.length) + " سجل فقط؛ الباقي بلا تاريخ إنشاء ولا يدخل الحساب.",
            "Both fields exist on only " + n(g.length) + " records; the rest carry no creation date and are excluded."),
      cn: t("وسيط التأخير " + f(med, 1) + " سنة، و" + p(pctOf(neg, g.length)) + " من السجلات مسجّلة قبل سنة دراستها (تناقض). التسجيل مش متزامن مع الإصدار.",
            "The median delay is " + f(med, 1) + " years and " + p(pctOf(neg, g.length)) + " of records were created before their own study year (a contradiction). Cataloguing is not in step with publication.") };
  });
A("timing", ["الدراسات القديمة المسجّلة متأخراً", "Old studies catalogued late"],
  ["الدراسات التي دخلت الكتالوج بعد خمس سنوات أو أكثر من سنة دراستها.", "Studies that entered the catalogue five or more years after their study year."],
  ["بيفلتر السجلات اللي الفجوة فيها 5 سنوات أو أكثر ويحسب نسبتها.",
   "It filters records whose gap is five years or more and computes the share."],
  ["زي ما تجد أرشيفاً بيسجّل أوراق 2005 في 2019: التوثيق حصل، لكن بعد وقت طويل.",
   "Like an archive logging 2005 papers in 2019: the documentation happened, long afterwards."],
  ["عشان تعرف إن جزءاً من الكتالوج أرشيف متأخر لا إنتاج حديث.",
   "So you know part of the catalogue is late archiving rather than current output."],
  function () {
    var late = S.filter(function (s) { return s.cry && s.y && s.cry - s.y >= 5; });
    var worst = late.slice().sort(function (a, b) { return (b.cry - b.y) - (a.cry - a.y); })[0];
    var delays = late.map(function (s) { return s.cry - s.y; });
    var txt = "late = count(created − study ≥ 5) = " + n(late.length) + " of " + n(TOT.n) + " = " + p(pctOf(late.length, TOT.n));
    return { html: figs([
        [t("مسجّلة بعد 5 سنوات+", "Catalogued 5+ years late"), n(late.length), "", p(pctOf(late.length, TOT.n)), "lt.n", late.length],
        [t("نسبتها", "Share"), p(pctOf(late.length, TOT.n)), "", "of " + n(TOT.n), "lt.share", pctOf(late.length, TOT.n)],
        [t("أطول تأخير", "Longest delay"), worst ? n(worst.cry - worst.y) : "—", t("سنة", "years"), worst ? t("سنة الدراسة ", "study year ") + worst.y : "", "lt.max", worst ? worst.cry - worst.y : null],
        [t("وسيط تأخيرها", "Their median delay"), f(median(delays), 1), t("سنة", "years"), "", "lt.med", median(delays)]]) +
      tbl([t("الدراسة", "Study"), t("سنة الدراسة", "Study year"), t("سنة التسجيل", "Catalogued")],
        late.sort(function (a, b) { return (b.cry - b.y) - (a.cry - a.y); }).slice(0, 8).map(function (s) {
          return [esc(title(s)).slice(0, 64), { html: String(s.y), cls: "num" }, { html: String(s.cry), cls: "num" }];
        })),
      f: txt,
      as: t("الحساب على السجلات اللي فيها تاريخ إنشاء؛ السجلات بلا تاريخ لا يمكن تصنيفها.",
            "Computed on records with a creation date; records without one cannot be classified."),
      cn: t(n(late.length) + " دراسة (" + p(pctOf(late.length, TOT.n)) + ") دخلت الكتالوج متأخرة خمس سنوات أو أكثر. الكتالوج أرشيف بقدر ما هو فهرس حالي.",
            n(late.length) + " studies (" + p(pctOf(late.length, TOT.n)) + ") entered the catalogue five or more years late. The catalogue is as much an archive as a current index.") };
  });
A("timing", ["موجة البناء: 2014 إلى 2016", "The build wave: 2014 to 2016"],
  ["السجلات التي أُنشئت في 2014–2016 وحصتها من السجلات ذات التاريخ.", "Records created in 2014–2016 and their share of dated records."],
  ["بيجمع السجلات اللي سنة إنشائها في المدى ده.",
   "It sums records whose creation year falls in that range."],
  ["زي ما تلاقي مكتبة اتفتحت وأدخلت أغلب كتبها في سنتين: مش نمو طبيعي، ده بناء دفعة.",
   "Like a library that entered most of its books in two years: not organic growth, a batch build."],
  ["عشان تفسّر أي رقم عن «نمو الكتالوج» على أنه بناء لا إنتاج إحصائي.",
   "So any 'catalogue growth' figure is read as construction rather than statistical output."],
  function () {
    var dated = S.filter(function (s) { return s.cry; });
    var wave = dated.filter(function (s) { return s.cry >= 2014 && s.cry <= 2016; });
    var txt = "wave = " + n(wave.length) + " of " + n(dated.length) + " dated records = " + p(pctOf(wave.length, dated.length));
    return { html: figs([
        [t("سجلات 2014–2016", "Records 2014–2016"), n(wave.length), "", "of " + n(dated.length) + t(" بتاريخ", " dated"), "wv.n", wave.length],
        [t("حصتها", "Share"), p(pctOf(wave.length, dated.length)), "", "computed", "wv.share", pctOf(wave.length, dated.length)],
        [t("سجلات بتاريخ", "Dated records"), n(dated.length), "", "of " + n(TOT.n), "wv.dated", dated.length],
        [t("سنوات أخرى", "Other years"), n(dated.length - wave.length), "", "", "wv.other", dated.length - wave.length]]),
      f: txt,
      as: t("الحساب على السجلات اللي لها تاريخ إنشاء فقط؛ العدد الحقيقي قد يكون أكبر.",
            "Computed only on records with a creation date; the real figure may be larger."),
      cn: t("الموجة دي فيها " + n(wave.length) + " سجل (" + p(pctOf(wave.length, dated.length)) + " من السجلات المؤرخة). الكتالوج اتبنى في دفعة، وده يفسّر تشابه تواريخ التعديل بعدها.",
            "This wave holds " + n(wave.length) + " records (" + p(pctOf(wave.length, dated.length)) + " of dated records). The catalogue was built in one batch, which explains the similar modification dates afterwards.") };
  });
A("timing", ["سجلات عُدّلت في 2025 و2026", "Records touched in 2025 and 2026"],
  ["السجلات التي آخر تعديل لها في 2025 أو 2026.", "Records whose last modification falls in 2025 or 2026."],
  ["بيعدّ السجلات بسنة تعديل 2025 أو 2026.",
   "It counts records with a 2025 or 2026 modification year."],
  ["زي ما تلاقي ملفات في الأرشيف اتفتحت الشهر اللي فات: ده نشاط صيانة حالي.",
   "Like files in an archive reopened last month: that is current maintenance."],
  ["عشان تعرف إن الكتالوج لسه فيه عمل جارٍ، مش مشروع مقفول.",
   "So you know the catalogue still has active work, rather than being closed."],
  function () {
    var recent = S.filter(function (s) { return s.moy >= 2025; });
    var y25 = S.filter(function (s) { return s.moy === 2025; }).length;
    var txt = "recent = " + n(recent.length) + " of " + n(TOT.n) + " = " + p(pctOf(recent.length, TOT.n));
    return { html: figs([
        [t("تعديل 2025–2026", "Touched 2025–2026"), n(recent.length), "", p(pctOf(recent.length, TOT.n)), "rc.n", recent.length],
        [t("منها 2025", "Of them 2025"), n(y25), "", "", "rc.y25", y25],
        [t("منها 2026", "Of them 2026"), n(recent.length - y25), "", "", "rc.y26", recent.length - y25],
        [t("الحصة", "Share"), p(pctOf(recent.length, TOT.n)), "", "of " + n(TOT.n), "rc.share", pctOf(recent.length, TOT.n)]]) +
      tbl([t("الدراسة", "Study"), t("السنة", "Year"), t("آخر تعديل", "Modified")],
        recent.slice(0, 8).map(function (s) { return [esc(title(s)).slice(0, 60), { html: String(s.y || "—"), cls: "num" }, { html: String(s.moy), cls: "num" }]; })),
      f: txt,
      as: t("سنة التعديل كما يسجّلها الكتالوج، بدون شهر؛ قد يكون التعديل تصحيحاً إملائياً.",
            "The modified year is as recorded, without month; an edit may be a spelling fix."),
      cn: t(n(recent.length) + " سجل (" + p(pctOf(recent.length, TOT.n)) + ") اتلمس في 2025 أو 2026. فيه عمل جارٍ، لكنه صيانة لا توسّع.",
            n(recent.length) + " records (" + p(pctOf(recent.length, TOT.n)) + ") were touched in 2025 or 2026. Work continues, but it is maintenance rather than expansion.") };
  });
A("timing", ["سجلات لم تُلمس منذ إنشائها", "Records never touched since creation"],
  ["السجلات التي سنة تعديلها تساوي سنة إنشائها.", "Records whose modification year equals their creation year."],
  ["بيقارن سنة الإنشاء بسنة التعديل ويعدّ المتطابقة.",
   "It compares the creation year with the modification year and counts the matches."],
  ["زي ما تلاقي ملف اتكتب مرة واحدة وعمره ما اتفتح تاني.",
   "Like a file written once and never opened again."],
  ["عشان تعرف إن أغلب الكتالوج ثابت بعد البناء، وده بيقلل احتمال أن الأرقام اتحدّثت.",
   "So you know most of the catalogue is static after the build, which lowers the chance the numbers were refreshed."],
  function () {
    var dated = S.filter(function (s) { return s.cry && s.moy; });
    var same = dated.filter(function (s) { return s.cry === s.moy; });
    var txt = "never touched = " + n(same.length) + " of " + n(dated.length) + " = " + p(pctOf(same.length, dated.length));
    return { html: figs([
        [t("لم تُلمس", "Never touched"), n(same.length), "", p(pctOf(same.length, dated.length)), "nt.n", same.length],
        [t("الحصة", "Share"), p(pctOf(same.length, dated.length)), "", "of " + n(dated.length), "nt.share", pctOf(same.length, dated.length)],
        [t("سجلات مؤرخة", "Dated records"), n(dated.length), "", "", "nt.dated", dated.length],
        [t("عُدّلت بعدها", "Touched later"), n(dated.length - same.length), "", "", "nt.later", dated.length - same.length]]),
      f: txt,
      as: t("التساوي على مستوى السنة؛ تعديل في نفس سنة الإنشاء لا يظهر.",
            "Equality is at year level; an edit in the same year as creation does not register."),
      cn: t(p(pctOf(same.length, dated.length)) + " من السجلات المؤرخة لم تُلمس بعد سنة إنشائها. الكتالوج ثابت بعد البناء، والأصح قراءته كسجل تاريخي لا كقاعدة حية.",
            p(pctOf(same.length, dated.length)) + " of dated records were never touched after their creation year. The catalogue is static after the build, and it is safer to read it as a historical register than as a live database.") };
  });
A("timing", ["توزيع تأخر الميتاداتا في فئات", "The distribution of metadata lag in bands"],
  ["كم سجل في كل فئة تأخر: نفس السنة، سنة، 2–4، 5–9، 10+.", "How many records fall in each lag band: same year, one year, 2–4, 5–9, 10+."],
  ["بيصنّف الفجوة بين سنة التعديل وسنة الدراسة إلى فئات.",
   "It buckets the gap between modified year and study year into bands."],
  ["زي ما تصنّف تأخر تسليم الطلبات: نفس اليوم، يوم، أسبوع، شهر، أكثر.",
   "Like bucketing delivery delays: same day, next day, a week, a month, longer."],
  ["عشان تعرف إذا كان التأخر استثناء أم هو القاعدة، والوسيط وحده مايكفيش.",
   "So you know whether delay is the exception or the rule, which the median alone does not show."],
  function () {
    var g = S.filter(function (s) { return s.moy && s.y; }).map(function (s) { return s.moy - s.y; });
    function cnt(f) { return g.filter(f).length; }
    var bands = [[t("نفس السنة", "Same year"), cnt(function (x) { return x === 0; })],
                 [t("سنة واحدة", "One year"), cnt(function (x) { return x === 1; })],
                 [t("2–4 سنوات", "2–4 years"), cnt(function (x) { return x >= 2 && x <= 4; })],
                 [t("5–9 سنوات", "5–9 years"), cnt(function (x) { return x >= 5 && x <= 9; })],
                 [t("10+ سنة", "10+ years"), cnt(function (x) { return x >= 10; })],
                 [t("سالب", "Negative"), cnt(function (x) { return x < 0; })]];
    var top = bands.slice().sort(function (a, b) { return b[1] - a[1]; })[0];
    return { html: figs(bands.map(function (b, i) {
        return { l: b[0], v: n(b[1]), u: t("سجل", "records"), p: p(pctOf(b[1], g.length)), k: "band." + i, n: b[1] };
      })) +
      svgBars(bands.map(function (b) { return { label: b[0], v: b[1] }; }), { dec: 0, ml: 200, aria: t("فئات التأخر", "lag bands") }),
      f: "bands = " + bands.map(function (b) { return b[1]; }).join(" / ") + " of " + g.length,
      as: t("التصنيف على سنة التعديل فقط، ومجموع الفئات = عدد السجلات الصالحة.",
            "Buckets use the modified year only, and the bands sum to the valid records."),
      cn: t("أكبر فئة هي «" + top[0] + "» بـ" + n(top[1]) + " سجل من " + n(g.length) + ". التأخر مش استثناء، هو النمط الغالب.",
            "The largest band is '" + top[0] + "' with " + n(top[1]) + " of " + n(g.length) + " records. Delay is not the exception; it is the dominant pattern.") };
  });
A("timing", ["سجلات كُتبت قبل سنة دراستها", "Records dated before their own study year"],
  ["السجلات التي سنة إنشائها أو تعديلها قبل سنة الدراسة.", "Records created or modified before their study year."],
  ["بيقارن سنة الإنشاء وسنة التعديل بسنة الدراسة ويعدّ الحالات السابقة.",
   "It compares creation and modification years with the study year and counts the earlier cases."],
  ["زي ما تلاقي عقد مؤرخ 2020 ومكتوب إنه اتوقّع 2019: تناقض زمني في السجل.",
   "Like a contract dated 2020 but marked as signed in 2019: a time contradiction inside the record."],
  ["عشان ده دليل إن حقول التاريخ مش موثوقة في كل سجل، وأي حساب زمني لازم يذكرها.",
   "Because this shows the date fields are not reliable in every record, and any time-based count must say so."],
  function () {
    var c = S.filter(function (s) { return s.cry && s.y && s.cry < s.y; });
    var m = S.filter(function (s) { return s.moy && s.y && s.moy < s.y; });
    var mx = Math.max(c.length, m.length);
    var txt = "created_before = " + c.length + "\nmodified_before = " + m.length;
    return { html: figs([
        [t("إنشاء قبل الدراسة", "Created before study"), n(c.length), "", p(pctOf(c.length, TOT.n)), "cx.n", c.length],
        [t("تعديل قبل الدراسة", "Modified before study"), n(m.length), "", p(pctOf(m.length, TOT.n)), "cx.m", m.length],
        [t("أي منهما", "Either"), n(mx), "", "", "cx.any", mx],
        [t("نسبة من الكتالوج", "Share of catalogue"), p(pctOf(mx, TOT.n)), "", "", "cx.share", pctOf(mx, TOT.n)]]) +
      tbl([t("الدراسة", "Study"), t("سنة الدراسة", "Study year"), t("إنشاء", "Created"), t("تعديل", "Modified")],
        m.slice(0, 8).map(function (s) { return [esc(title(s)).slice(0, 56), { html: String(s.y), cls: "num" }, { html: String(s.cry || "—"), cls: "num" }, { html: String(s.moy), cls: "num" }]; })),
      f: txt,
      as: t("الحقلان على مستوى السنة؛ قد يكون التناقض ناتجاً عن سنة إصدار مختلفة عن سنة البيانات.",
            "Fields are year-level; the contradiction may come from a release year differing from the data year."),
      cn: t(n(m.length) + " سجل عُدّل قبل سنة دراسته و" + n(c.length) + " أُنشئ قبلها. تناقض في الميتاداتا نفسها يقلل الثقة في أي ترتيب زمني مبني عليها.",
            n(m.length) + " records were modified before their study year and " + n(c.length) + " created before it. A contradiction inside the metadata that lowers trust in any timeline built on it.") };
  });
