/* ============================================================================
   Plain explanations for screens, charts, tables and controls
   ========================================================================== */
var SRCW = ["الكتالوج المركزي للبيانات بالجهاز المركزي للتعبئة العامة والإحصاء (CAPMAS)، الصفحة العامة للكتالوج، لقطة " + SNAP + ".",
            "The Central Data Catalog of Egypt's Central Agency for Public Mobilization and Statistics (CAPMAS), the public catalogue listing, snapshot " + SNAP + "."];
EX["screen:overview"] = {
  what: ["الشاشة دي بتلخّص الكتالوج كله: كام دراسة فيه، وكام مجموعة، ومن أي سنة لأي سنة، وكام واحدة منها فيها بيانات فعلية قابلة للتحميل. كل رقم هنا محسوب من سجلات الكتالوج نفسها، مش منشور جاهز.",
         "This screen summarises the whole catalogue: how many studies it holds, how many subject collections, which years it covers, and how many studies actually offer downloadable data. Every figure is computed from the catalogue's own records, not copied from a published summary."],
  ana: ["زي ما تفتح فهرس مكتبة وتحسب: كام كتاب، وكام قسم، وأقدم كتاب وأحدث كتاب، وكام كتاب فيه نسخة إلكترونية. الفهرس نفسه هو مصدر الأرقام.",
        "Like opening a library's card index and counting: how many books, how many sections, the oldest and newest book, and how many have an electronic copy. The index itself is the source of the numbers."],
  where: SRCW,
  why: ["عشان تعرف حجم اللي متاح فعلاً قبل ما تدوّر على رقم معيّن. كتالوج كبير بأرقام قليلة قابلة للتحميل بيقول حاجة مهمة عن حالة البيانات المفتوحة.",
          "So you know how much is actually there before hunting for a particular figure. A large catalogue with few machine-readable numbers says something important about the state of open data."] };
EX["chart:years"] = {
  what: ["كل عمود = عدد الدراسات اللي الكتالوج بيسجّل إنها من السنة دي. الارتفاع معناه سنة غزيرة في الإصدارات، والفراغ معناه سنة مفيش فيها أي دراسة مسجّلة.",
         "Each bar is the number of studies the catalogue records for that year. A tall bar means a busy year; a gap means a year with no study recorded at all."],
  ana: ["زي ما تحسب عدد المواليد في كل سنة وتعرضه أعمدة: السنين الفاضية مش صفر مزوّغ، هي سنين مفيش فيها تسجيل.",
        "Like counting births per year and drawing them as bars: an empty year is not a fudged zero, it is a year with no registration."],
  where: SRCW,
  why: ["بيوريك فوراً إذا كان الكتالوج متجدد ولا واقف، وإذا كان فيه فترات ناقصة محتاجة تسأل عنها.",
        "It shows at a glance whether the catalogue is being kept up to date or has stalled, and whether there are blank periods worth asking about."] };
EX["table:decades"] = {
  what: ["نفس أرقام الرسم بس مجمّعة على عقود، ومعاها حصة كل عقد من الكتالوج وعدد المجموعات اللي نشرت فيه.",
         "The same counts as the chart, grouped by decade, with each decade's share of the catalogue and how many collections published in it."],
  ana: ["زي ما تجمّع مصاريف سنة على شهور بدل أيام: نفس الفلوس، بس الصورة أوضح للتخطيط.",
        "Like grouping a year's spending by month instead of by day: same money, clearer picture."],
  where: SRCW,
  why: ["التجميع على عقود بيوريك التحول الكبير (مثلاً كتالوج اتوسّع في عقد واحد) قبل ما تتوه في تفاصيل كل سنة.",
        "Decade grouping shows the big shift (a catalogue that grew mostly in one decade) before you get lost in yearly detail."] };
EX["table:colls"] = {
  what: ["أكبر المجموعات الموضوعية في الكتالوج، وعدد الدراسات في كل واحدة، وسنواتها، وكم واحدة فيها بيانات مرخّصة.",
         "The largest subject collections, with the number of studies in each, its year range, and how many of its studies offer licensed data."],
  ana: ["زي ما تبص على أقسام السوبر ماركت: أي رف أكبر، وأي رف فيه منتجات جاهزة للأكل وأي رف فيه مكوّنات خام.",
        "Like looking at a supermarket's aisles: which shelf is biggest, and which shelf holds ready-to-eat items versus raw ingredients."],
  where: SRCW,
  why: ["بيوريك فين الكتالوج عميق فعلاً، وفين هو مجرد عناوين قليلة، قبل ما تعتمد عليه في موضوع معيّن.",
        "It shows where the catalogue is genuinely deep and where it is only a handful of titles, before you rely on it for a topic."] };
