import { Inject, Injectable, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { ThemeService } from './theme.service';

export type Language = 'en' | 'fa';

const STORAGE = {
  lang: 'pf.lang'
};

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly language = signal<Language>('en');

  constructor(
    private translate: TranslateService,
    private theme: ThemeService,
    @Inject(DOCUMENT) private document: Document
  ) {}

  init(): void {
    this.translate.addLangs(['en', 'fa']);
    this.translate.setDefaultLang('en');
    const stored = (localStorage.getItem(STORAGE.lang) as Language | null) ?? 'en';
    this.setLanguage(stored, false);
  }

  setLanguage(lang: Language, persist = true): void {
    this.language.set(lang);
    this.translate.use(lang);
    this.theme.setDir(lang === 'fa' ? 'rtl' : 'ltr');
    this.document.documentElement.lang = lang;
    if (persist) {
      localStorage.setItem(STORAGE.lang, lang);
    }
  }
}
