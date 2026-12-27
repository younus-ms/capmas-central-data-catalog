#!/usr/bin/env python3
"""Independent verification.

Recomputes figures straight from the raw scrape (data/raw/) with code that shares
nothing with the app, then reads the number the rendered page prints in a real
headless browser and compares. Exits non-zero on any mismatch.

    python3 verify.py
"""
import json, re, subprocess, sys, os, statistics, datetime, difflib

ROOT = os.path.dirname(os.path.abspath(__file__))
APP = "file://" + os.path.join(ROOT, "app", "CAPMAS-Catalog.html")
RAW = os.path.join(ROOT, "data", "raw")

# ---------- independent load + computation (no app code) ----------
def load_listing():
    return json.load(open(os.path.join(RAW, "ar_listing.json"), encoding="utf-8"))

def year_of(cy):
    s = cy.strip()
    m = re.search(r"(\d{4})\s*[-/]\s*(\d{4})\s*$", s)   # a range counts under its start year
    if m: return int(m.group(1))
    m = re.search(r"(\d{4})\s*$", s)
    return int(m.group(1)) if m else None

def views_of(st):
    m = re.search(r"المشاهدات\s*:\s*([\d,]+)", st or "")
    return int(m.group(1).replace(",", "")) if m else None

def mod_year_of(st):
    m = re.search(r"آخر تعديل\s*:\s*[A-Za-z]{3} \d{1,2}, (\d{4})", st or "")
    return int(m.group(1)) if m else None

def nz(s):
    """reference ids are compared with punctuation and spacing removed"""
    return re.sub(r"[^A-Z0-9]", "", (s or "").upper().replace("DDI", ""))

def load_files():
    """file counts per reference id, from the per-study pages (Arabic first, English fills gaps)"""
    out = {}
    for name in ("study_pages_ar.jsonl", "study_pages_en.jsonl"):
        for line in open(os.path.join(RAW, name), encoding="utf-8"):
            r = json.loads(line)
            if "title" not in r: continue
            k = nz(r.get("ref"))
            if k and k not in out: out[k] = r.get("nfiles") or 0
    return out