EX["ctl:export"] = {
  what: ["الزرار بينزّل نفس الأرقام اللي على الشاشة في ملف CSV يفتح في Excel بترميز UTF-8.",
         "The button downloads the same numbers shown on screen as a CSV file that opens in Excel with UTF-8 encoding."],
  ana: ["زي ما تصوّر صفحة من كتاب بدل ما تكتبها بخط إيدك.",
        "Like photocopying a page instead of copying it out by hand."],
  where: ["الملف بيتولد من البيانات المخزّنة جوه البرنامج وقت الضغط، مش من الإنترنت.",
          "The file is generated from the data stored inside the app at the moment you click, not from the internet."],
  why: ["عشان تقدر تشتغل على الأرقام في مكان تاني، أو تراجعها بنفسك بدون ما تعيد الحساب.",
        "So you can work on the numbers elsewhere, or check them yourself without recomputing."] };
EX["screen:series"] = {
  what: ["بتختار مقياس (عدد دراسات، عدد ملفات، مشاهدات…) وسنة بداية، وتشوف القيمة سنة بسنة، مع قائمة صريحة بالسنين الناقصة.",
         "Pick a measure (studies, files, views…) and a start year, and see the value year by year, with an explicit list of the missing years."],
  ana: ["زي ما تتابع مبيعات محل شهر بشهر: الرقم بتاع كل شهر موجود، والشهر اللي المحل كان مقفول فيه بيبان فراغ مش صفر.",
        "Like following a shop's monthly sales: each month's number is there, and a month the shop was shut shows a gap, not a zero."],
  where: SRCW,
  why: ["عشان تفرّق بين اتجاه حقيقي وفترة ناقصة. الخط اللي بيقف ويكمل أحسن من خط بيرسم صفر كأنه قياس.",
        "So you can tell a real trend from a missing stretch. A line that stops and resumes is more honest than one that draws a zero as if it were a measurement."] };
EX["chart:series"] = {
  what: ["خط لكل اختيار: سنة على المحور الأفقي، والقيمة المختارة على الرأسي. النقط هي السنوات اللي فيها رقم فعلاً.",
         "One line per selection: year across, the chosen measure up. Dots are the years that actually carry a number."],
  ana: ["زي رسم تخطيط قلب: الخط المتصل بيانات، والانقطاع مش معناه صفر، معناه مفيش قياس.",
        "Like a heart trace: a continuous line is data, and a break is not a zero, it is an absence of measurement."],
  where: SRCW,
  why: ["بيوضح التباطؤ أو التسارع في الإصدار بدون ما يخفي الفراغات.",
        "It shows slowdown or acceleration in publishing without hiding the gaps."] };
EX["table:series"] = {
  what: ["نفس أرقام الرسم في جدول، كل سنة في صف، والفراغ مكتوب «—» مش صفر.",
         "The chart's numbers as a table, one year per row, with a gap shown as a dash rather than a zero."],
  ana: ["زي كشف حساب: كل حركة في سطر، والسطر الفاضي مش صفر جنيه.",
        "Like a bank statement: one line per movement, and an empty line is not a zero balance."],
  where: SRCW,
  why: ["عشان تنقل رقم بالظبط، أو تتأكد من سنة معيّنة قبل ما تبني عليها.",
        "So you can copy an exact number, or check a particular year before building on it."] };
EX["ctl:measure"] = {
  what: ["بيغيّر اللي بيتحسب في السنة: عدد دراسات، عدد ملفات وثائق، مجموع المشاهدات، عدد الدراسات المرخّصة، عدد الدراسات اللي ليها عنوان إنجليزي، أو عدد الدراسات اللي فيها ملف جدول.",
         "Changes what is counted per year: number of studies, number of documentation files, total views, licensed studies, studies with an English title, or studies with a spreadsheet file."],
  ana: ["زي ما تختار تقيس بالمتر ولا بالكيلو: نفس الشيء بمقاسات مختلفة.",
        "Like choosing to measure in metres or in kilograms: the same thing on a different scale."],
  where: SRCW,
  why: ["كل مقياس بيجاوب سؤال مختلف: الكم (دراسات) ولا الجهد (ملفات) ولا الاهتمام (مشاهدات).",
        "Each measure answers a different question: volume (studies), effort (files) or attention (views)."] };
