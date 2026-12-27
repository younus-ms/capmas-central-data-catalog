/* Section 12 — a composite openness index (98–100) */
sec("index", "مؤشر انفتاح مركب", "A composite openness index");
function openness(w) {
  return CSTATS.filter(function (c) { return c.n >= 5; }).map(function (c) {
    var arr = inColl(c.i);
    var lic = pctOf(c.lic, c.n) || 0;
    var tbl = pctOf(sum(arr, function (s) { return s.tbl; }), c.n) || 0;
    var en = pctOf(c.en, c.n) || 0;
    return { i: c.i, n: c.n, lic: lic, tbl: tbl, en: en, score: w[0] * lic + w[1] * tbl + w[2] * en };
  }).sort(function (a, b) { return b.score - a.score; });
}
A("index", ["أعلى خمس مجموعات في مؤشر الانفتاح", "The five most open collections"],
  ["مؤشر يجمع نسبة البيانات المرخّصة والجداول والعنوان الإنجليزي بأوزان معلنة.", "An index combining licensed share, spreadsheet share and English-title share with declared weights."],
  ["لكل مجموعة: نصف الوزن للمرخّص، ثلاثة أعشار للجداول، الخمس الباقي للعنوان الإنجليزي، للمجموعات التي فيها خمس دراسات أو أكثر.",
   "Per collection: half the weight on licensed data, three tenths on spreadsheets and the remaining fifth on English titles, for collections holding five studies or more."],
  ["زي ما تحسب درجة لكل قسم في مكتبة: كتب متاحة للإعارة، فهرس آلي، وترجمة.",
   "Like scoring each library section: lendable books, a digital index, and a translation."],
  ["عشان تحصل على ترتيب واحد بدل ستة مقاييس متفرقة، مع معرفة أن الأوزان اختيار.",
   "So you get one ranking instead of six separate measures, knowing the weights are a choice."],
  function () {
    var rows = openness([0.5, 0.3, 0.2]).slice(0, 5);
    var txt = "score = 0.5 × licensed% + 0.3 × spreadsheet% + 0.2 × english%\ncollections with ≥ 5 studies: " + CSTATS.filter(function (c) { return c.n >= 5; }).length;
    return { html: figs(rows.map(function (r, k) {
        return { l: esc(cname(r.i)), v: f(r.score, 1), u: t("نقطة", "points"), p: p(r.lic) + " / " + p(r.tbl) + " / " + p(r.en), k: "oi." + (k + 1), n: r.score };
      })) +
      tbl([t("المجموعة", "Collection"), t("دراسات", "Studies"), t("مرخّصة %", "Licensed %"), t("جداول %", "Spreadsheet %"), t("إنجليزي %", "English %"), t("النقطة", "Score")],
        rows.map(function (r) { return [esc(cname(r.i)), { html: n(r.n), cls: "num" }, { html: p(r.lic), cls: "num" }, { html: p(r.tbl), cls: "num" }, { html: p(r.en), cls: "num" }, { html: f(r.score, 1), cls: "num" }]; })),
      f: txt,
      as: t("الأوزان اختيار صريح. الترتيب بيتغير لو الأوزان اتغيرت، والتحليل اللي بعده بيقيس ده.",
            "The weights are an explicit choice. The ranking changes if they change, and the next analysis measures that."),
      cn: t("أعلى مجموعة «" + cname(rows[0].i) + "» بـ" + f(rows[0].score, 1) + " نقطة، مدفوعة أساساً بنسبة المرخّص (" + p(rows[0].lic) + "). الانفتاح الحقيقي قليل، وأعلى المجموعات مجرد «أقل انغلاقاً».",
            "The highest score is '" + cname(rows[0].i) + "' at " + f(rows[0].score, 1) + " points, driven mainly by its licensed share (" + p(rows[0].lic) + "). Real openness is small, and the leaders are merely the least closed.") };
  });
