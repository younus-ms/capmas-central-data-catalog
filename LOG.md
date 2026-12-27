# Project log — CAPMAS central data catalog app (Open Data, one source)

**Date:** 26 December 2026
**Requested by:** Mohamed, via Instinct (one full bilingual analysis-and-simulation app per Open Data source; this is the CAPMAS source).
**Delivered:** `CAPMAS-Catalog.html` + source zip + README (AR/EN) + this log + CODE-GUIDE + `shots/`, in its own folder inside the «Open Data» Drive folder.

## 1. Source check (before building)
- The central catalog answered on 26 Dec 2026 at `https://censusinfo.capmas.gov.eg/Metadata-Ar-v4.2/index.php/catalog/central` and at `https://metadata.capmas.gov.eg/ar/index.php/catalog/central/`.
- The Arabic edition reports **1,593 records**; the English edition reports **631**. Both are the same NADA catalogue in two language editions.
- Licence: no explicit licence on the catalogue. CAPMAS's terms page states personal non-commercial use, a ban on selling or commercially exploiting extracted data, and a mandatory source statement for public/research/educational use; the site policy is declared CC BY 4.0. Each study carries its own citation requirement. Stated in the app and README.

## 2. What the source actually holds (and what it does not)
- This is a **metadata catalogue**: title, year, collection, producer, last-modified date, view counter, data-access status and attached files per study. The statistics themselves sit inside PDFs.
- **43 of 1,593 studies** (2.7%) declare licensed data files; the other 1,550 declare data not available.
- **18 studies** attach a spreadsheet (xlsx/xls/csv); **59** attach a zip; **1,536** attach a PDF.
- Because of this, the app analyses the catalogue itself (coverage, growth, documentation, openness, metadata quality) rather than extracting figures from 3,788 PDFs. That choice is stated on the sources screen and in analysis 48.

## 3. How the data were collected
- Listing pages read 100 records at a time: 16 Arabic pages, 7 English pages, from `metadata.capmas.gov.eg`.
- Then each study page on `censusinfo.capmas.gov.eg` was read for its attached files and sizes: 1,577 Arabic pages and 614 English pages.
- Raw responses are kept in `data/raw/` (ar_listing.json, en_listing.json, study_pages_ar.jsonl, study_pages_en.jsonl) so every figure can be recomputed.
- Merging: the Arabic edition is the base (1,593 records). English titles were attached by normalised reference ID (ignoring punctuation and the DDI- prefix) with a fuzzy fallback; 560 studies gained an English title. Four English records use World Bank-style reference IDs and match Arabic studies with different IDs, so they are not counted twice.

## 4. Defects found in the catalogue itself (reported, not hidden)
- **444 studies** (27.9%) name a year in the title that differs from the Year field (analysis 42).
- The producer field carries **21 different spellings** of the same agency (analysis 38); a literal name filter would miss more than half the catalogue.
- **3 records** carry no year and **327** no creation date; **38 studies** list no file at all.
- Some records were modified **before** their own study year (analysis 82).
- None of these are corrected in the app: they are measured and named, because correcting them would mean inventing values.

## 5. Build
- Single self-contained HTML (~760 KB): shell + engine + 100 analyses + the snapshot embedded as JSON.
- Same visual language as the WHO and World Bank pilots in the same folder.
- Bilingual AR/EN with a configurable default language (localStorage), Arabic RTL.
- A collapsed «شرح مبسط / Plain explanation» on every screen, chart, table and control, and on every analysis.
- 12 sections of analyses: size and growth, collections, documentation and openness, producers and metadata quality, Egypt first, subjects one by one, decade by decade, timing, the weight of documents, attention, producers, and a composite openness index.
- Two simulations with visible formulas: catalogue size forward and in reverse; licensed share under compound growth with years-to-target.
- CSV export on every screen; the full 1,593-record table exports from the sources screen.

## 6. Checks performed
1. **Self-test in headless Chrome** (`?selftest=1`): 0 JS errors; 6 screens × 2 languages; 100 analyses rendered in each language with 100 explanation blocks; 8 charts; 62 tables; every control exercised (measures, years, collections, metrics, top-n, simulation inputs, history button, search).
2. **Independent figure check:** 25 figures recomputed from the raw scrape by separate code and compared with the rendered page: 25/25 match (`data/verification.json`).
3. **Visual check:** 12 screenshots captured (6 screens × AR/EN) and inspected: the overview and the collection comparison in Arabic, the analyses screen in English. Checked layout, RTL direction, chart axes, bar labels, table alignment and text overflow; nothing needed changing in those three. The other nine are stored in `shots/` for review.
4. **Text check:** every figure in every analysis is computed at render time from the snapshot; conclusions interpolate those computed values, so no conclusion can drift from the data. No causal claim is made anywhere.

## 7. Known limits (also stated inside the app)
- Metadata catalogue, not data: no statistics series are extracted from the PDFs.
- Study year is the catalogue's own field and contradicts the title in 444 cases.
- Views are a page counter, not a measure of research use.
- No cross-country comparison is possible from this source; the app says so and points to the multi-country projects in the same folder.
- Microdata are legally restricted in Egypt (Law 35 of 1960); the catalogue repeats this per study.

## 8. Next
- Mohamed to open the file and say whether this is the shape he wants for the remaining sources.
- If approved: same treatment for the next source in the hundred, one folder each inside «Open Data».
