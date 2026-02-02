export const languages: Record<'fa' | 'en', string> = {
  fa: 'فارسی',
  en: 'English',
};

export const rtlLanguages = ['fa'];
export const defaultLanguage = 'fa';
export const latinUnits = ['%', '°C', ''];

/**
 * Determines the text direction (left-to-right or right-to-left) based on the language.
 * @param {string} language - The language code.
 * @returns {string} The text direction ("ltr" for left-to-right or "rtl" for right-to-left).
 */
export function getLanguageDirection(language: string): 'ltr' | 'rtl' {
  return rtlLanguages.includes(language.toLowerCase()) ? 'rtl' : 'ltr';
}
