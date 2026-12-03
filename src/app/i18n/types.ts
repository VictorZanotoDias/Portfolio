export type Lang = 'pt' | 'en';

export interface Localized {
  pt: string;
  en: string;
}

// Helper for text that is identical in both languages (e.g. 'Python')
export const both = (text: string): Localized => ({ pt: text, en: text });