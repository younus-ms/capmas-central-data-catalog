# كتالوج تعداد مصر — الكتالوج المركزي للبيانات (CAPMAS)

**أسئلة يجيبها:** أي الدراسات تتيح ملفاتها؟ وأيها يعلن بيانات غير متاحة؟
**Questions it answers:** Which studies release their files, and which declare their data unavailable?

> **البيانات غير مضمّنة في هذا المستودع** — ترخيص المصدر لا يسمح بإعادة توزيع البيانات. الكود وسكربتات البناء والتحليلات موجودة كاملة، وطريقة تنزيل البيانات من المصدر مشروحة في قسم تحديث البيانات أدناه.
> **The data is not included in this repository** — the source licence does not permit redistribution. The code, build scripts and analyses are complete; how to fetch the data yourself is described in the data-refresh section below.


![لقطة من البرنامج / Screenshot](shots/overview-ar.png)

### تطبيق تحليل من الكتالوج المركزي للبيانات بالجهاز المركزي للتعبئة العامة والإحصاء — ملف HTML واحد يعمل بدون إنترنت

---

## بالعربي

### إيه ده؟
تطبيق واحد، ملف HTML واحد، يفتح بالدبل كليك من غير إنترنت ومن غير تثبيت. جواه لقطة كاملة من **الكتالوج المركزي للبيانات بالجهاز المركزي للتعبئة العامة والإحصاء**: **1,593 دراسة موثّقة** في **68 مجموعة موضوعية**، من سنة **1967** لسنة **2026**، مع حالة النفاذ إلى البيانات والملفات المرفقة لكل دراسة.

**الملف:** `CAPMAS-Catalog.html` (حوالي 760 كيلوبايت، البيانات مخزّنة جواه).

### الشاشات
| الشاشة | فيها إيه |
|---|---|
| نظرة عامة | 8 أرقام رئيسية، خمس جمل محسوبة، رسم عدد الدراسات في كل سنة، جدول العقود، أكبر 12 مجموعة |
| السلاسل الزمنية | مقياس تختاره (دراسات، ملفات، مشاهدات، مرخّص، عنوان إنجليزي، جداول)، سنة بداية، ومجموعة — رسم وجدول وقائمة صريحة بالسنوات الفارغة |
| مقارنة المجموعات | 68 مجموعة على سبعة مقاييس، أعمدة أفقية وجدول كامل |
| محاكاة | (أ) حجم الكتالوج إلى الأمام + الحساب العكسي للمعدل المطلوب؛ (ب) نسبة البيانات المرخّصة بنمو مركّب + سنين الوصول لهدف |
| التحليلات | **100 تحليل مرقّم** في 12 قسماً، كل واحد بأرقامه ومعادلته وافتراضه وخلاصته |
| المصادر والمنهج | المصدر، الترخيص، شرط الاقتباس، حالة النفاذ، طريقة السحب بالحرف، الحدود، وتنزيل كل السجلات CSV |

### اللي مطلوب وموجود
- **ملف واحد يفتح بالدبل كليك ويعمل أوفلاين** — اللقطة مدمجة، مفيش أي طلب شبكة وقت التشغيل.
- **عربي وإنجليزي** بزر تبديل، **مع لغة افتراضية قابلة للتحديد** تُحفظ في المتصفح، وRTL كامل.
- **شرح مبسط** (مطوي) على **كل شاشة وكل رسم وكل جدول وكل تحكم**: بيقيس إيه، مثال من الحياة، من أين تأتي الأرقام، وليه يهم.
- **100 تحليل مرقّم** في 12 قسماً، كل تحليل بأرقام محسوبة وقت العرض، مع المعادلة بأرقامها والافتراض والخلاصة.
- **كل رقم بيسمّي مقياسه وسنته**، وتحت كل رقم مصدره.
- **السنوات الناقصة فراغ مسمّى**، مفيش أي ملء أو استيفاء.
- **الإسقاطات مكتوبة «إسقاط»** ومعادلاتها ظاهرة، ومفصولة عن المقاس.
- **مصر أولاً:** كل سجلات الكتالوج عن مصر (1,593 من 1,593)، والبرنامج يقول ده صريحاً ولا يعرض أي مقارنة دولية.
- **تصدير CSV** من كل شاشة، وكل السجلات من صفحة المصادر.

