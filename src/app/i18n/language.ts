import { effect, Injectable, signal } from '@angular/core';
import { Lang, Localized } from './types';
import { UI, UiKey } from './ui';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly lang = signal<Lang>(this.initialLang());

  constructor() {
    // Runs now and again every time `lang` changes
    effect(() => {
      const lang = this.lang();
      document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
      try {
        localStorage.setItem('lang', lang);
      } catch {
        // storage can be unavailable (private mode); ignore
      }
    });
  }

  /** Translate a UI string by key */
  t(key: UiKey): string {
    return UI[key][this.lang()];
  }

  /** Pick the current language from a content field */
  pick(text: Localized): string {
    return text[this.lang()];
  }

  toggle(): void {
    this.lang.update((l) => (l === 'pt' ? 'en' : 'pt'));
  }

  private initialLang(): Lang {
    try {
      const saved = localStorage.getItem('lang');
      if (saved === 'pt' || saved === 'en') return saved;
    } catch {
      // ignore
    }
    return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
  }
}