EX["ctl:year"] = {
  what: ["بيحدد أول سنة في الرسم والجدول، عشان تركز على فترة قريبة أو تشوف التاريخ كله.",
         "Sets the first year shown in the chart and table, so you can focus on a recent period or see the whole history."],
  ana: ["زي ما تعمل زوم على صورة: نفس الصورة، جزء منها مكبّر.",
        "Like zooming into a photo: the same picture, one part enlarged."],
  where: ["اختيارك أنت؛ البرنامج مش بيحذف أي سنة، بس بيخفي اللي قبل البداية من العرض.",
          "Your choice; the app deletes nothing, it only hides the years before your start from the view."],
  why: ["الفترات القديمة أرقامها قليلة، فتكبيرها مع الحديث بيخفي الاتجاه الحديث.",
        "Older periods have few records, so charting them next to recent ones can hide the recent trend."] };
EX["ctl:collection"] = {
  what: ["بيحصر الحساب في مجموعة موضوعية واحدة بدل الكتالوج كله.",
         "Restricts the count to one subject collection instead of the whole catalogue."],
  ana: ["زي ما تفلتر كشف الحساب على نوع مصروف واحد.",
        "Like filtering a bank statement to one kind of expense."],
  where: SRCW,
  why: ["عشان تعرف إيقاع مجموعة معيّنة (شهرية؟ سنوية؟ توقفت؟) بدل متوسط عام يخفي الفروق.",
        "So you can see one collection's rhythm (monthly? annual? stopped?) instead of an average that hides the differences."] };
EX["screen:compare"] = {
  what: ["بيحط المجموعات جنب بعض على نفس المقياس: الحجم، الحداثة، نسبة البيانات المرخّصة، نسبة العنوان الإنجليزي، وسيط الملفات، وسيط المشاهدات.",
         "Puts collections side by side on the same measure: size, recency, licensed-data share, English-title share, median files, median views."],
  ana: ["زي ما تقارن فروع محل: الفرع الكبير مش بالضرورة الأحدث ولا الأنشط.",
        "Like comparing shop branches: the biggest branch is not necessarily the newest or the best stocked."],
  where: SRCW,
  why: ["بيوريك المجموعة اللي تستاهل تدوير فيها، والمجموعة اللي مجرد عنوان كبير بلا محتوى.",
        "It shows which collection deserves a closer look, and which is a big title with little behind it."] };
EX["chart:compare"] = {
  what: ["أعمدة أفقية، كل عمود مجموعة، والطول هو قيمة المقياس المختار. المحور بيبدأ من صفر.",
         "Horizontal bars, one per collection, length showing the chosen measure. The axis starts at zero."],
  ana: ["زي ما تصفّ طلاب حسب الدرجة بأشرطة: الترتيب بيبان في لحظة.",
        "Like ranking pupils by score with bars: the order is visible at a glance."],
  where: SRCW,
  why: ["بيوضح الفروق الكبيرة بسرعة، والمقياس اللي بتختاره بيغيّر مين في المقدمة — وده نفسه معلومة.",
        "It shows big differences fast, and the measure you pick changes who leads — which is itself information."] };
EX["table:compare"] = {
  what: ["كل المجموعات في جدول واحد بستة أعمدة: العدد، الوسيط الزمني، نسبة المرخّص، نسبة الإنجليزي، وسيط الملفات، وسيط المشاهدات.",
         "Every collection in one table with six columns: count, median year, licensed share, English share, median files, median views."],
  ana: ["زي صفحة مواصفات في كتالوج منتجات: نفس الأعمدة لكل منتج عشان المقارنة تبقى عادلة.",
        "Like a spec sheet in a product catalogue: the same columns for every product so the comparison is fair."],
  where: SRCW,
  why: ["عشان تختار مجموعة بالدليل، مش بالاسم اللي عجبك.",
        "So you choose a collection on evidence, not on the name you liked."] };
EX["ctl:metric"] = {
  what: ["بيغيّر المقياس اللي الأعمدة والترتيب مبنيين عليه.",
         "Changes the measure the bars and the ranking are built on."],
  ana: ["زي ما تغيّر أساس الترتيب في مسابقة: الأطول ولا الأثقل ولا الأسرع.",
        "Like changing the basis of a contest: tallest, heaviest or fastest."],
  where: SRCW,
  why: ["مجموعة كبيرة مش بالضرورة حديثة ولا مرخّصة؛ كل مقياس بيجاوب سؤال مختلف.",
        "A large collection is not necessarily recent or licensed; each measure answers a different question."] };
