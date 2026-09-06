/**
 * Language Switcher for Legal Awareness Platform Web Pages
 * Supports ?lang=en / ?lang=ar URL query parameter & localStorage persistence
 */
(function () {
  const STORAGE_KEY = 'legal_platform_lang';

  // Determine initial language
  function getInitialLang() {
    const urlParams = new URLSearchParams(window.location.search);
    const langParam = urlParams.get('lang');
    if (langParam === 'en' || langParam === 'ar') {
      return langParam;
    }
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'ar') {
      return stored;
    }
    return 'ar'; // Default Arabic
  }

  // Apply language to DOM
  function applyLanguage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar' ? 'rtl' : 'ltr');
    localStorage.setItem(STORAGE_KEY, lang);

    // Update switcher buttons text
    const btns = document.querySelectorAll('.lang-switch-btn, .floating-lang-btn, .footer-lang-btn');
    btns.forEach(btn => {
      if (lang === 'ar') {
        btn.innerHTML = '<span class="globe-icon">🌐</span> <span>English</span>';
        btn.setAttribute('aria-label', 'Switch to English');
        btn.setAttribute('title', 'Switch to English');
      } else {
        btn.innerHTML = '<span class="globe-icon">🌐</span> <span>العربية</span>';
        btn.setAttribute('aria-label', 'التبديل إلى اللغة العربية');
        btn.setAttribute('title', 'التبديل إلى اللغة العربية');
      }
    });

    // Update document title if bilingual titles exist
    const arTitle = document.querySelector('title[data-lang="ar"]');
    const enTitle = document.querySelector('title[data-lang="en"]');
    if (lang === 'ar' && arTitle) {
      document.title = arTitle.textContent;
    } else if (lang === 'en' && enTitle) {
      document.title = enTitle.textContent;
    }
  }

  // Toggle between ar and en
  window.toggleLanguage = function () {
    const current = document.documentElement.lang === 'en' ? 'en' : 'ar';
    const next = current === 'ar' ? 'en' : 'ar';
    applyLanguage(next);

    // Optional: update URL query parameter without full reload
    try {
      const url = new URL(window.location);
      url.searchParams.set('lang', next);
      window.history.replaceState({}, '', url);
    } catch (_) {}
  };

  // Run on DOM ready
  const initial = getInitialLang();
  applyLanguage(initial);

  document.addEventListener('DOMContentLoaded', function () {
    applyLanguage(document.documentElement.lang || initial);
  });
})();
