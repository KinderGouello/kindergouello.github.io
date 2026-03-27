export type Language = 'en' | 'fr';

export function getLanguageFromUrl(url: URL): Language {
  const path = url.pathname;
  if (path.startsWith('/fr')) return 'fr';
  return 'en';
}

export function getAlternateLanguage(lang: Language): Language {
  return lang === 'en' ? 'fr' : 'en';
}

export function translatePath(path: string, targetLang: Language): string {
  const currentLang = path.startsWith('/fr') ? 'fr' : 'en';
  if (currentLang === targetLang) return path;

  if (currentLang === 'en') {
    return path.replace(/^\/en/, '/fr');
  } else {
    return path.replace(/^\/fr/, '/en');
  }
}

export async function getTranslations(lang: Language, namespace: string) {
  const translations = await import(`../data/${lang}/${namespace}.ts`);
  return translations[namespace] || translations.default;
}
