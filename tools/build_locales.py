"""Regenerate pt.html from index.html and the reviewed PT-PT translation map.

Run with Python 3 (standard library only). Serving the site needs no build step.
Only text and accessibility/metadata attributes are translated; markup and IDs
are shared with the English source. Code, URLs and product names stay intact.
"""
from pathlib import Path
import html
import json
import re

ROOT = Path(__file__).resolve().parents[1]
translations = json.loads((ROOT / 'locales/pt-PT.json').read_text(encoding='utf-8'))
used = set()

def translate(value):
    key = ' '.join(html.unescape(value).split())
    if key not in translations:
        return value
    used.add(key)
    leading = re.match(r'^\s*', value).group()
    trailing = re.search(r'\s*$', value).group()
    return leading + html.escape(translations[key], quote=False) + trailing

source = (ROOT / 'index.html').read_text(encoding='utf-8')
# Protect executable and structured data scripts from text replacement.
scripts = []
def protect(match):
    scripts.append(match.group())
    return f'<!-- SCRIPT_{len(scripts) - 1} -->'

result = re.sub(r'<script\b[^>]*>.*?</script>', protect, source, flags=re.S)
result = re.sub(r'>([^<>]+)<', lambda m: '>' + translate(m[1]) + '<', result)
result = re.sub(r'\b(aria-label|placeholder|content)="([^"]*)"',
                lambda m: m[1] + '="' + translate(m[2]).replace('"', '&quot;') + '"', result)
for i, script in enumerate(scripts):
    if 'application/ld+json' in script:
        script = script.replace('"jobTitle": "Data Engineer"', '"jobTitle": "Engenheiro de Dados"')
        script = script.replace('"addressLocality": "Lisbon"', '"addressLocality": "Lisboa"')
        script = script.replace('"url": "https://andrefbm.github.io"', '"url": "https://andrefbm.github.io/pt.html"')
    result = result.replace(f'<!-- SCRIPT_{i} -->', script)
result = result.replace('<html lang="en">', '<html lang="pt-PT">')
result = result.replace('data-language="en" aria-current="page"', 'data-language="en"')
result = result.replace('data-language="pt-PT" aria-label=', 'data-language="pt-PT" aria-current="page" aria-label=')
result = result.replace('property="og:locale" content="en_GB"', 'property="og:locale" content="pt_PT"')
result = result.replace('property="og:locale:alternate" content="pt_PT"', 'property="og:locale:alternate" content="en_GB"')
result = result.replace('property="og:url" content="https://andrefbm.github.io"', 'property="og:url" content="https://andrefbm.github.io/pt.html"')
result = result.replace('content="https://andrefbm.github.io/assets/og-card.png"', 'content="https://andrefbm.github.io/assets/og-card-pt.png"')
result = result.replace('rel="canonical" href="https://andrefbm.github.io/"', 'rel="canonical" href="https://andrefbm.github.io/pt.html"')
result = result.replace('href="assets/Andre_Monteiro_CV.pdf"', 'href="assets/Andre_Monteiro_CV_PT.pdf"')
(ROOT / 'pt.html').write_text(result, encoding='utf-8')
unused = sorted(set(translations) - used)
if unused:
    raise SystemExit('Unused translations (check whether English content changed): ' + repr(unused))
print(f'Generated pt.html with {len(used)} reviewed translations.')
