import { Injectable, signal, effect, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  darkMode = signal<boolean>(false);
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);

    if (this.isBrowser) {
      const savedMode = localStorage.getItem('darkMode') === 'true';
      this.darkMode.set(savedMode);
      this.updateTheme(savedMode);
    }

    effect(() => {
      const mode = this.darkMode();
      if (this.isBrowser) {
        localStorage.setItem('darkMode', mode.toString());
        this.updateTheme(mode);
      }
    });
  }

  toggleDarkMode() {
    this.darkMode.update(v => !v);
  }

  private updateTheme(isDark: boolean) {
    if (this.isBrowser) {
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }
}
