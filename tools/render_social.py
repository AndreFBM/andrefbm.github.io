"""Optional: regenerate EN/PT share images using Python Playwright/Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
with sync_playwright() as p:
    browser = p.chromium.launch()
    for filename, image in [('index.html','og-card.png'),('pt.html','og-card-pt.png')]:
        page = browser.new_page(viewport={'width':1200,'height':630}, reduced_motion='reduce')
        page.goto((ROOT / filename).as_uri())
        page.evaluate('document.fonts.ready')
        page.evaluate("document.documentElement.dataset.theme='light'")
        page.add_style_tag(content='''
          .site-header,.hero-bottom,.hero-actions,.section,.footer,.hero-postscript{display:none!important}
          .hero{padding:0}.wrap{width:1090px}.hero-eyebrow{padding-top:27px}
          .hero-grid{padding:45px 0 0;gap:65px;grid-template-columns:1.15fr 1fr}
          .hero h1,html[lang=pt-PT] .hero h1{font-size:128px}.hero-role{font-size:13px;margin-top:27px}
          .hero-lede{font-size:14px;max-width:440px;margin-top:17px}
          .notebook{margin-top:5px;transform:rotate(1deg)}.notebook-heading{padding-top:18px}
          .notebook-heading h2{font-size:31px}.notebook-intro{font-size:10px;margin-bottom:16px}
          .build-note summary{padding:14px 22px;font-size:12px}.note-content{padding:0 22px 18px}
          .note-question{font-size:18px;line-height:1.3;margin-bottom:9px}.note-answer{font-size:11px}
          .note-route{margin:14px 0;font-size:8px}.note-evidence{padding:12px 0;margin-bottom:0}
          .note-link,.notebook-footer{display:none}.build-note:not([open]) summary{padding-block:12px}
        ''')
        page.screenshot(path=str(ROOT / 'assets' / image))
        page.close()
    browser.close()
print('Regenerated both social images at 1200 x 630.')
