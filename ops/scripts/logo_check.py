#!/usr/bin/env python3
"""Rule 21 (ops/design-rules.md): no kit marks or plain-shape emblems in a demo site.

Usage: python3 ops/scripts/logo_check.py <site-folder> [<site-folder> ...]
Exits 1 if any HTML page in the folder still uses the taste-skill dealt mark
(class="mark", data-mark=, mark--initial) or if favicon.svg is a plain letter box.
"""
import pathlib, re, sys

KIT = re.compile(r'class="mark[\s"]|data-mark=|mark--initial')
LETTER_FAVICON = re.compile(r'<text\b', re.I)

def check(site: pathlib.Path) -> list[str]:
    problems = []
    for page in sorted(site.rglob('*.html')):
        if '.taste-skill' in page.parts or 'moments' in page.parts:
            continue
        for n, line in enumerate(page.read_text(errors='ignore').splitlines(), 1):
            if KIT.search(line):
                problems.append(f'{page}:{n}: kit mark (taste-skill data-mark / mark--initial); draw an own emblem (rule 21)')
    fav = site / 'favicon.svg'
    if not fav.exists():
        problems.append(f'{site}: favicon.svg missing; it must be the emblem (rule 21)')
    elif LETTER_FAVICON.search(fav.read_text(errors='ignore')):
        problems.append(f'{fav}: letter-in-a-box favicon; use the emblem (rule 21)')
    return problems

def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__.strip()); return 2
    all_problems = []
    for arg in sys.argv[1:]:
        all_problems += check(pathlib.Path(arg))
    for p in all_problems:
        print('FAIL', p)
    if not all_problems:
        print('PASS: no kit marks, favicon is not a letter box')
    return 1 if all_problems else 0

if __name__ == '__main__':
    sys.exit(main())
