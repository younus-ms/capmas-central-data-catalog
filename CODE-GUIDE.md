# CODE-GUIDE — how the CAPMAS catalogue app is put together

A short map for anyone who wants to change something.

## The one idea
One HTML file with three parts: a JSON snapshot, a stylesheet, and one script.
`build/build.py` glues them:

```
data/snapshot.json + build/shell.html + build/core.js + build/ex.js
   + build/screens1.js + build/screens2.js + build/screens3.js
   + build/ana/*.js   ->   app/CAPMAS-Catalog.html
```

Run `python3 build/build.py` after any edit. The app never touches the network.

## The snapshot format
`data/snapshot.json` holds `{meta, rows, en_only, collections, producers}`.
`rows` is a list of arrays in the column order given by `meta.cols`:

| # | key | meaning |
|---|---|---|
| 0 | ta | title, Arabic (primary edition) |
| 1 | te | title, English (empty when the English edition has none) |
| 2 | y | study year as the catalogue records it |
| 3 | y2 | end year (equals y for single years) |
| 4 | ci | index into `collections` |
| 5 | r | reference ID |
| 6 | pi | index into `producers` |
| 7 | mo | last-modified year |
| 8 | vw | view counter |
| 9 | lic | 1 when data-access status is "licensed data files" |
| 10 | nf | number of attached files |
| 11 | mb | declared total size, MB |
| 12–14 | pdf, tbl, zip | 1 when the study has a PDF / spreadsheet / archive |
| 15 | cr | creation year (empty when absent) |
| 16 | ty | first 4-digit year written in the title |
| 17 | mm | 1 when that year contradicts the year field |
| 18 | id | catalogue record id |

`core.js` maps each row into an object with those names and builds the aggregates
(`BY_YEAR`, `CSTATS`, `TOT`, `DECS`).

## Files and what each owns
| File | Owns |
|---|---|
| `build_snapshot.py` | reading `data/raw/` and writing `data/snapshot.json`; the Arabic→English collection-name table |
| `build/core.js` | data load, language, number formatting, aggregates, `figs/formula/concl/tbl`, SVG charts, explanation renderer |
| `build/ex.js` | the plain explanations for screens, charts, tables and controls (`EX["screen:overview"]` etc.) |
| `build/screens1.js` | tabs, header, overview, series, the per-year column chart |
| `build/screens2.js` | collection comparison, both simulators |
| `build/screens3.js` | analyses shell (`sec`, `ana`, `A`), sources screen, CSV builders, events, boot, self-test |
| `build/ana/*.js` | the 100 analyses, grouped by section file |
| `verify.py` | independent recomputation from `data/raw/` + comparison against the rendered DOM |

## Adding an analysis
In any file under `build/ana/` call:
```js
A("sectionId", ["العنوان", "Title"], ["الوصف", "Subtitle"],
  ["ما الذي يقيسه", "What it measures"], ["مثال", "Analogy"], ["لماذا يهم", "Why it matters"],
  function () { ... return { html: figs([...]), f: "formula", as: "assumption", cn: "conclusion" }; });
```
Analyses are numbered automatically in registration order. Every number must be computed inside
`run()` from `S` / `TOT` / `CSTATS` — never typed in.

## Figures and verification
`figs()` items are `[label, value, unit, provenance, key, numeric]`. When `key` is given the figure is
rendered as `<div class="fv" data-k="key" data-v="number">`. `verify.py` recomputes the same keys from
`data/raw/` with its own code and compares them with the rendered page. Add a key to a figure whenever
the number deserves an independent check.

## The self-test
Open the file with `?selftest=1`. It walks all six screens in both languages, opens every explanation,
exercises every control and renders all analyses, then writes the result into `#selftest` and into
`window.__SELFTEST__`. This is how the "zero JavaScript errors" claim is produced.

## Verification
`python3 verify.py` needs `google-chrome` and the files in `data/raw/`. It prints one line per figure,
exits non-zero on any mismatch, and writes the detail to `data/verification.json`.