def compute():
    rows = load_listing()
    files = load_files()
    recs = []
    for r in rows:
        recs.append({
            "y": year_of(r["country_year"]),
            "coll": (r["collection"] or "").replace("مجموعة:", "").strip(),
            "lic": 1 if r["access"] == "ملفات بيانات بموجب ترخيص" else 0,
            "vw": views_of(r["stats"]), "mo": mod_year_of(r["stats"]),
            "nf": files.get(nz(r["refid"])),
            "title": r["title"], "ref": r["refid"],
        })
    N = len(recs)
    def summ(f): return sum(1 for x in recs if f(x))
    by_year = {}
    for x in recs:
        if x["y"]: by_year[x["y"]] = by_year.get(x["y"], 0) + 1
    colls = {}
    for x in recs: colls[x["coll"]] = colls.get(x["coll"], 0) + 1
    lic = summ(lambda x: x["lic"])
    views = [x["vw"] for x in recs if x["vw"] is not None]
    nfs = [x["nf"] for x in recs if x["nf"] is not None]
    top_year = max(by_year, key=lambda k: by_year[k])
    top_coll = max(colls, key=lambda k: colls[k])
    hhi = sum((v / N) ** 2 for v in colls.values()) * 10000
    top3 = sum(sorted(colls.values(), reverse=True)[:3])
    ymin, ymax = min(by_year), max(by_year)
    missing = [y for y in range(ymin, ymax + 1) if y not in by_year]
    # producer spellings: read from the listing producer field
    prods = {}
    for r in rows: prods[r["producer"]] = prods.get(r["producer"], 0) + 1
    spell = [p for p in prods if "تعبئ" in p]
    # year/title contradiction
    en = json.load(open(os.path.join(RAW, "en_listing.json"), encoding="utf-8"))
    ar_ids = [nz(r["refid"]) for r in rows if r["refid"]]
    ar_set = set(ar_ids)
    en_by_ar = {}
    for e in en:
        k = nz(e["refid"])
        if not k: continue
        tgt = k if k in ar_set else (difflib.get_close_matches(k, ar_ids, n=1, cutoff=0.85) or [None])[0]
        if tgt: en_by_ar[tgt] = e["title"]
    matched = len(en_by_ar)
    mm = 0
    for r in rows:
        title = r["title"]
        ys = [int(v) for v in re.findall(r"\b(19\d\d|20\d\d)\b", title)]
        y = year_of(r["country_year"])
        if ys and y and y not in ys:
            m2 = re.search(r"(\d{4})\s*[-/]\s*(\d{4})\s*$", r["country_year"].strip())
            if not (m2 and int(m2.group(2)) in ys): mm += 1
    # pearson between files and views
    pairs = [(x["nf"], x["vw"]) for x in recs if x["nf"] is not None and x["vw"] is not None]
    def pearson(ps):
        xs = [p[0] for p in ps]; ys = [p[1] for p in ps]
        mx = sum(xs) / len(xs); my = sum(ys) / len(ys)
        num = sum((a - mx) * (b - my) for a, b in ps)
        dx = sum((a - mx) ** 2 for a in xs); dy = sum((b - my) ** 2 for b in ys)
        return num / (dx * dy) ** 0.5 if dx and dy else None
    licensed_years = [x["y"] for x in recs if x["lic"] and x["y"]]
    exp = {
        "n.total": N,
        "n.colls": len(colls),
        "lic.n": lic,
        "lic.share": lic / N * 100,
        "en.n": None,  # filled below from the English listing (separate file)
        "peak.year": top_year,
        "peak.share": by_year[top_year] / N * 100,
        "gap.n": len(missing),
        "hhi.v": hhi,
        "hhi.t3": top3 / N * 100,
        "c1.share": colls[top_coll] / N * 100,
        "d.med": statistics.median(nfs) if nfs else None,
        "d.max": max(nfs) if nfs else None,
        "vw.med": statistics.median(views) if views else None,
        "mm.n": mm,
        "sp.n": len(spell),
        "corr.r": pearson(pairs),
        "ly.max": max(licensed_years) if licensed_years else None,
        "f.total": sum(x["nf"] or 0 for x in recs),
        "sm.n": sum(1 for v in colls.values() if v == 1),
        "rng.n": sum(1 for r in rows if re.search(r"(\d{4})\s*[-/]\s*(\d{4})\s*$", r["country_year"].strip())),
        "mo.old": sum(1 for x in recs if x["mo"] and x["mo"] < 2018),
        "sim.base": sum(1 for x in recs if x["y"] and x["y"] <= ymax - 1),
        "acc.none": N - lic,
    }
    # English titles: match the English listing to the Arabic one by normalised reference id
    exp["en.n"] = matched
    exp["en.share2"] = matched / N * 100
    return exp, N

# ---------- read the rendered page ----------
def dom_keys():
    keys = {}
    for frag in ("overview", "analyses", "sources", "simulate", "series", "compare"):
        out = subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu",
                              "--virtual-time-budget=9000", "--dump-dom", APP + "#" + frag],
                             capture_output=True, text=True, timeout=180).stdout
        for m in re.finditer(r'data-k="([^"]+)" data-v="([^"]*)"', out):
            try: keys[m.group(1)] = float(m.group(2))
            except ValueError: keys[m.group(1)] = None
    return keys

def main():
    exp, N = compute()
    got = dom_keys()
    checks = sorted(exp.keys())
    ok = 0; results = []
    print("%-12s %16s %16s  %s" % ("key", "independent", "rendered", "verdict"))
    for k in checks:
        e = exp[k]; g = got.get(k)
        good = (e is not None and g is not None and abs(float(e) - float(g)) <= max(1e-6, abs(float(e)) * 1e-9 + 0.005))
        ok += 1 if good else 0
        results.append({"key": k, "independent": e, "rendered": g, "pass": bool(good)})
        print("%-12s %16s %16s  %s" % (k, ("%.4f" % e) if e is not None else "—", ("%.4f" % g) if g is not None else "—", "PASS" if good else "FAIL"))
    print("\n%d / %d figures match the raw scrape and the rendered page" % (ok, len(checks)))
    json.dump({"checked_at": datetime.datetime.now(datetime.timezone.utc).isoformat(), "passed": ok,
               "total": len(checks), "results": results},
              open(os.path.join(ROOT, "data", "verification.json"), "w"), indent=1)
    return 0 if ok == len(checks) else 1

if __name__ == "__main__":
    sys.exit(main())
