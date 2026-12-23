// ════════════════════════════════════════════════════════════════
// André Monteiro — site interactions
// ════════════════════════════════════════════════════════════════
const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
const EMAIL = 'andrefbmonteiro@gmail.com';
const CV_URL = window.siteLanguage?.locale === 'pt-PT' ? 'assets/Andre_Monteiro_CV_PT.pdf' : 'assets/Andre_Monteiro_CV.pdf';
const t = window.siteLanguage?.t || ((text) => text);

const store = {
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } },
};

// ─── Year + keyboard hints ──────────────────────────────────────
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
document.querySelectorAll('[data-kbd]').forEach((el) => { el.textContent = isMac ? '⌘K' : 'Ctrl K'; });

// ─── Theme ──────────────────────────────────────────────────────
const themeBtn = document.querySelector('[data-theme-toggle]');
const themeMeta = document.querySelector('[data-theme-color]');

const applyTheme = (theme) => {
  root.setAttribute('data-theme', theme);
  const dark = theme === 'dark';
  if (themeBtn) {
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.setAttribute('aria-label', t(dark ? 'Switch to light mode' : 'Switch to dark mode'));
  }
  if (themeMeta) themeMeta.setAttribute('content', dark ? '#282C20' : '#E8E5D8');
};

const currentTheme = () => (root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
const toggleTheme = () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  store.set('am-theme-v2', next);
};

applyTheme(currentTheme());
themeBtn?.addEventListener('click', toggleTheme);

// ─── Header state + progress ────────────────────────────────────
const header = document.querySelector('[data-header]');
const progress = document.querySelector('[data-progress]');
let scrollTick = false;

const onScroll = () => {
  scrollTick = false;
  const y = window.scrollY;
  header?.classList.toggle('is-scrolled', y > 24);
  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
  }
};
window.addEventListener('scroll', () => {
  if (!scrollTick) { scrollTick = true; requestAnimationFrame(onScroll); }
}, { passive: true });
onScroll();

// ─── Active nav link ────────────────────────────────────────────
const navLinks = [...document.querySelectorAll('[data-nav]')];
if (navLinks.length && 'IntersectionObserver' in window) {
  const byId = new Map(navLinks.map((a) => [a.getAttribute('href').slice(1), a]));
  const navIO = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      navLinks.forEach((a) => a.removeAttribute('aria-current'));
      byId.get(e.target.id)?.setAttribute('aria-current', 'true');
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  byId.forEach((_, id) => { const s = document.getElementById(id); if (s) navIO.observe(s); });
}

// ─── Scroll reveal ──────────────────────────────────────────────
const revealEls = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window) {
  const ro = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        ro.unobserve(e.target);
      }
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach((el) => ro.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// ─── Counters ───────────────────────────────────────────────────
const counters = document.querySelectorAll('[data-counter]');
if (counters.length && !reduced && 'IntersectionObserver' in window) {
  const co = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target;
      const target = parseInt(el.dataset.counter, 10);
      const t0 = performance.now();
      const dur = 1400;
      const tick = (now) => {
        const p = Math.min((now - t0) / dur, 1);
        el.textContent = String(Math.round((1 - (1 - p) ** 4) * target));
        if (p < 1) requestAnimationFrame(tick);
      };
      el.textContent = '0';
      requestAnimationFrame(tick);
      co.unobserve(el);
    }
  }, { threshold: 0.6 });
  counters.forEach((el) => co.observe(el));
}

// ─── Copy email ─────────────────────────────────────────────────
const copyEmail = async (labelEl) => {
  let ok = false;
  try {
    await navigator.clipboard.writeText(EMAIL);
    ok = true;
  } catch { /* clipboard blocked */ }
  if (labelEl) {
    const original = labelEl.dataset.original || labelEl.textContent;
    labelEl.dataset.original = original;
    labelEl.textContent = t(ok ? 'copied ✓' : 'select & copy');
    setTimeout(() => { labelEl.textContent = original; }, 1800);
  }
  if (ok) toast(t('Email copied to clipboard'));
  return ok;
};

