#!/usr/bin/env python3
"""Build data/snapshot.json from the raw scrape of the CAPMAS central data catalog.

Input  (data/raw/):  ar_listing.json, en_listing.json  (catalogue listing rows, Arabic and English editions)
                     study_pages_ar.jsonl, study_pages_en.jsonl  (per-study metadata pages, for documentation files)
Output (data/):      snapshot.json  (the single file embedded in the app)
"""
import json, re, collections, difflib, datetime, os

RAW = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "raw")
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "snapshot.json")

COLL_EN = {
 "النشرة المعلوماتيه الشهريه": "Monthly Informatics Bulletin",
 "التجارة الخارجية-ملخص شهري": "Foreign Trade - Monthly Summary",
 "المرافق والإسكان": "Utilities and Housing",
 "أسعار-الأرقام القياسيه للمستهلكين-شهري": "Prices - Consumer Price Index (monthly)",
 "التعليم والخريجين": "Education and Graduates",
 "مجموعة بيانات القوى العاملة": "Labour Force Data Set",
 "أسعار-الأرقام القياسيه للمنتجين-كل شهرين": "Prices - Producer Price Index (two-monthly)",
 "المالية": "Finance",
 "أسعار-أهم مواد البناء (التجزئة)": "Prices - Key Building Materials (retail)",
 "أسعار-لأهم السلع الغذائية": "Prices - Key Food Commodities",
 "النقل - الاتصالات السلكية واللاسلكية": "Transport - Telecommunications",
 "النقل-النقل العام للركاب": "Transport - Public Passenger Transport",
 "مجموعة بيانات الصناعة": "Industry Data Set",
 "خدمات اجتماعية": "Social Services",
 "خدمات صحية": "Health Services",
 "الاحصاءات الزراعيه -انتاج وزراعة القطن": "Agriculture - Cotton Production",
 "خدمات ثقافية": "Cultural Services",
 "النشرة الشهرية للرقم القياسي للصناعات التحويلية والاستخراجية": "Monthly Index of Manufacturing and Extractive Industries",
 "الزراعيه": "Agriculture",
 "خدمات رياضية": "Sports Services",
 "النقل -التخزين": "Transport - Storage",
 "مجلة السكان- الدراسات_السكانيه": "Population Journal - Demographic Studies",
 "إصدارات عامه": "General Publications",
 "المواليد والوفيات": "Births and Deaths",
 "مجموعة بيانات التجارة الداخليه": "Domestic Trade Data Set",
 "مسوح القوى العاملة(سنوي/ربع سنوي)": "Labour Force Surveys (annual / quarterly)",
 "المؤشرات المالية للقطاع الخاص": "Financial Indicators - Private Sector",
 "الزواج_الطلاق": "Marriage and Divorce",
 "التشيد_البناء": "Construction and Building",
 "الاحصاءات الزراعيه-الدخل والانتاج والتجاره الخارجيه والمتاح من الاستهلاك": "Agriculture - Income, Production and External Trade",
 "أسعار-الأرقام القياسيه السنوية للقطاع الزراعي": "Prices - Annual Agricultural Index",
 "دراسات_اقتصاديه": "Economic Studies",
 "النقل -الخدمات البريدية": "Transport - Postal Services",
 "الحسابات_القوميه": "National Accounts",
 "التعليم- الموفدون للخارج فى مهام علمية": "Education - Scholarships Abroad",
 "العمل- الهجرة-الإجانب": "Labour - Migration and Foreigners",
 "التعليم-براءات الاختراع والعلامات التجارية": "Education - Patents and Trademarks",
 "الدخل_الإنفاق": "Income and Expenditure (HIECS)",
 "الاحصاءات الزراعيه - الانتاج السمكي": "Agriculture - Fish Production",
 "تجارة الخارجية-التجمعات الأقليميه": "Foreign Trade - Regional Blocs",
 "النقل": "Transport",
 "التعليم قبل الجامعى": "Pre-university Education",
 "المالية-الحساب الختامى للدولة": "Finance - Final Account of the State",
 "المالية-الموازنة العامة للدولة": "Finance - State General Budget",
 "المؤشرات الالكترونية لمجتمع المعلومات": "ICT Indicators for the Information Society",
 "النقل - النقل الجوى": "Transport - Air Transport",
 "العمل": "Labour",
 "الاحصاءات الزراعيه - استصلاح الاراضي": "Agriculture - Land Reclamation",
 "البيئه": "Environment",
 "الاحصاءات الزراعيه -الثروه الحيوانيه": "Agriculture - Livestock",
 "الصناعة-إحصاءات الكهرباء والطاقة": "Industry - Electricity and Energy Statistics",
 "النقل - النقل النهرى": "Transport - River Transport",
 "المؤشرات المالية لقطاعي العام والأعمال": "Financial Indicators - Public and Business Sectors",
 "لاحصاءات الزراعيه -ا مراض الحيوان": "Agriculture - Animal Diseases",
 "أسعار": "Prices",
 "الاحصاءات الزراعيه - الري والموارد المائيه": "Agriculture - Irrigation and Water",
 "المؤشرات المالية للهيئات الإقتصادية": "Financial Indicators - Economic Authorities",
 "الدرجات العلمية العليا": "Higher Degrees",
 "تجارة الخارجية-مصر وامريكا": "Foreign Trade - Egypt and the USA",
 "المؤشرات المالية للبنوك وشركات التأمين": "Financial Indicators - Banks and Insurers",
 "وضع الرجل والمراة-بحوث ودراسات": "Gender - Research and Studies",
 "أبحاث هامة": "Key Research",
 "التعداد الإقتصادي": "Economic Census",
 "التعليم الجامعي في مصر": "University Education in Egypt",
 "مجموعة بيانات التجارة الخارجية": "Foreign Trade Data Set",
 "التعداد العام2006": "Population Census 2006",
 "التعداد العام 2017": "Population Census 2017",
 "": "Uncategorised",
}
ACC = {"البيانات غير المتوفرة": "none", "Data not available": "none",
       "ملفات بيانات بموجب ترخيص": "licensed", "Licensed data files": "licensed"}