EX["ctl:topn"] = {
  what: ["بيحدد كام مجموعة تظهر في الرسم، والجدول بيفضل فيه كل المجموعات.",
         "Sets how many collections appear in the chart; the table still holds all of them."],
  ana: ["زي ما تختار كام سطر يظهر في ملخص قبل التفاصيل.",
        "Like choosing how many lines appear in a summary before the detail."],
  where: ["اختيارك أنت؛ مفيش مجموعة بتتشال من الحساب.",
          "Your choice; no collection is dropped from the count."],
  why: ["68 مجموعة في رسم واحد بيبقوا غير مقروءين؛ الترتيب بيحل المشكلة.",
        "68 collections in one chart are unreadable; ranking solves that."] };
EX["screen:simulate"] = {
  what: ["مش تنبؤ. ده حساب: نقطة بداية مقاسة من الكتالوج، ومعدل تختاره أنت، والنتيجة معادلة ظاهرة. النتيجة مش رقم أصدره الجهاز.",
         "Not a forecast. It is arithmetic: a starting point measured from the catalogue, a rate you choose, and the result is a visible formula. The result is not a number CAPMAS published."],
  ana: ["زي ما تحسب: لو بتضيف 20 كتاب في السنة على رف فيه 1,600، الرف هيبقى فيه كام بعد 10 سنين؟ ده حساب مش نبوءة.",
        "Like working out: if you add 20 books a year to a shelf holding 1,600, how many will it hold in 10 years? That is arithmetic, not prophecy."],
  where: ["نقطة البداية من الكتالوج (عدد الدراسات حتى آخر سنة كاملة)، والمعدل من اختيارك أو من متوسط تاريخي محسوب.",
          "The starting point comes from the catalogue (studies up to the last complete year); the rate is your choice or a computed historical average."],
  why: ["بيوريك أثر معدل معيّن على المدى الطويل، وبيقولك بالعكس إيه المعدل المطلوب لهدف — بدون ما يخبّي إن ده افتراض.",
        "It shows what a given rate does over time, and works backwards to the rate a target needs — without hiding that this is an assumption."] };
EX["chart:simA"] = {
  what: ["الخط المتصل عدد الدراسات المتراكم حتى كل سنة (مقاس)، والخط المتقطع امتداد حسابي بالمعدل اللي في الخانة (إسقاط).",
         "The solid line is the cumulative number of studies by year (measured); the dashed line continues it with the rate in the box (projection)."],
  ana: ["زي ما ترسم طول طفل وتكمل بنفس معدل النمو: الجزء اللي بعد آخر قياس مش مقاس، هو استمرار للخط.",
        "Like charting a child's height and continuing at the same growth rate: the part after the last measurement is not measured, it is the line continued."],
  where: ["المقاس من الكتالوج؛ الإسقاط محسوب في البرنامج بالمعادلة المكتوبة تحته.",
          "Measured values come from the catalogue; the projection is computed in the app with the formula printed below."],
  why: ["عشان تشوف الفرق بين اللي حصل واللي ممكن يحصل، والفرق بينهم واضح مش مخلوط.",
        "So you see the difference between what happened and what might, with the two kept visibly apart."] };
EX["chart:simB"] = {
  what: ["نسبة الدراسات اللي فيها ملفات بيانات مرخّصة، مقاسة عند سنة الأساس، وممتدة بمعدل نمو سنوي تختاره.",
         "The share of studies with licensed data files, measured at the base year and extended at an annual growth rate you choose."],
  ana: ["زي فايدة مركّبة على مبلغ صغير: 2.7% النهارده ممكن تبقى أكبر بكتير لو نمت بنسبة ثابتة — أو تفضل زي ما هي.",
        "Like compound interest on a small sum: 2.7% today can grow a lot at a steady rate — or stay where it is."],
  where: ["سنة الأساس من الكتالوج (عدد المرخّص ÷ إجمالي الدراسات)؛ النمو افتراض تختاره أنت.",
          "The base year comes from the catalogue (licensed ÷ total); the growth rate is an assumption you choose."],
  why: ["عشان تشوف إن تحسين نسبة صغيرة بياخد سنين، وإن الفرق بين 2% و5% في السنة بيغيّر النتيجة كلها.",
        "So you see that moving a small share takes years, and that 2% versus 5% a year changes the whole outcome."] };