document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', () => copyEmail(btn.querySelector('[data-copy-label]')));
});

// tiny toast
let toastEl;
function toast(msg) {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.setAttribute('role', 'status');
    toastEl.style.cssText = [
      'position:fixed', 'left:50%', 'bottom:24px', 'z-index:95', 'transform:translateX(-50%) translateY(20px)',
      'padding:10px 18px', 'border:2px solid var(--line)', 'border-radius:999px', 'background:var(--surface)',
      'color:var(--text)', 'font:600 0.92rem var(--f-sans)', 'box-shadow:0 6px 24px #0002',
      'opacity:0', 'transition:opacity .2s ease, transform .25s cubic-bezier(.2,.85,.2,1)', 'pointer-events:none',
    ].join(';');
    document.body.append(toastEl);
  }
  toastEl.textContent = msg;
  requestAnimationFrame(() => {
    toastEl.style.opacity = '1';
    toastEl.style.transform = 'translateX(-50%) translateY(0)';
  });
  clearTimeout(toastEl._t);
  toastEl._t = setTimeout(() => {
    toastEl.style.opacity = '0';
    toastEl.style.transform = 'translateX(-50%) translateY(20px)';
  }, 2000);
}

// ─── Data rain (easter egg) ─────────────────────────────────────
function rain() {
  if (reduced) { toast(t('Rain skipped: reduced motion is on')); return; }
  const glyphs = ['SELECT *', '{ }', '✓ 200 OK', 'JOIN', '→ S3', 'NULL', 'async', '✺', 'pytest ✓', 'UPSERT', '[ ]', 'ETL', '∑'];
  const layer = document.createElement('div');
  layer.className = 'rain';
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 54; i++) {
    const s = document.createElement('span');
    s.textContent = glyphs[i % glyphs.length];
    s.dataset.c = ['v', 'c', 'i'][i % 3];
    s.style.left = `${Math.random() * 96}vw`;
    s.style.animationDelay = `${Math.random() * 1.6}s`;
    s.style.animationDuration = `${2.2 + Math.random() * 2}s`;
    s.style.setProperty('--r', `${Math.random() * 120 - 60}deg`);
    layer.append(s);
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 6000);
}

// ─── Command palette ────────────────────────────────────────────
const palette = document.querySelector('[data-palette]');
const pInput = document.querySelector('[data-palette-input]');
const pList = document.querySelector('[data-palette-list]');

const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
const openUrl = (url) => window.open(url, '_blank', 'noopener');

const actions = [
  { label: 'Selected work', icon: '◆', hint: 'section', keys: 'projects portfolio', run: () => goTo('work') },
  { label: 'How I work', icon: '✦', hint: 'section', keys: 'approach process spec', run: () => goTo('approach') },
  { label: 'Experience', icon: '⎇', hint: 'section', keys: 'career git log jobs', run: () => goTo('experience') },
  { label: 'Stack', icon: '≡', hint: 'section', keys: 'skills tools', run: () => goTo('stack') },
  { label: 'Contact', icon: '@', hint: 'section', keys: 'hire talk', run: () => goTo('contact') },
  { label: 'Copy email address', icon: '⧉', hint: EMAIL, keys: 'mail clipboard', run: () => copyEmail() },
  { label: 'Download CV', icon: '↓', hint: 'pdf', keys: 'resume curriculum', run: () => openUrl(CV_URL) },
  { label: 'Toggle dark mode', icon: '◐', hint: 'theme', keys: 'light dark theme', run: toggleTheme },
  { label: 'Open GitHub', icon: '↗', hint: 'AndreFBM', keys: 'code repos', run: () => openUrl('https://github.com/AndreFBM') },
  { label: 'Open LinkedIn', icon: '↗', hint: 'andrefbmonteiro', keys: 'profile', run: () => openUrl('https://www.linkedin.com/in/andrefbmonteiro') },
  { label: 'Make it rain data', icon: '✺', hint: 'surprise', keys: 'rain fun easter egg party chuva', run: rain },
  { label: 'Back to top', icon: '↑', hint: 'top', keys: 'home start', run: () => goTo('top') },
].map((action) => ({ ...action, label: t(action.label), hint: t(action.hint) }));

