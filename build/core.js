/* ============================================================================
   Core: data, language, formatting, helpers, charts, explanation renderer
   ========================================================================== */
var D = JSON.parse(document.getElementById("cap-data").textContent);
var META = D.meta, COLLS = D.collections, PRODS = D.producers;
var S = D.rows.map(function (r) {
  return { ta: r[0], te: r[1], y: r[2], y2: r[3], ci: r[4], ref: r[5], pi: r[6], moy: r[7],
           vw: r[8], lic: r[9], nf: r[10], mb: r[11], pdf: r[12], tbl: r[13], zip: r[14],
           cry: r[15], ty: r[16], mm: r[17], id: r[18] };
});
var N = S.length;
var LS = window.localStorage;
function lsGet(k, d) { try { var v = LS.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
function lsSet(k, v) { try { LS.setItem(k, v); } catch (e) {} }
var DEFLANG = lsGet("cap.deflang", "ar") === "en" ? "en" : "ar";
var LANG = lsGet("cap.lang", DEFLANG) === "en" ? "en" : "ar";
function isAr() { return LANG === "ar"; }
function t(a, b) { return LANG === "ar" ? a : b; }
function el(id) { return document.getElementById(id); }
function esc(s) { return String(s === null || s === undefined ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function nd(s) { return '<bdi class="nd">' + s + "</bdi>"; }
function n(v) { if (v === null || v === undefined || !isFinite(v)) return "—"; return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
function f(v, d) { if (v === null || v === undefined || !isFinite(v)) return "—"; var s = Number(v).toFixed(d === undefined ? 1 : d); return s.replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
function p(v, d) { return v === null || v === undefined || !isFinite(v) ? "—" : f(v, d === undefined ? 1 : d) + "%"; }
function title(s) { return isAr() ? (s.ta || s.te) : (s.te || s.ta); }
function hasEn(s) { return !!s.te; }
function cname(i) { return isAr() ? COLLS[i].ar : COLLS[i].en; }
function cnameBy(s) { return cname(s.ci); }
function pname(s) { return PRODS[s.pi] || ""; }
function sum(arr, f) { var x = 0; for (var i = 0; i < arr.length; i++) x += (f(arr[i]) || 0); return x; }
function median(arr) { if (!arr.length) return null; var a = arr.slice().sort(function (x, y) { return x - y; }); var m = Math.floor(a.length / 2); return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; }
function pearson(pairs) {
  var xs = pairs.map(function (q) { return q[0]; }), ys = pairs.map(function (q) { return q[1]; });
  var mx = sum(xs, function (v) { return v; }) / xs.length, my = sum(ys, function (v) { return v; }) / ys.length;
  var num = 0, dx = 0, dy = 0;
  for (var i = 0; i < xs.length; i++) { var a = xs[i] - mx, b = ys[i] - my; num += a * b; dx += a * a; dy += b * b; }
  return (dx && dy) ? num / Math.sqrt(dx * dy) : null;
}
/* ---- catalogue aggregates ---- */
var YMIN = 9999, YMAX = 0;
S.forEach(function (s) { if (s.y) { if (s.y < YMIN) YMIN = s.y; if (s.y > YMAX) YMAX = s.y; } });
var BY_YEAR = {}, BY_YEAR_END = {};
S.forEach(function (s) { if (s.y) BY_YEAR[s.y] = (BY_YEAR[s.y] || 0) + 1; if (s.y2) BY_YEAR_END[s.y2] = (BY_YEAR_END[s.y2] || 0) + 1; });
function ycount(y) { return BY_YEAR[y] || 0; }
function yearSpan() { var out = []; for (var y = YMIN; y <= YMAX; y++) out.push(y); return out; }
function missingYears() { return yearSpan().filter(function (y) { return !BY_YEAR[y]; }); }
var COLL_N = COLLS.map(function (c) { return c.n; });
function inColl(i) { return S.filter(function (s) { return s.ci === i; }); }
function collStats(i) {
  var arr = inColl(i), yrs = arr.map(function (s) { return s.y; }).filter(Boolean);
  var vw = arr.map(function (s) { return s.vw; }).filter(function (v) { return v !== null && v !== undefined; });
  var nfs = arr.map(function (s) { return s.nf; }).filter(function (v) { return v !== null && v !== undefined; });
  return { i: i, n: arr.length, y0: yrs.length ? Math.min.apply(null, yrs) : null, y1: yrs.length ? Math.max.apply(null, yrs) : null,
           med: yrs.length ? median(yrs) : null, lic: sum(arr, function (s) { return s.lic; }),
           en: sum(arr, function (s) { return s.te ? 1 : 0; }), pdf: sum(arr, function (s) { return s.pdf; }),
           files: sum(arr, function (s) { return s.nf || 0; }), medv: vw.length ? median(vw) : null,
           medf: nfs.length ? median(nfs) : null, views: sum(arr, function (s) { return s.vw || 0; }) };
}
var CSTATS = COLLS.map(function (c, i) { return collStats(i); });
var TOT = {
  n: N, colls: COLLS.length,
  lic: sum(S, function (s) { return s.lic; }),
  pdf: sum(S, function (s) { return s.pdf; }),
  tbl: sum(S, function (s) { return s.tbl; }),
  zip: sum(S, function (s) { return s.zip; }),
  files: sum(S, function (s) { return s.nf || 0; }),
  mb: sum(S, function (s) { return s.mb || 0; }),
  views: sum(S, function (s) { return s.vw || 0; }),
  en: sum(S, function (s) { return s.te ? 1 : 0; }),
  nodocs: S.filter(function (s) { return (s.nf || 0) === 0; }).length,
  noviews: S.filter(function (s) { return s.vw === null || s.vw === undefined; }).length,
  mismatch: sum(S, function (s) { return s.mm; }),
  ranges: S.filter(function (s) { return s.y && s.y2 && s.y2 > s.y; }).length,
  noyear: S.filter(function (s) { return !s.y; }).length
};
var VW = S.map(function (s) { return s.vw; }).filter(function (v) { return v !== null && v !== undefined; });
TOT.medviews = median(VW);
TOT.medfiles = median(S.map(function (s) { return s.nf; }).filter(function (v) { return v !== null && v !== undefined; }));
TOT.maxfiles = Math.max.apply(null, S.map(function (s) { return s.nf || 0; }));
/* ---- formatting blocks ---- */
function prov(txt) { return '<div class="prov">' + txt + "</div>"; }
function figs(items) {
  return '<div class="figs">' + items.map(function (it) {
    var o = Object.prototype.toString.call(it) === "[object Array]"
      ? { l: it[0], v: it[1], u: it[2], p: it[3], k: it[4], n: it[5] } : it;
    return '<div class="fig"><div class="fl">' + o.l + "</div>" +
      '<div class="fv"' + (o.k ? ' data-k="' + o.k + '" data-v="' + (o.n === undefined ? "" : o.n) + '"' : "") + ">" + o.v +
      (o.u ? '<span class="fu">' + o.u + "</span>" : "") + "</div>" +
      (o.p ? '<div class="fn">' + o.p + "</div>" : "") + "</div>";
  }).join("") + "</div>";
}
function formula(txt) { return '<div class="formula">' + esc(txt) + "</div>"; }
function note(txt, cls) { return '<div class="note' + (cls ? " " + cls : "") + '">' + txt + "</div>"; }
function concl(txt) { return '<div class="concl"><span class="cl">' + t("الخلاصة", "Conclusion") + "</span>" + txt + "</div>"; }
function cap(txt) { return '<div class="cap">' + txt + "</div>"; }
function tbl(headers, rows, cls) {
  var h = '<div class="scroll"><table' + (cls ? ' class="' + cls + '"' : "") + "><thead><tr>" +
    headers.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "</tr></thead><tbody>";
  h += rows.map(function (r) {
    return "<tr>" + r.map(function (c) {
      if (c && typeof c === "object") return '<td class="' + (c.cls || "") + '">' + c.html + "</td>";
      return "<td>" + c + "</td>";
    }).join("") + "</tr>";
  }).join("");
  return h + "</tbody></table></div>";
}
function toast(msg) { var x = el("toast"); if (!x) return; x.textContent = msg; x.className = "toast on"; setTimeout(function () { x.className = "toast"; }, 1900); }
function csvDownload(name, rows) {
  var txt = "\ufeff" + rows.map(function (r) {
    return r.map(function (c) { var s = c === null || c === undefined ? "" : String(c); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(",");
  }).join("\r\n");
  var a = document.createElement("a");
  a.href = "data:text/csv;charset=utf-8," + encodeURIComponent(txt);
  a.download = name; document.body.appendChild(a); a.click(); document.body.removeChild(a);
  toast(t("تم تنزيل الملف", "File downloaded"));
}
/* ---- charts (hand-written SVG) ---- */
var COLORS = ["#0d6b62", "#1f4e79", "#a9551a", "#6b4c9a", "#2b7a3d", "#8c2f39"];
function niceTicks(lo, hi, count) {
  if (hi === lo) { hi = lo + 1; }
  var span = hi - lo, step = Math.pow(10, Math.floor(Math.log(span / count) / Math.LN10));
  var err = span / count / step;
  if (err >= 7.5) step *= 10; else if (err >= 3.5) step *= 5; else if (err >= 1.5) step *= 2;
  var out = [], v = Math.ceil(lo / step) * step;
  for (; v <= hi + 1e-9; v += step) out.push(Math.round(v * 1e6) / 1e6);
  return out;
}
function svgLine(lines, opts) {
  opts = opts || {};
  var W = 900, H = 340, ml = 58, mr = 16, mt = 14, mb = 34;
  var y0 = opts.y0, y1 = opts.y1, lo = Infinity, hi = -Infinity;
  lines.forEach(function (l) { l.pts.forEach(function (p) { if (p[1] !== null && p[1] !== undefined) { lo = Math.min(lo, p[1]); hi = Math.max(hi, p[1]); } }); });
  if (!isFinite(lo)) { lo = 0; hi = 1; }
  var pad = (hi - lo) * 0.12 || 1; lo = Math.max(0, lo - pad); hi = hi + pad;
  function X(y) { return ml + ((y - y0) / (y1 - y0)) * (W - ml - mr); }
  function Y(v) { return mt + (1 - (v - lo) / (hi - lo)) * (H - mt - mb); }
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  niceTicks(lo, hi, 5).forEach(function (v) {
    s += '<line x1="' + ml + '" y1="' + Y(v) + '" x2="' + (W - mr) + '" y2="' + Y(v) + '" stroke="#e4e9ec"/>' +
         '<text x="' + (ml - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end" font-size="11" fill="#5a6a76">' + f(v, opts.dec === undefined ? 0 : opts.dec) + "</text>";
  });
  var step = Math.max(1, Math.round((y1 - y0) / 10));
  for (var y = y0; y <= y1; y += step) {
    s += '<text x="' + X(y) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="11" fill="#5a6a76">' + y + "</text>";
  }
  lines.forEach(function (l) {
    var d = "", pen = false;
    l.pts.forEach(function (p) {
      if (p[1] === null || p[1] === undefined) { pen = false; return; }
      d += (pen ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1) + " ";
      pen = true;
    });
    s += '<path d="' + d + '" fill="none" stroke="' + l.color + '" stroke-width="2"' + (l.dash ? ' stroke-dasharray="6 5"' : "") + "/>";
    l.pts.forEach(function (p) {
      if (p[1] === null || p[1] === undefined) return;
      s += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="2.4" fill="' + l.color + '"><title>' + p[0] + ": " + f(p[1], opts.dec === undefined ? 0 : opts.dec) + "</title></circle>";
    });
  });
  return s + "</svg>";
}
function legend(lines) {
  return '<div class="legend">' + lines.map(function (l) {
    return '<span><i style="background:' + l.color + '"' + (l.dash ? ' class="dash"' : "") + "></i>" + esc(l.label) + "</span>";
  }).join("") + "</div>";
}
function svgBars(items, opts) {
  opts = opts || {};
  var W = 900, rowH = 26, mt = 8, mb = 26, ml = opts.ml || 250, mr = 60;
  var H = mt + items.length * rowH + mb;
  var hi = 0; items.forEach(function (it) { hi = Math.max(hi, it.v); });
  hi = hi || 1;
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  items.forEach(function (it, i) {
    var y = mt + i * rowH, w = (it.v / hi) * (W - ml - mr);
    s += '<rect x="' + ml + '" y="' + y + '" width="' + Math.max(1, w) + '" height="' + (rowH - 9) + '" rx="2" fill="' + (it.color || COLORS[0]) + '"><title>' + esc(it.label) + ": " + f(it.v, opts.dec || 0) + "</title></rect>";
    s += '<text x="' + (ml - 8) + '" y="' + (y + rowH - 14) + '" text-anchor="end" font-size="11.5" fill="#0f1d26">' + esc(it.label.length > 42 ? it.label.slice(0, 41) + "…" : it.label) + "</text>";
    s += '<text x="' + (ml + w + 6) + '" y="' + (y + rowH - 14) + '" font-size="11" fill="#5a6a76">' + f(it.v, opts.dec || 0) + (it.suffix || "") + "</text>";
  });
  return s + "</svg>";
}
function explainHtml(e) {
  if (!e) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" + t(e.where[0], e.where[1]) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
var EX = {};
function ex(k) { return explainHtml(EX[k]); }
var SNAP = META.retrieved;
function srcLine() { return t("كتالوج CAPMAS المركزي للبيانات", "CAPMAS Central Data Catalog") + " · " + t("لقطة " + SNAP, "snapshot " + SNAP); }
