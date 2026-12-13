#!/usr/bin/env python3
"""Rule 22 (ops/design-rules.md): real customer reviews and trust numbers high on the page.

Usage: python3 ops/scripts/review_check.py <site-folder> [<site-folder> ...]
Checks <site-folder>/index.html:
  - a trust band (id/class with guven|trust|stats|rakam) is the 1st or 2nd <section>;
  - a review section (id/class with yorum|review|testimonial|referans) exists, starts in the
    top half of the page's <section>s, and names its source (Google / Yandex);
  - no <img> inside the review section (no stock faces; use initials).
If the business has no reviews to show, put the comment <!-- yorumlar: işletmeye sorulacak -->
in index.html: the review section is then skipped (WARN), the trust band is still required.
Exits 1 on any FAIL.
"""
import pathlib, re, sys

SECTION = re.compile(r'<section\b([^>]*)>', re.I)
TRUST = re.compile(r'\b(?:id|class)="[^"]*(?:guven|güven|trust|stats|rakam)', re.I)
REVIEW = re.compile(r'\b(?:id|class)="[^"]*(?:yorum|review|testimonial|referans)', re.I)
SOURCE = re.compile(r'google|yandex', re.I)
OPT_OUT = re.compile(r'<!--\s*yorumlar:\s*işletmeye sorulacak\s*-->', re.I)

def sections(html: str) -> list[tuple[str, str]]:
    marks = list(SECTION.finditer(html))
    out = []
    for i, m in enumerate(marks):
        end = marks[i + 1].start() if i + 1 < len(marks) else len(html)
        out.append((m.group(1), html[m.start():end]))
    return out

def check(site: pathlib.Path) -> tuple[list[str], list[str]]:
    fails, warns = [], []
    page = site / 'index.html'
    if not page.exists():
        return [f'{site}: index.html missing'], warns
    html = page.read_text(errors='ignore')
    secs = sections(html)
    if not secs:
        return [f'{page}: no <section> elements; build the page from sections'], warns
    trust = [i for i, (attrs, _) in enumerate(secs) if TRUST.search(f'<x {attrs}>')]
    if not trust:
        fails.append(f'{page}: no trust band (id="guven"): real rating, review count, years open under the hero (rule 22)')
    elif trust[0] > 1:
        fails.append(f'{page}: trust band is section {trust[0] + 1}; it must sit right under the hero (rule 22)')
    review = [i for i, (attrs, _) in enumerate(secs) if REVIEW.search(f'<x {attrs}>')]
    if not review:
        if OPT_OUT.search(html):
            warns.append(f'{page}: no review section, marked "işletmeye sorulacak"; ask the business for its reviews (rule 22)')
        else:
            fails.append(f'{page}: no review section (id="yorumlar") and no "yorumlar: işletmeye sorulacak" note (rule 22)')
        return fails, warns
    i = review[0]
    half = (len(secs) + 1) // 2
    if i >= half:
        fails.append(f'{page}: review section is section {i + 1} of {len(secs)}; move it into the top half (rule 22)')
    body = secs[i][1]
    if not SOURCE.search(body):
        fails.append(f'{page}: review section names no source; write "Google" or "Yandex" on the cards (rule 22)')
    if re.search(r'<img\b', body, re.I):
        fails.append(f'{page}: <img> inside the review section; no stock faces, use initials (rule 22)')
    return fails, warns

def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__.strip()); return 2
    bad = False
    for arg in sys.argv[1:]:
        fails, warns = check(pathlib.Path(arg))
        for w in warns:
            print('WARN', w)
        for f in fails:
            print('FAIL', f)
        if fails:
            bad = True
        else:
            print('PASS', arg)
    return 1 if bad else 0

if __name__ == '__main__':
    sys.exit(main())