A("index", ["أدنى خمس مجموعات في المؤشر", "The five least open collections"],
  ["المجموعات التي تنتهي عند صفر أو قريب منه.", "Collections ending at or near zero."],
  ["نفس المؤشر مرتّباً من الأسفل.",
   "The same index ordered from the bottom."],
  ["زي أقسام في مكتبة كل كتبها للقراءة الداخلية فقط.",
   "Like library sections where every book is reading-room only."],
  ["عشان تعرف أي موضوعات مش ممكن تحلّلها كمياً من المصدر ده أصلاً.",
   "So you know which topics cannot be analysed quantitatively from this source at all."],
  function () {
    var rows = openness([0.5, 0.3, 0.2]);
    var bot = rows.slice(-5).reverse();
    var zeros = rows.filter(function (r) { return r.score === 0; }).length;
    var txt = "collections scoring zero = " + zeros + " of " + rows.length;
    return { html: figs(bot.map(function (r, k) {
        return { l: esc(cname(r.i)), v: f(r.score, 1), u: t("نقطة", "points"), p: n(r.n) + t(" دراسة", " studies"), k: "ob." + (k + 1), n: r.score };
      })) +
      tbl([t("المجموعة", "Collection"), t("دراسات", "Studies"), t("مرخّصة %", "Licensed %"), t("جداول %", "Spreadsheet %"), t("إنجليزي %", "English %"), t("النقطة", "Score")],
        bot.map(function (r) { return [esc(cname(r.i)), { html: n(r.n), cls: "num" }, { html: p(r.lic), cls: "num" }, { html: p(r.tbl), cls: "num" }, { html: p(r.en), cls: "num" }, { html: f(r.score, 1), cls: "num" }]; })),
      f: txt,
      as: t("المؤشر يقيس ثلاثة أشياء فقط؛ مجموعة ممتازة التوثيق قد تأخذ صفراً هنا.",
            "The index measures only three things; a superbly documented collection can still score zero."),
      cn: t(zeros + " مجموعة من " + rows.length + " عندها صفر. موضوعات كاملة مش ممكن تحلّلها كمياً من المصدر ده، وده أهم من ترتيب القمة.",
            zeros + " of " + rows.length + " collections score exactly zero. Whole topics cannot be analysed quantitatively from this source, which matters more than who leads.") };
  });
A("index", ["حساسية المؤشر للأوزان", "How sensitive the index is to its weights"],
  ["كم مجموعة يتغير ترتيبها لو الأوزان انتقلت من 50/30/20 إلى 80/10/10.", "How many collections change rank when weights move from 50/30/20 to 80/10/10."],
  ["بيحسب المؤشر بوزنين مختلفين ويقارن الترتيب ومجموعة القمة.",
   "It computes the index under two weightings and compares ranking and leader."],
  ["زي ما تغيّر أوزان التقييم في مسابقة: نفس المتسابقين، ترتيب مختلف.",
   "Like changing the weights in a contest: same entrants, different order."],
  ["عشان تعرف إذا كان الترتيب حقيقة في البيانات ولا أثر لاختيار الوزن.",
   "So you know whether the ranking is a fact in the data or an effect of the weight choice."],
  function () {
    var a = openness([0.5, 0.3, 0.2]), b = openness([0.8, 0.1, 0.1]);
    var ra = {}, rb = {};
    a.forEach(function (r, k) { ra[r.i] = k + 1; });
    b.forEach(function (r, k) { rb[r.i] = k + 1; });
    var moved = a.filter(function (r) { return ra[r.i] !== rb[r.i]; }).length;
    var txt = "A = 50/30/20, B = 80/10/10\ncompared = " + a.length + "\nrank changed = " + moved;
    return { html: figs([
        [t("تغيّر ترتيبها", "Changed rank"), n(moved), "", "of " + a.length, "sn.moved", moved],
        [t("نسبة التغير", "Share changed"), p(pctOf(moved, a.length)), "", "", "sn.share", pctOf(moved, a.length)],
        [t("القمة في أ", "Top under A"), esc(cname(a[0].i)).slice(0, 28), "", "", "sn.topA", a[0].score],
        [t("القمة في ب", "Top under B"), esc(cname(b[0].i)).slice(0, 28), "", "", "sn.topB", b[0].score]]) +
      tbl([t("المجموعة", "Collection"), t("ترتيب أ", "Rank A"), t("ترتيب ب", "Rank B")],
        a.slice(0, 8).map(function (r) { return [esc(cname(r.i)), { html: String(ra[r.i]), cls: "num" }, { html: String(rb[r.i]), cls: "num" }]; })),
      f: txt,
      as: t("الوزنان متطرفان عن قصد لقياس الحساسية، ومفيش وزن صحيح.",
            "The two weightings are deliberately extreme to test sensitivity; there is no correct weight."),
      cn: t(moved + " مجموعة من " + a.length + " بيتغير ترتيبها، والقمة " + (a[0].i === b[0].i ? "ثابتة" : "بتتغير") + ". " +
            (moved / a.length > 0.5 ? "الترتيب هش ويُقرأ كأداة ترتيب أولي لا كحكم." : "الترتيب مستقر نسبياً في القمة."),
            moved + " of " + a.length + " collections change rank and the top is " + (a[0].i === b[0].i ? "unchanged" : "different") + ". " +
            (moved / a.length > 0.5 ? "The ranking is fragile and should be read as a first sort, not a verdict." : "The ranking is relatively stable at the top.")) };
  });
