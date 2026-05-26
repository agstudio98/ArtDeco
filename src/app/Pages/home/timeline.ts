import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-timeline',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section class="py-32 px-6 bg-transparent transition-colors duration-500 relative overflow-hidden">
      <div class="max-w-4xl mx-auto space-y-24 relative z-10">
        <div class="text-center space-y-4">
           <h2 class="text-xs font-bold uppercase tracking-[0.5em] text-accent">{{ 'HOME.HISTORY' | translate }}</h2>
           <p class="text-4xl md:text-6xl font-bold tracking-tighter">{{ 'HOME.LEGACY' | translate }}</p>
        </div>
        
        <div class="relative space-y-16 border-l border-stone-200/30 dark:border-stone-800/30 ml-4 md:ml-0 md:border-l-0 md:grid md:grid-cols-1">
          <!-- Item 1 -->
          <div class="relative pl-12 md:pl-0 md:text-center group">
            <div class="hidden md:block absolute left-1/2 -translate-x-1/2 -top-8 w-px h-8 bg-gradient-to-b from-transparent to-accent/50"></div>
            <span class="text-xs font-black text-accent uppercase tracking-[0.4em] mb-2 block group-hover:scale-110 transition-transform duration-500">{{ 'HOME.YEAR_2010' | translate }}</span>
            <h3 class="text-2xl font-bold uppercase tracking-tighter mb-4">{{ 'HOME.BEGINNING' | translate }}</h3>
            <p class="text-sm opacity-60 leading-relaxed font-light max-w-lg mx-auto">
               {{ 'HOME.BEGINNING_DESC' | translate }}
            </p>
          </div>

          <!-- Item 2 -->
          <div class="relative pl-12 md:pl-0 md:text-center group">
            <div class="absolute left-[-1px] md:left-1/2 md:-translate-x-1/2 top-0 w-px h-full bg-accent/20"></div>
            <div class="absolute left-[-5px] md:left-1/2 md:-translate-x-1/2 top-0 w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_10px_rgba(124,58,237,0.5)]"></div>
            
            <span class="text-xs font-black text-accent uppercase tracking-[0.4em] mb-2 block group-hover:scale-110 transition-transform duration-500">{{ 'HOME.YEAR_2016' | translate }}</span>
            <h3 class="text-2xl font-bold uppercase tracking-tighter mb-4">{{ 'HOME.EXPANSION' | translate }}</h3>
            <p class="text-sm opacity-60 leading-relaxed font-light max-w-lg mx-auto">
               {{ 'HOME.EXPANSION_DESC' | translate }}
            </p>
          </div>

          <!-- Item 3 -->
          <div class="relative pl-12 md:pl-0 md:text-center group">
            <div class="absolute left-[-5px] md:left-1/2 md:-translate-x-1/2 top-0 w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_10px_rgba(124,58,237,0.5)]"></div>
            <span class="text-xs font-black text-accent uppercase tracking-[0.4em] mb-2 block group-hover:scale-110 transition-transform duration-500">{{ 'HOME.YEAR_2026' | translate }}</span>
            <h3 class="text-2xl font-bold uppercase tracking-tighter mb-4">{{ 'HOME.DIGITAL' | translate }}</h3>
            <p class="text-sm opacity-60 leading-relaxed font-light max-w-lg mx-auto">
               {{ 'HOME.DIGITAL_DESC' | translate }}
            </p>
          </div>
        </div>
      </div>
    </section>
  `
})
export class TimelineHome {}
