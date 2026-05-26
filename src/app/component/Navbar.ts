import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { LanguageService } from '../services/LanguageService';
import { ThemeService } from '../services/ThemeService';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, TranslateModule],
  template: `
    <nav class="fixed top-0 left-0 right-0 z-[100] w-full px-6 py-4 glass border-b-0 flex items-center justify-between transition-all duration-500">
      <!-- Logo -->
      <a routerLink="/" class="text-3xl logo-font text-accent tracking-tighter hover:opacity-80 hover:text-glow transition-all duration-300">
        ArtDeco
      </a>

      <!-- Desktop Links -->
      <div class="hidden md:flex items-center space-x-10 text-xs font-bold uppercase tracking-[0.2em]">
        <a routerLink="/catalog" class="flex items-center space-x-2 relative group hover:text-accent transition-colors duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
          <span>{{ 'NAVBAR.CATALOG' | translate }}</span>
          <span class="absolute -bottom-2 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
        </a>
        <a routerLink="/user" class="flex items-center space-x-2 relative group hover:text-accent transition-colors duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <span>{{ 'NAVBAR.LOGIN' | translate }}</span>
          <span class="absolute -bottom-2 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
        </a>
      </div>

      <!-- Controls -->
      <div class="flex items-center space-x-4">
        <!-- Language Switcher (Monochromatic) -->
        <button (click)="toggleLanguage()" class="p-2.5 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 rounded-full transition-colors duration-300 flex items-center space-x-2 group" [title]="'NAVBAR.CHANGE_LANG' | translate">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-main group-hover:text-accent transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
          <span class="text-[10px] font-black uppercase">{{ languageService.currentLang() === 'es_lang' ? 'EN' : 'ES' }}</span>
        </button>

        <!-- Theme Toggle -->
        <button (click)="themeService.toggleDarkMode()" class="p-2.5 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 rounded-full transition-colors duration-300 text-accent">
          @if (themeService.darkMode()) {
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
          } @else {
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
          }
        </button>

        <!-- Mobile Catalog Link (Replaces burger) -->
        <a routerLink="/catalog" class="md:hidden p-2.5 bg-black/5 dark:bg-white/5 rounded-full text-accent hover:bg-accent hover:text-white transition-all active:scale-95" [title]="'NAVBAR.CATALOG' | translate">
           <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
        </a>
      </div>
    </nav>
  `
})
export class Navbar {
  constructor(
    public languageService: LanguageService,
    public themeService: ThemeService
  ) {}

  toggleLanguage() {
    this.languageService.toggleLanguage();
  }
}