### البيانات والمنهج
- **المصدر:** الجهاز المركزي للتعبئة العامة والإحصاء — الكتالوج المركزي للبيانات، `https://censusinfo.capmas.gov.eg/Metadata-Ar-v4.2/index.php/catalog/central/about`، والقائمة العامة على `https://metadata.capmas.gov.eg/ar/index.php/catalog/central/`.
- **السحب:** صفحات القائمة العامة 100 سجل في الصفحة (16 صفحة عربية + 7 إنجليزية)، ثم صفحة كل دراسة لسحب الملفات المرفقة (1,577 صفحة عربية + 614 إنجليزية). تاريخ السحب مكتوب في صفحة المصادر جوه البرنامج.
- **الترخيص:** الكتالوج نفسه بلا ترخيص صريح. صفحة «حقوق الاستخدام والشروط والأحكام» على موقع الجهاز تنص على: استخدام شخصي غير تجاري فقط، حظر بيع البيانات أو استغلالها تجارياً، وإلزام النص على أن المصدر هو الجهاز عند الاستخدام العام أو البحثي؛ والسياسة العامة للموقع معلنة تحت CC BY 4.0. كل دراسة تحمل شرط اقتباس خاصاً بها. التفاصيل كاملة في صفحة المصادر جوه البرنامج.
- **حالة النفاذ:** 43 دراسة فقط تعلن «ملفات بيانات بموجب ترخيص»، والباقي «البيانات غير المتوفرة».
- **الحدود:** الكتالوج بيانات وصفية لا بيانات؛ الأرقام نفسها جوّه PDF. حقل السنة لا يطابق دائماً سنة العنوان (444 حالة). المنتج مكتوب بـ21 تهجئة. 3 سجلات بلا سنة.

### التحقق
- **25 رقماً** أُعيد حسابها **مستقلاً** من السحب الخام (كود منفصل تماماً عن التطبيق) وقُورنت بما يعرضه الصفحة في متصفح حقيقي: **25/25 مطابق** (`verify.py` و`data/verification.json`).
- **اختبار ذاتي** (`?selftest=1`): يمشي الشاشات الست في اللغتين، يفتح كل شرح، يشغّل كل تحكم، ويفتح كل التحليلات: **100 تحليل في كل لغة، 0 أخطاء JavaScript**.
- **مراجعة بصرية** لـ12 صورة حقيقية (6 شاشات × عربي/إنجليزي) في `shots/`.

### الملفات
```
CAPMAS-Catalog.html        التطبيق (افتحه بالدبل كليك)
shots/                     12 صورة حقيقية من التطبيق
build/shell.html           الهيكل والتنسيق
build/core.js              المحرك (بيانات، لغة، رسوم، مساعدات)
build/ex.js                الشروح المبسطة للشاشات والرسوم والجداول والتحكم
build/screens1.js          نظرة عامة + السلاسل
build/screens2.js          المقارنة + المحاكاة
build/screens3.js          التحليلات والمصادر وCSV والاختبار الذاتي
build/ana/*.js             التحليلات المئة (12 قسماً)
build/build.py             تجميع الملف الواحد
build_snapshot.py          بناء اللقطة من السحب الخام
data/snapshot.json         اللقطة المخزّنة (نفسها المدمجة)
data/raw/                  السحب الخام كما وصل (قوائم + صفحات دراسات)
data/verification.json     نتيجة التحقق المستقل
verify.py                  سكربت التحقق
LOG.md                     سجل المشروع
CODE-GUIDE.md              خريطة الكود
```

### ملاحظات تشغيل
- يفتح في Chrome أو Edge أو Firefox حديث. مفيش تثبيت.
- الأرقام إنجليزية (1,234.5) في اللغتين عشان النقل لـExcel.
- زر «تنزيل CSV» بينزّل UTF-8 بعلامة BOM عشان يفتح عربي صح في Excel.

---

## English