def parse_year(cy):
    s = (cy or "").strip()
    m = re.search(r"(\d{4})\s*[-/]\s*(\d{4})\s*$", s)
    if m: return int(m.group(1)), int(m.group(2)), "range"
    m = re.search(r"(\d{4})\s*$", s)
    if m: return int(m.group(1)), int(m.group(1)), "single"
    m = re.search(r"(\d{4})", s)
    if m: return int(m.group(1)), int(m.group(1)), "loose"
    return None, None, "none"

def parse_stats(st):
    st = st or ""
    mod = re.search(r"(?:آخر تعديل|Last modified)\s*:\s*([A-Za-z]{3} \d{1,2}, \d{4})", st)
    views = re.search(r"(?:المشاهدات|Views)\s*:\s*([\d,]+)", st)
    return (mod.group(1) if mod else ""), (int(views.group(1).replace(",", "")) if views else None)

def nz(s): return re.sub(r"[^A-Z0-9]", "", (s or "").upper().replace("DDI", ""))

def harvest(path):
    best = {}
    for line in open(path, encoding="utf-8"):
        r = json.loads(line)
        if "title" in r: best[r["id"]] = r
    return best

def size_mb(fs):
    tot = 0.0
    for v, u in fs:
        try: v = float(v)
        except Exception: continue
        if u == "KB": v /= 1024
        elif u == "GB": v *= 1024
        elif u == "bytes": v /= 1048576
        tot += v
    return round(tot, 2)

