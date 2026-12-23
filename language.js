// Static English/PT-PT pages share these small interaction translations.
// Explicit links win over the saved preference; storage is optional.
(() => {
  const root = document.documentElement;
  const query = new URLSearchParams(location.search).get('lang');
  const requested = query === 'pt' || query === 'pt-PT' ? 'pt-PT' : query === 'en' ? 'en' : null;
  let saved = null;
  try { saved = localStorage.getItem('am-language'); } catch { /* private browsing */ }
  const is404 = root.dataset.page === 'not-found';
  const pageLocale = root.lang === 'pt-PT' ? 'pt-PT' : 'en';
  const locale = is404 ? (requested || (saved === 'pt-PT' ? saved : 'en')) : pageLocale;

  if (!is404 && pageLocale === 'en' && requested !== 'en' && (requested === 'pt-PT' || saved === 'pt-PT')) {
    const target = new URL('pt.html', location.href);
    target.hash = location.hash;
    location.replace(target.href);
    return;
  } else if (!is404 && pageLocale === 'pt-PT' && requested === 'en') {
    const target = new URL('index.html?lang=en', location.href);
    target.hash = location.hash;
    location.replace(target.href);
    return;
  }
  try { localStorage.setItem('am-language', locale); } catch { /* storage unavailable */ }

  const portuguese = {
    'Switch to light mode': 'Ativar modo claro',
    'Switch to dark mode': 'Ativar modo escuro',
    'copied ✓': 'copiado ✓',
    'select & copy': 'seleciona e copia',
    'click to copy': 'clica para copiar',
    'Email copied to clipboard': 'Endereço de email copiado',
    'Rain skipped: reduced motion is on': 'Animação desativada: a redução de movimento está ativa',
    'Selected work': 'Projetos em destaque',
    'How I work': 'Como trabalho',
    'Experience': 'Experiência',
    'Stack': 'Tecnologias',
    'Contact': 'Contactos',
    'Copy email address': 'Copiar endereço de email',
    'Download CV': 'Descarregar CV',
    'Toggle dark mode': 'Alternar modo claro / escuro',
    'Open GitHub': 'Abrir GitHub',
    'Open LinkedIn': 'Abrir LinkedIn',
    'Make it rain data': 'Fazer chover dados',
    'Back to top': 'Voltar ao início',
    'section': 'secção',
    'theme': 'tema',
    'surprise': 'surpresa',
    'top': 'início',
    'No commands match': 'Nenhum comando corresponde a',
    'Language': 'Idioma'
  };
  const t = (text) => locale === 'pt-PT' ? (portuguese[text] || text) : text;
  window.siteLanguage = Object.freeze({ locale, t });

  // The last section that starts above the middle of the screen; empty at the top.
  const visibleSection = () => {
    const started = [...document.querySelectorAll('main > section[id]')]
      .filter((section) => section.getBoundingClientRect().top <= window.innerHeight / 2);
    const id = started.at(-1)?.id;
    return id && id !== 'top' ? id : '';
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-language]').forEach((link) => {
      if (link.dataset.language === locale) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
      link.addEventListener('click', () => {
        try { localStorage.setItem('am-language', link.dataset.language); } catch { /* storage unavailable */ }
        // Keep the visible section when switching to the other static page.
        if (!is404) link.hash = visibleSection();
      });
    });
    if (!is404) return;
    root.lang = locale;
    document.querySelector('.language-switch')?.setAttribute('aria-label', t('Language'));
    if (locale === 'pt-PT') {
      document.title = 'Página não encontrada — André Monteiro';
      document.querySelector('.label').textContent = 'ANDRÉ MONTEIRO / 404';
      document.querySelector('h2').innerHTML = 'Esta página <em>não existe.</em>';
      document.querySelector('.copy').textContent = 'A ligação pode estar desatualizada. Na página inicial encontras os meus projetos e contactos.';
      document.querySelector('[data-home]').innerHTML = 'Voltar ao início <span aria-hidden="true">↗</span>';
      document.querySelector('[data-home]').href = '/pt.html';
    }
  });
})();
