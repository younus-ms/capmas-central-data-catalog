#!/usr/bin/env python3
"""Assemble the single-file app: shell + snapshot + scripts + analyses.

    python3 build/build.py
"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def rd(p): return open(os.path.join(ROOT, p), encoding="utf-8").read()
def main():
    snap = rd("data/snapshot.json")
    shell = rd("build/shell.html")
    parts = [rd("build/core.js"), rd("build/ex.js"), rd("build/screens1.js"), rd("build/screens2.js")]
    screens3 = rd("build/screens3.js")
    anadir = os.path.join(ROOT, "build", "ana")
    files = sorted(f for f in os.listdir(anadir) if f.endswith(".js"))
    anajs = "\n".join(open(os.path.join(anadir, f), encoding="utf-8").read() for f in files)
    assert "/*__ANALYSES__*/" in screens3
    parts.append(screens3.replace("/*__ANALYSES__*/", anajs))
    appjs = "\n".join(parts)
    html = shell.replace("/*__DATA__*/", snap).replace("/*__APPJS__*/", appjs)
    out = os.path.join(ROOT, "app", "CAPMAS-Catalog.html")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w", encoding="utf-8").write(html)
    print("analysis files:", len(files))
    print("app:", os.path.getsize(out), "bytes")
if __name__ == "__main__":
    main()