EX["method:formula"] = {
  what: ["المعادلة المكتوبة هي نفسها اللي البرنامج بيحسب بيها، بأرقامها الحقيقية مش رموز.",
         "The formula shown is exactly what the app computes, with the real numbers substituted, not symbols."],
  ana: ["زي ما تشوف مكونات الفاتورة مكتوبة سطر سطر بدل رقم نهائي.",
        "Like seeing an invoice's components line by line instead of one final figure."],
  where: ["المعادلة مطبوعة في الكود نفسه، ومفيش رقم إسقاط مكتوب بالإيد.",
          "The formula is printed in the code itself; no projection figure is typed in by hand."],
  why: ["عشان تقدر تراجع الحساب بنفسك وتشوف الافتراض بعينك.",
        "So you can redo the arithmetic yourself and see the assumption with your own eyes."] };
EX["screen:analyses"] = {
  what: ["تحليلات مرقّمة، كل واحد بيحسب أرقامه من نفس البيانات المخزّنة، وبيعرض المعادلة والافتراض والخلاصة، ومعاه شرح مبسط مطوي.",
         "Numbered analyses, each computing its figures from the same stored data, showing the formula, the assumption and a conclusion, with a collapsed plain explanation."],
  ana: ["زي ما تحل مسألة وتكتب خطواتها: الناتج مش كفاية، الطريقة هي اللي تخليك تثق فيه.",
        "Like solving a problem and writing the steps: the answer alone is not enough, the method is what earns trust."],
  where: SRCW,
  why: ["عشان تاخد قرار على أساس مفهوم، وتقدر تناقش الرقم بدل ما تسلّمه زي ما هو.",
        "So you can decide on something you understand, and argue with the number instead of passing it on as it is."] };
EX["screen:sources"] = {
  what: ["مين نشر البيانات، تحت أي شروط، وإزاي اتسحبت بالظبط، وإيه اللي الكتالوج مش بيقوله.",
         "Who published the data, under what terms, exactly how it was downloaded, and what the catalogue does not say."],
  ana: ["زي صفحة المكونات على علبة دواء: المصدر والجرعة والتحذيرات في مكان واحد.",
        "Like the ingredients panel on a medicine box: source, dose and warnings in one place."],
  where: ["الصفحة دي مكتوبة من المصدر نفسه: صفحات الكتالوج وقواعد الاستخدام المنشورة على موقع الجهاز.",
          "This page is written from the source itself: the catalogue pages and the usage terms published on CAPMAS's site."],
  why: ["لأن الترخيص وشرط الاقتباس بيحددوا إيه اللي تقدر تعمله بالبيانات، وأي رقم بدون مصدر مش دليل.",
        "Because the licence and citation requirement decide what you may do with the data, and a number without a source is not evidence."] };
EX["method:source"] = {
  what: ["بيانات وصفية لكل دراسة إحصائية: العنوان، السنة، المجموعة، الجهاز المنتج، تاريخ آخر تعديل، المشاهدات، حالة النفاذ للبيانات، والملفات المرفقة.",
         "Metadata for every statistical study: title, year, collection, producer, last-modified date, views, data-access status, and attached files."],
  ana: ["زي بطاقة تعريف لكل إصدار: مش الأرقام نفسها، لكن وصف الإصدار اللي فيه الأرقام.",
        "Like an ID card for each release: not the numbers themselves, but a description of the release that holds them."],
  where: ["من الصفحة العامة للكتالوج (1,593 سجل عربي، 631 سجل إنجليزي) ومن صفحة كل دراسة للملفات المرفقة.",
          "From the catalogue's public listing (1,593 Arabic records, 631 English records) and each study's page for attached files."],
  why: ["لأن ده كل اللي الكتالوج بيعرضه للعامة بدون تسجيل: الأرقام نفسها جوّه ملفات PDF."] };
