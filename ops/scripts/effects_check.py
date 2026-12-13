#!/usr/bin/env python3
"""Rule 23 (ops/design-rules.md): tasteful effects and a confident, not loud, palette.

Usage: python3 ops/scripts/effects_check.py <site-folder> [<site-folder> ...]
Checks <site-folder>/index.html:
  - scroll reveals are marked (data-reveal) and the page has a prefers-reduced-motion: reduce rule;
  - trust-band counters (data-count), if any, already hold their final value as text;
  - no long or endless motion in the page's own styles (animation over 700 ms or infinite);
  - colour: at least one saturated accent in the page's own <style>, and no more than 4 saturated colours.
Exits 1 on any FAIL.
"""
import pathlib, re, sys

HEX = re.compile(r'#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b')
STYLE = re.compile(r'<style[^>]*>(.*?)</style>', re.S | re.I)
DURATION = re.compile(r'animation\s*:[^;]*?(\d+(?:\.\d+)?)(ms|s)\b[^;]*;', re.I)

def chroma(h: str) -> int:
    if len(h) == 3:
        h = ''.join(c * 2 for c in h)
    rgb = [int(h[i:i + 2], 16) for i in (0, 2, 4)]
    return max(rgb) - min(rgb)

def check(site: pathlib.Path) -> list[str]:
    page = site / 'index.html'
    if not page.exists():
        return [f'{site}: index.html missing']
    html = page.read_text(errors='ignore')
    css = '\n'.join(STYLE.findall(html))
    fails = []
    if 'data-reveal' not in html:
        fails.append(f'{page}: no scroll reveal (data-reveal) on headings, cards or photos (rule 23)')
    if not re.search(r'prefers-reduced-motion\s*:\s*reduce', css):
        fails.append(f'{page}: no prefers-reduced-motion: reduce rule in the page styles (rule 23)')
    for m in re.finditer(r'<[^>]*\bdata-count="([^"]+)"[^>]*>([^<]*)<', html):
        if m.group(1).strip() not in m.group(2):
            fails.append(f'{page}: counter data-count="{m.group(1)}" does not show its final value in the HTML (rule 23)')
    if re.search(r'animation[^;]*\binfinite\b', css):
        fails.append(f'{page}: endless animation in the page styles; no looping motion (rule 23)')
    for m in DURATION.finditer(css):
        ms = float(m.group(1)) * (1000 if m.group(2).lower() == 's' else 1)
        if ms > 700 and 'hero' not in css[max(0, m.start() - 200):m.start()]:
            fails.append(f'{page}: animation of {int(ms)} ms; keep effects at 700 ms or less (rule 23)')
    loud = sorted({h.lower() for h in HEX.findall(css) if chroma(h) >= 90})
    if not loud:
        fails.append(f'{page}: no saturated accent colour in the page styles; the palette is too muted (rule 23)')
    elif len(loud) > 4:
        fails.append(f'{page}: {len(loud)} saturated colours ({", ".join("#" + h for h in loud)}); keep to 4 or fewer (rule 23)')
    return fails

def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__.strip()); return 2
    bad = False
    for arg in sys.argv[1:]:
        fails = check(pathlib.Path(arg))
        for f in fails:
            print('FAIL', f)
        if fails:
            bad = True
        else:
            print('PASS', arg)
    return 1 if bad else 0

if __name__ == '__main__':
    sys.exit(main())