### What this is
One HTML file that opens with a double click, works fully offline, and holds a complete snapshot of **CAPMAS's Central Data Catalog**: **1,593 documented studies** in **68 subject collections**, from **1967** to **2026**, with each study's data-access status and attached files.

**File:** `CAPMAS-Catalog.html` (~760 KB, data embedded).

### Screens
| Screen | What it holds |
|---|---|
| Overview | Eight headline figures, five computed sentences, a studies-per-year chart, a decade table, the twelve largest collections |
| Series | Pick a measure (studies, files, views, licensed, English titles, spreadsheets), a start year and a collection: chart, table and an explicit list of empty years |
| Collection comparison | All 68 collections on seven measures, horizontal bars and a full table |
| Simulation | (A) catalogue size forward with the reverse calculation for a target; (B) licensed share under compound growth with years-to-target |
| Analyses | **100 numbered analyses** in 12 sections, each with its figures, formula, assumption and conclusion |
| Sources & method | Source, licence, citation requirement, access status, the exact download path, the limits, and a full CSV export |

### What was asked for, and is here
- **One file, double-click, offline** — the snapshot is embedded; no network request at run time.
- **Arabic and English** with a switch, **a configurable default language** remembered by the browser, full RTL.
- **A collapsed plain explanation** on every screen, chart, table and control: what it measures, an everyday analogy, where the numbers come from, why it matters.
- **100 numbered analyses** in 12 sections, each computing its figures at render time, with the formula carrying real numbers, the assumption and a written conclusion.
- **Every figure names its measure and its year**, with its source under it.
- **Missing years stay named gaps**; nothing is filled or estimated.
- **Projections are labelled** with their formulas visible and kept apart from measured values.
- **Egypt first:** every catalogue record is about Egypt (1,593 of 1,593), stated plainly, with no cross-country comparison invented.
- **CSV export** on every screen and for every record.

### Data and method
- **Source:** CAPMAS — Central Data Catalog, `https://censusinfo.capmas.gov.eg/Metadata-Ar-v4.2/index.php/catalog/central/about`; public listing at `https://metadata.capmas.gov.eg/ar/index.php/catalog/central/`.
- **Download:** the public listing 100 records at a time (16 Arabic pages, 7 English), then each study's page for its attached files (1,577 Arabic pages, 614 English). The snapshot date is printed on the sources screen inside the app.
- **Licence:** the catalogue itself states none. CAPMAS's 'Usage rights, terms and conditions' page says: personal non-commercial use only; selling or commercially exploiting extracted data is prohibited; public, research or educational use must state explicitly that the source is CAPMAS; the site's general policy is declared under CC BY 4.0. Each study also carries its own citation requirement. Full text in the app.
- **Access:** only 43 studies declare licensed data files; the rest declare data not available.
- **Limits:** this is a metadata catalogue, not data; the statistics sit inside PDFs. The year field does not always match the title (444 cases). The producer is written in 21 spellings. Three records carry no year.

### Verification
- **25 figures** recomputed **independently** from the raw scrape (code sharing nothing with the app) and compared with what the rendered page prints in a real browser: **25/25 match** (`verify.py`, `data/verification.json`).
- **Self-test** (`?selftest=1`): walks all six screens in both languages, opens every explanation, exercises every control and every analysis: **100 analyses per language, 0 JavaScript errors**.
- **Visual review** of 12 real screenshots (6 screens × Arabic/English) in `shots/`.

### Files
See the Arabic section above; the tree is identical.

### Running notes
- Opens in a current Chrome, Edge or Firefox. No installation.
- Numbers use Latin digits in both languages so they paste into Excel cleanly.
- “Download CSV” writes UTF-8 with a BOM so Arabic opens correctly in Excel.

## لينكس / Linux

```bash
bash run.sh
```

البيانات غير مضمّنة هنا، فالسكربت يتأكد من بايثون ويترجم سكربتات البناء ويطبع أمر البناء `python3 build/build.py` بعد تنزيل البيانات من المصدر.

```bash
bash run.sh
```

The data is not included, so the script checks python3, compiles the build scripts and prints the build command `python3 build/build.py` to run after fetching the data from the source.