let filtered = actions;
let active = 0;

const normalizeSearch = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const renderPalette = () => {
  const q = normalizeSearch(pInput.value.trim());
  filtered = q
    ? actions.filter((a) => normalizeSearch(`${a.label} ${a.keys} ${a.hint}`).includes(q))
    : actions;
  active = Math.min(active, Math.max(filtered.length - 1, 0));
  pList.innerHTML = '';
  if (!filtered.length) {
    const li = document.createElement('li');
    li.className = 'palette-empty';
    li.textContent = `${t('No commands match')} “${pInput.value.trim()}”.`;
    pList.append(li);
    pInput.removeAttribute('aria-activedescendant');
    return;
  }
  filtered.forEach((a, i) => {
    const li = document.createElement('li');
    li.className = 'palette-item';
    li.id = `pi-${i}`;
    li.setAttribute('role', 'option');
    li.setAttribute('aria-selected', String(i === active));
    const icon = document.createElement('span');
    icon.className = 'pi-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = a.icon;
    const label = document.createElement('span');
    label.textContent = a.label;
    const hint = document.createElement('span');
    hint.className = 'pi-hint';
    hint.textContent = a.hint;
    li.append(icon, label, hint);
    li.addEventListener('pointermove', () => { if (active !== i) { active = i; syncActive(); } });
    li.addEventListener('click', () => runAction(i));
    pList.append(li);
  });
  syncActive();
};

const syncActive = () => {
  [...pList.children].forEach((li, i) => li.setAttribute && li.setAttribute('aria-selected', String(i === active)));
  const el = document.getElementById(`pi-${active}`);
  if (el) {
    pInput.setAttribute('aria-activedescendant', el.id);
    el.scrollIntoView({ block: 'nearest' });
  }
};

const openPalette = () => {
  if (!palette || palette.open) return;
  pInput.value = '';
  active = 0;
  renderPalette();
  if (typeof palette.showModal === 'function') palette.showModal();
  else palette.setAttribute('open', '');
  pInput.focus();
};

const closePalette = () => {
  if (!palette?.open) return;
  if (typeof palette.close === 'function') palette.close();
  else palette.removeAttribute('open');
};

const runAction = (i) => {
  const a = filtered[i];
  if (!a) return;
  closePalette();
  a.run();
};

if (palette && pInput && pList) {
  document.querySelectorAll('[data-palette-open]').forEach((b) => b.addEventListener('click', openPalette));
  pInput.addEventListener('input', () => { active = 0; renderPalette(); });
  pInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); active = (active + 1) % Math.max(filtered.length, 1); syncActive(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); active = (active - 1 + filtered.length) % Math.max(filtered.length, 1); syncActive(); }
    else if (e.key === 'Enter') { e.preventDefault(); runAction(active); }
  });
  palette.addEventListener('click', (e) => { if (e.target === palette) closePalette(); });

  document.addEventListener('keydown', (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '') || document.activeElement?.isContentEditable;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (palette.open) closePalette(); else openPalette();
    } else if (e.key === '/' && !typing && !palette.open) {
      e.preventDefault();
      openPalette();
    }
  });
}

// Mobile navigation: keep anchors available when JavaScript is disabled.
const menuToggle = document.querySelector('[data-menu-toggle]');
const navigation = document.querySelector('.nav-links');
const closeMenu = () => {
  menuToggle?.setAttribute('aria-expanded', 'false');
  navigation?.classList.remove('is-open');
};
menuToggle?.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  navigation?.classList.toggle('is-open', open);
});
navigation?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuToggle.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.nav')) closeMenu();
});
document.querySelector('[data-palette-close]')?.addEventListener('click', closePalette);

// One build note at a time; native details keep this usable without JavaScript.
const buildNotes = [...document.querySelectorAll('.build-note')];
buildNotes.forEach((note) => {
  note.addEventListener('toggle', () => {
    if (!note.open) return;
    buildNotes.forEach((other) => { if (other !== note) other.open = false; });
  });
});
