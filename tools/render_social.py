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
          .site-header,.hero-actions,.section,.footer,.progress{display:none!important}
          .hero{padding:0;height:630px;display:grid;align-items:center}.wrap{width:1080px}
          .hero h1{font-size:122px}.hero-role{font-size:28px;margin-top:38px}
          .hero-lede{font-size:19px;max-width:520px}.note-link{display:none}
          .hero-grid{gap:60px;grid-template-columns:1.2fr .9fr}
        ''')
        page.screenshot(path=str(ROOT / 'assets' / image))
        page.close()
    browser.close()
print('Regenerated both social images at 1200 x 630.')
