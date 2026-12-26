function googleTranslateElementInit() {
  new google.translate.TranslateElement({
    pageLanguage: 'es',
    includedLanguages: 'en,pt,fr,it,de,zh-CN',
    autoDisplay: false
  }, 'google_translate_element');
}
