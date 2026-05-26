import { Injectable, signal, effect, Inject, PLATFORM_ID } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { isPlatformBrowser } from '@angular/common';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  currentLang = signal<string>('es_lang');
  private isBrowser: boolean;

  constructor(
    private translate: TranslateService,
    @Inject(PLATFORM_ID) platformId: object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);

    if (this.isBrowser) {
      const savedLang = localStorage.getItem('lang') || 'es_lang';
      this.currentLang.set(savedLang);
    }

    this.translate.addLangs(['es_lang', 'en_lang']);
    this.translate.setDefaultLang('es_lang');
    this.translate.use(this.currentLang());

    // Sync signal with TranslateService
    effect(() => {
      const lang = this.currentLang();
      this.translate.use(lang).subscribe();
      if (this.isBrowser) {
        localStorage.setItem('lang', lang);
        document.documentElement.lang = lang.split('_')[0];
      }
    });
  }

  async init(): Promise<void> {
    const lang = this.currentLang();
    await firstValueFrom(this.translate.use(lang));
  }

  toggleLanguage() {
    const newLang = this.currentLang() === 'es_lang' ? 'en_lang' : 'es_lang';
    this.currentLang.set(newLang);
  }

  setLanguage(lang: string) {
    this.currentLang.set(lang);
  }
}
