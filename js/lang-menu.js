(function() {
  const btn = document.getElementById('lang-btn');
  const menu = document.getElementById('lang-menu');
  const current = document.getElementById('lang-current');
  if (!btn) return;

  btn.addEventListener('click', function(e) {
    e.stopPropagation();
    menu.classList.toggle('hidden');
  });
  document.addEventListener('click', function() {
    menu.classList.add('hidden');
  });

  function setGoogleTranslateLanguage(lang, attempts) {
    attempts = attempts || 0;
    const combo = document.querySelector('select.goog-te-combo');
    if (combo) {
      combo.value = lang;
      combo.dispatchEvent(new Event('change'));
    } else if (attempts < 20) {
      setTimeout(function() { setGoogleTranslateLanguage(lang, attempts + 1); }, 300);
    }
  }

  function resetToOriginalLanguage() {
    const hostname = window.location.hostname;
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=' + hostname + ';';
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.' + hostname + ';';
    window.location.reload();
  }

  document.querySelectorAll('.lang-option').forEach(function(option) {
    option.addEventListener('click', function() {
      const lang = option.getAttribute('data-lang');
      menu.classList.add('hidden');
      if (lang === 'es') {
        resetToOriginalLanguage();
      } else {
        current.textContent = lang.split('-')[0].toUpperCase();
        setGoogleTranslateLanguage(lang);
      }
    });
  });
})();
