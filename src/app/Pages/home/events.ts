import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-events',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section class="py-32 px-6 bg-transparent transition-colors duration-500 relative overflow-hidden">
      <div class="max-w-7xl mx-auto space-y-20 relative z-10">
        <div class="flex flex-col md:flex-row justify-between items-center border-b border-stone-200/30 dark:border-stone-800/30 pb-10 gap-6">
           <h2 class="text-4xl md:text-6xl font-bold tracking-tighter uppercase">{{ 'HOME.EVENTS' | translate }}</h2>
           <div class="flex items-center space-x-2 text-accent">
              <span class="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
              <span class="text-[10px] font-bold uppercase tracking-[0.4em]">{{ 'HOME.LIVE_UPDATES' | translate }}</span>
           </div>
        </div>

        <div class="grid md:grid-cols-2 gap-12">
          <div class="glass-card group p-10 rounded-[3rem] space-y-8 hover:bg-white/10 dark:hover:bg-white/5 transition-all duration-700">
            <div class="flex justify-between items-start">
               <span class="text-[10px] font-black text-accent uppercase tracking-[0.5em] px-4 py-2 glass rounded-full">{{ 'HOME.MAY_DATE' | translate }}</span>
               <div class="w-12 h-12 glass rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
               </div>
            </div>
            <div class="space-y-4">
               <h3 class="text-3xl font-bold tracking-tight uppercase group-hover:text-accent transition-colors">{{ 'HOME.EXHIBITION' | translate }}</h3>
               <p class="text-sm opacity-60 leading-relaxed font-light">{{ 'HOME.EXHIBITION_DESC' | translate }}</p>
            </div>
            <div class="pt-4 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
               <button class="text-[10px] font-bold uppercase tracking-widest text-accent">{{ 'HOME.RESERVE' | translate }}</button>
            </div>
          </div>

          <div class="glass-card group p-10 rounded-[3rem] space-y-8 hover:bg-white/10 dark:hover:bg-white/5 transition-all duration-700">
            <div class="flex justify-between items-start">
               <span class="text-[10px] font-black text-accent uppercase tracking-[0.5em] px-4 py-2 glass rounded-full">{{ 'HOME.JUNE_DATE' | translate }}</span>
               <div class="w-12 h-12 glass rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
               </div>
            </div>
            <div class="space-y-4">
               <h3 class="text-3xl font-bold tracking-tight uppercase group-hover:text-accent transition-colors">{{ 'HOME.SUMMER' | translate }}</h3>
               <p class="text-sm opacity-60 leading-relaxed font-light">{{ 'HOME.SUMMER_DESC' | translate }}</p>
            </div>
            <div class="pt-4 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
               <button class="text-[10px] font-bold uppercase tracking-widest text-accent">{{ 'HOME.JOIN_REVEAL' | translate }}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class EventsHome {}