def main():
    ar = json.load(open(os.path.join(RAW, "ar_listing.json"), encoding="utf-8"))
    en = json.load(open(os.path.join(RAW, "en_listing.json"), encoding="utf-8"))
    har = harvest(os.path.join(RAW, "study_pages_ar.jsonl"))
    hen = harvest(os.path.join(RAW, "study_pages_en.jsonl"))
    by_ref = {}
    for h in list(har.values()) + list(hen.values()):
        k = nz(h.get("ref"))
        if k: by_ref.setdefault(k, h)

    studies = []
    for r in ar:
        y0, y1, kind = parse_year(r["country_year"])
        mod, views = parse_stats(r["stats"])
        ref = (r["refid"] or "").strip()
        h = by_ref.get(nz(ref)) or {}
        studies.append({
            "i": int(r["id"]), "r": ref,
            "ta": r["title"], "te": "",
            "y": y0, "y2": y1, "yk": kind,
            "ca": (r["collection"] or "").replace("مجموعة:", "").strip(), "ce": "",
            "pr": r["producer"], "mo": mod, "vw": views,
            "ac": ACC.get(r["access"], "other"),
            "nf": h.get("nfiles"), "mb": size_mb(h.get("filesizes", [])) if h.get("filesizes") else None,
            "ex": sorted({d.rsplit(".", 1)[-1].lower() for d in (h.get("downloads") or []) if "." in d}),
            "cr": h.get("created", ""),
        })
    idx = {nz(s["r"]): s for s in studies if s["r"]}
    keys = list(idx)
    en_only = []
    for e in en:
        y0, y1, kind = parse_year(e["country_year"])
        mod, views = parse_stats(e.get("stats") or "Last modified: %s Views: %s" % (e.get("modified", ""), e.get("views", "")))
        ref = (e["refid"] or "").strip(); k = nz(ref)
        tgt = idx.get(k)
        if tgt is None and k:
            m = difflib.get_close_matches(k, keys, n=1, cutoff=0.85)
            if m: tgt = idx[m[0]]
        if tgt is not None:
            tgt["te"] = e["title"]
            tgt["ce"] = (e["collection"] or "").replace("Collection:", "").strip()
            if not tgt["mo"]: tgt["mo"] = mod
            if tgt["vw"] is None: tgt["vw"] = views
            tgt["en_edition"] = 1
        else:
            en_only.append({"i": int(e["id"]), "r": ref, "ta": "", "te": e["title"],
                            "y": y0, "y2": y1, "yk": kind, "ca": "", "ce": (e["collection"] or "").replace("Collection:", "").strip(),
                            "pr": e["producer"], "mo": mod, "vw": views, "ac": ACC.get(e["access"], "other"),
                            "nf": None, "mb": None, "ex": [], "cr": "", "en_only": 1})

    for s in studies:
        s["ce"] = COLL_EN.get(s["ca"], s["ce"] or s["ca"])
        exts = s["ex"] or []
        s["pdf"] = 1 if "pdf" in exts else 0
        s["tbl"] = 1 if any(x in ("xlsx", "xls", "csv") for x in exts) else 0
        s["zip"] = 1 if any(x in ("zip", "rar") for x in exts) else 0
        s["lic"] = 1 if s["ac"] == "licensed" else 0
        s["mod_y"] = int(s["mo"][-4:]) if re.search(r"\d{4}$", s["mo"] or "") else None
        s["cr_y"] = int(s["cr"][-4:]) if re.search(r"\d{4}$", s["cr"] or "") else None
        # year named in the title, if any (first 4-digit year in the title)
        t = (s["ta"] or "")   # primary (Arabic) title only
        ys = [int(x) for x in re.findall(r"\b(19\d\d|20\d\d)\b", t)]
        s["ty"] = ys[0] if ys else None
        s["mismatch"] = 1 if (ys and s["y"] and s["y"] not in ys and s["y2"] not in ys) else 0

    colls = collections.Counter(s["ca"] for s in studies)
    coll_list = [k for k, _ in colls.most_common()]
    coll_index = {k: i for i, k in enumerate(coll_list)}
    collections_list = [{"ar": k, "en": COLL_EN.get(k, k), "n": colls[k]} for k in coll_list]

    prod_list = [p for p, _ in collections.Counter(s["pr"] for s in studies).most_common()]
    prod_index = {p: i for i, p in enumerate(prod_list)}

    # studies as arrays: compact, and the column order is documented in CODE-GUIDE.md
    COLS = ["ta", "te", "y", "y2", "ci", "r", "pi", "mo", "vw", "lic", "nf", "mb", "pdf", "tbl", "zip", "cr", "ty", "mm", "id"]
    rows = []
    for s in studies:
        rows.append([s["ta"], s["te"], s["y"], s["y2"], coll_index.get(s["ca"], 0), s["r"], prod_index.get(s["pr"], 0),
                     s["mod_y"], s["vw"], s["lic"], s["nf"], s["mb"], s["pdf"], s["tbl"], s["zip"], s["cr_y"], s["ty"],
                     s["mismatch"], s["i"]])

    meta = {
        "title_ar": "كتالوج تعداد مصر — الكتالوج المركزي للبيانات",
        "title_en": "Egypt's census catalogue - CAPMAS Central Data Catalog",
        "publisher_ar": "الجهاز المركزي للتعبئة العامة والإحصاء (CAPMAS)",
        "publisher_en": "Central Agency for Public Mobilization and Statistics (CAPMAS)",
        "portal": "https://censusinfo.capmas.gov.eg/Metadata-Ar-v4.2/index.php/catalog/central/about",
        "listing_ar": "https://metadata.capmas.gov.eg/ar/index.php/catalog/central/?page=1&ps=100",
        "listing_en": "https://metadata.capmas.gov.eg/en/index.php/catalog/central/?page=1&ps=100",
        "study_ar": "https://censusinfo.capmas.gov.eg/metadata-ar-v4.2/index.php/catalog/{id}",
        "study_en": "https://censusinfo.capmas.gov.eg/metadata-en-v4.2/index.php/catalog/{id}",
        "retrieved": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d"),
        "records_ar": len(studies), "records_en": len(en),
        "en_titles": sum(1 for s in studies if s["te"]),
        "en_only": len(en_only),
        "cols": COLS,
        "licence_ar": "لا يوجد ترخيص صريح على الكتالوج نفسه. صفحة «حقوق الاستخدام والشروط والأحكام» على موقع الجهاز تنص على: الاستخدام الشخصي غير التجاري فقط؛ يحظر بيع البيانات المستخرجة أو استغلالها تجارياً بصورة مباشرة أو غير مباشرة؛ وعند الاستخدام العام أو البحثي أو التعليمي يجب النص صراحةً على أن المصدر هو الجهاز المركزي للتعبئة العامة والإحصاء؛ والسياسة العامة للموقع معلنة تحت رخصة المشاع الإبداعي CC BY 4.0. وكل دراسة في الكتالوج تحمل شرط اقتباس خاصاً بها.",
        "licence_en": "The catalogue itself carries no explicit licence. CAPMAS's 'Usage rights, terms and conditions' page states: personal, non-commercial use only; selling data extracted from the site, or exploiting it commercially directly or indirectly, is prohibited; public, research or educational use must state explicitly that the source is CAPMAS; and the site's general policy is declared under Creative Commons Attribution 4.0 (CC BY 4.0). Each study record also carries its own citation requirement.",
        "licence_url": "https://www.capmas.gov.eg/about/laws-frameworks",
        "law": "Public Statistics and Census Law No. 35 of 1960 (as amended by Law 28 of 1982)",
        "access_ar": "الكتالوج يعلن لكل دراسة حالة النفاذ إلى البيانات الجزئية: 43 دراسة فقط «ملفات بيانات بموجب ترخيص»، والباقي «البيانات غير المتوفرة».",
        "access_en": "For every study the catalogue states its data-access status: only 43 studies show 'Licensed data files'; the rest show 'Data not available'.",
    }
    json.dump({"meta": meta, "rows": rows, "en_only": en_only, "collections": collections_list, "producers": prod_list},
              open(OUT, "w", encoding="utf-8"), ensure_ascii=False)
    print("studies", len(rows), "en_only", len(en_only), "collections", len(collections_list), "producers", len(prod_list))
    print("size", os.path.getsize(OUT))

if __name__ == "__main__":
    main()
