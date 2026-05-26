import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-soporte',
  standalone: true,
  imports: [RouterLink, TranslateModule],
  template: `
    <a routerLink="/support" 
       class="fixed bottom-8 right-8 z-50 p-4 bg-accent text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300"
       [attr.aria-label]="'SUPPORT.TITLE' | translate">
      <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    </a>
  `
})
export class Soporte {}
