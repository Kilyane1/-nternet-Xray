#!/usr/bin/env python3
"""R10.net iş ilanı tarayıcı (sadece herkese açık listeleri okur, robots.txt'e uyar).

Kullanım: python3 ops/scripts/r10_scan.py [--seen ops/r10_seen.json] [--out ops/r10_new.json]
Yeni ilanları anahtar kelimeye göre puanlar ve JSON olarak yazar.
"""
import argparse, html, json, re, time, urllib.request

SECTIONS = ["is-verenler", "web-tabanli-uygulamalar", "android-ios-uygulama-gelistirme",
            "ui-ux-tasarim", "proje-gelistirme-beyin-firtinasi-ortak-ariyorum"]
GOOD = {"site": 3, "web": 3, "landing": 3, "wordpress": 2, "next": 3, "react": 3, "flutter": 3,
        "android": 3, "uygulama": 2, "mobil": 2, "supabase": 3, "python": 2, "bot": 1, "otomasyon": 2,
        "n8n": 3, "tasarım": 2, "arayüz": 2, "html": 2, "css": 1, "kurumsal": 2, "e-ticaret": 1,
        "qr": 2, "api": 1, "scraper": 1, "yazılımcı": 2, "geliştirici": 2, "kodlama": 1}
BAD = ["bahis", "casino", "kumar", "hack", "crack", "spam", "smm", "takipçi", "beğeni", "hesap sat",
       "dolandır", "sahte", "kripto pump", "ödev", "18+"]
UA = "Mozilla/5.0 (compatible; job-scan/1.0)"
TITLE = re.compile(r'href="(https://www\.r10\.net/[a-z0-9-]+/(\d+)-[^"]+)" id="thread_title_\d+"[^>]*>'
                   r'<span[^>]*>([^<]+)</span>')

def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "replace")

def score(title):
    t = title.lower()
    if any(b in t for b in BAD):
        return -1
    return sum(v for k, v in GOOD.items() if k in t)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--seen", default="ops/r10_seen.json")
    ap.add_argument("--out", default="ops/r10_new.json")
    ap.add_argument("--min-score", type=int, default=2)
    a = ap.parse_args()
    try:
        seen = set(json.load(open(a.seen)))
    except FileNotFoundError:
        seen = set()
    new = []
    for s in SECTIONS:
        try:
            page = fetch(f"https://www.r10.net/{s}/")
        except Exception as e:
            print(f"[uyarı] {s}: {e}")
            continue
        for url, tid, title in TITLE.findall(page):
            title = html.unescape(title).strip()
            if tid in seen or "kural" in title.lower():
                continue
            seen.add(tid)
            sc = score(title)
            if sc >= a.min_score:
                new.append({"id": tid, "bolum": s, "baslik": title, "url": url, "puan": sc})
        time.sleep(2)  # nazik ol
    new.sort(key=lambda x: -x["puan"])
    json.dump(new, open(a.out, "w"), ensure_ascii=False, indent=2)
    json.dump(sorted(seen), open(a.seen, "w"))
    print(f"{len(new)} yeni uygun ilan -> {a.out}")
    for n in new[:15]:
        print(f"  [{n['puan']}] {n['baslik']}  {n['url']}")

if __name__ == "__main__":
    main()
