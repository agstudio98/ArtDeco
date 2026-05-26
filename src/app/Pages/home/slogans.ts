import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-slogans',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section class="py-32 px-6 bg-transparent transition-colors duration-500 border-y border-stone-200/50 dark:border-stone-800/50 relative overflow-hidden">
      <!-- Subtle highlight behind slogans -->
      <div class="absolute inset-0 bg-gradient-to-r from-transparent via-accent/5 to-transparent opacity-30 pointer-events-none"></div>

      <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-24 text-center md:text-left relative z-10">
        <div class="space-y-6 group">
          <div class="w-10 h-10 glass rounded-xl flex items-center justify-center text-accent mb-2 group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-500 mx-auto md:mx-0">
             <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
          </div>
          <h3 class="text-xs font-bold uppercase tracking-[0.3em] text-accent">{{ 'HOME.DESIGN' | translate }}</h3>
          <p class="text-sm opacity-60 leading-relaxed uppercase tracking-tighter font-light">{{ 'HOME.DESIGN_DESC' | translate }}</p>
        </div>

        <div class="space-y-6 group">
          <div class="w-10 h-10 glass rounded-xl flex items-center justify-center text-accent mb-2 group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-500 mx-auto md:mx-0">
             <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>
          </div>
          <h3 class="text-xs font-bold uppercase tracking-[0.3em] text-accent">{{ 'HOME.ETHICAL' | translate }}</h3>
          <p class="text-sm opacity-60 leading-relaxed uppercase tracking-tighter font-light">{{ 'HOME.ETHICAL_DESC' | translate }}</p>
        </div>

        <div class="space-y-6 group">
          <div class="w-10 h-10 glass rounded-xl flex items-center justify-center text-accent mb-2 group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-500 mx-auto md:mx-0">
             <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
          </div>
          <h3 class="text-xs font-bold uppercase tracking-[0.3em] text-accent">{{ 'HOME.TIMELESS' | translate }}</h3>
          <p class="text-sm opacity-60 leading-relaxed uppercase tracking-tighter font-light">{{ 'HOME.TIMELESS_DESC' | translate }}</p>
        </div>
      </div>

      <!-- New Mission Statement -->
      <div class="max-w-4xl mx-auto mt-32 text-center space-y-8 animate-in fade-in duration-1000">
         <div class="w-1 h-12 bg-accent mx-auto"></div>
         <p class="text-2xl md:text-4xl font-light italic tracking-tight text-stone-500 dark:text-stone-400 leading-relaxed">
            {{ 'HOME.PHILOSOPHY_QUOTE' | translate }}
         </p>
         <p class="text-xs font-bold uppercase tracking-[0.5em] text-accent">{{ 'HOME.PHILOSOPHY_TITLE' | translate }}</p>
      </div>
    </section>
  `
})
export class SlogansHome {}