EX["method:licence"] = {
  what: ["شرط إعادة الاستخدام المنشور على موقع الجهاز، حرفياً، وأي قيد على الاستخدام التجاري.",
         "The reuse terms published on CAPMAS's site, verbatim in substance, and any restriction on commercial use."],
  ana: ["زي لافتة «ممنوع الاصطياد» على بحيرة: مش معناها إنك ما تقعدش على الشط، معناها إن فيه حدود.",
        "Like a 'no fishing' sign at a lake: it does not mean you cannot sit by the water, it means there are limits."],
  where: ["صفحة «حقوق الاستخدام والشروط والأحكام» على موقع الجهاز، وشروط الاقتباس المكتوبة داخل كل سجل دراسة.",
          "CAPMAS's 'Usage rights, terms and conditions' page, plus the citation requirement written inside each study record."],
  why: ["عشان تستخدم البيانات وأنت عارف الحدود، وتنسبها صح، وتتجنب استخدام تجاري محظور.",
        "So you use the data knowing the limits, credit it correctly, and avoid a prohibited commercial use."] };
EX["method:access"] = {
  what: ["حالة النفاذ لكل دراسة كما يعلنها الكتالوج: «ملفات بيانات بموجب ترخيص» أو «البيانات غير المتوفرة».",
         "Each study's access status as the catalogue states it: 'Licensed data files' or 'Data not available'."],
  ana: ["زي ما تسأل المكتبة: الكتاب موجود للقراءة بس، ولا فيه نسخة تاخدها معاك؟",
        "Like asking a library whether a book is reading-room only or has a copy you can take home."],
  where: ["حقل حالة النفاذ في سجل كل دراسة في الكتالوج.",
          "The access-status field in each study's catalogue record."],
  why: ["لأن وجود دراسة موثّقة مش معناه إن بياناتها متاحة؛ الفرق بين الاتنين هو جوهر السؤال عن البيانات المفتوحة.",
        "Because a documented study does not mean its data are available; the difference between the two is the whole open-data question."] };
EX["method:method"] = {
  what: ["إزاي اتسحبت البيانات: صفحات الكتالوج العامة، 100 سجل في الصفحة، ثم صفحة كل دراسة للملفات.",
         "How the data were collected: the catalogue's public listing pages, 100 records at a time, then each study's page for its files."],
  ana: ["زي ما تنقل فهرس كامل صفحة صفحة بدل ما تاخد صورة من بعيد.",
        "Like copying a whole index page by page instead of taking a photo from far away."],
  where: ["عناوين الصفحات مكتوبة تحت بالحرف، وتقدر تفتحها وتقارن.",
          "The page addresses are written below literally, and you can open them and compare."],
  why: ["عشان أي رقم في البرنامج تقدر ترجع لمصدره في دقيقة.",
        "So any number in the app can be traced back to its source in a minute."] };
EX["method:limits"] = {
  what: ["حدود لازم تعرفها قبل ما تعتمد على أي رقم.",
         "Limits you should know before relying on any figure."],
  ana: ["زي ما تعرف إن ميزان البيت بيقرأ ± نص كيلو قبل ما تثق في وزنك عليه.",
        "Like knowing a bathroom scale reads ± half a kilo before trusting it."],
  where: ["الحدود مستخرجة من طبيعة البيانات نفسها، مش من رأي: حقول ناقصة، تهجئات مختلفة، وتواريخ غير متسقة."],
  why: ["عشان ما تبنيش قرار على رقم شكله دقيق وهو مش دقيق.",
        "So you do not build a decision on a number that looks precise but is not."] };
EX["method:gaps"] = {
  what: ["السنين اللي مفيش فيها أي دراسة مسجّلة بين أول وآخر سنة في الكتالوج.",
         "Years with no study recorded between the catalogue's first and last year."],
  ana: ["زي فجوات في سنّ مشط: مش أسنان مكسورة، أسنان مش موجودة.",
        "Like gaps in a comb: not broken teeth, missing teeth."],
  where: SRCW,
  why: ["عشان تفرّق بين «مفيش بيانات» و«مفيش إصدار»؛ الاتنين مش نفس الحكاية.",
        "So you can tell 'no data' from 'no release'; they are not the same thing."] };
EX["table:coverage"] = {
  what: ["لكل عقد: عدد الدراسات، حصتها، عدد المجموعات، عدد المرخّص، عدد اللي ليه عنوان إنجليزي، ووسيط المشاهدات.",
         "For each decade: number of studies, its share, number of collections, licensed count, English-title count, and median views."],
  ana: ["زي جدول ملخص في آخر تقرير: صف واحد لكل فترة.",
        "Like a summary table at the end of a report: one row per period."],
  where: SRCW,
  why: ["بيوريك إن الكتالوج مش موزّع بالتساوي، وإن عقد واحد بيحمل أغلب المحتوى.",
        "It shows the catalogue is not evenly spread and that one decade carries most of the content."] };
