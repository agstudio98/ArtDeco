import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-carrousel',
  standalone: true,
  imports: [NgFor, TranslateModule],
  template: `
    <section class="py-32 px-6 bg-transparent transition-colors duration-500 relative z-10">
      <div class="max-w-[90rem] mx-auto">
        <div class="flex items-center justify-between mb-16 px-4 md:px-12">
          <h2 class="text-3xl md:text-5xl font-bold tracking-tighter drop-shadow-md">{{ 'HOME.CURATED' | translate }} <span class="text-accent italic font-light">{{ 'HOME.VISIONS' | translate }}</span></h2>
          <div class="h-px bg-gradient-to-r from-accent/50 to-transparent flex-grow ml-12 hidden md:block"></div>
        </div>
        
        <div class="flex overflow-x-auto space-x-8 pb-16 px-4 md:px-12 scrollbar-hide snap-x snap-mandatory">
           <div *ngFor="let item of items; let i = index" class="flex-none w-80 md:w-[36rem] aspect-[16/10] glass-card rounded-[2rem] overflow-hidden snap-center relative group cursor-pointer hover:shadow-[0_20px_50px_rgba(124,58,237,0.15)] transition-all duration-700 hover:-translate-y-2">
              <!-- Background Image -->
              <img [src]="item.img" [alt]="'HOME.' + item.key | translate" class="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale brightness-75">

              <!-- Abstract Color Filter on top -->
              <div class="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity duration-700 mix-blend-overlay dark:mix-blend-screen"
                   [class.bg-gradient-to-br]="true"
                   [class.from-violet-400]="i % 3 === 0" [class.to-amber-200]="i % 3 === 0"
                   [class.from-emerald-400]="i % 3 === 1" [class.to-teal-200]="i % 3 === 1"
                   [class.from-rose-400]="i % 3 === 2" [class.to-orange-200]="i % 3 === 2">
              </div>

              <!-- Inner animated border -->
              <div class="absolute inset-3 border border-white/20 dark:border-white/10 rounded-[1.25rem] group-hover:scale-[0.98] transition-transform duration-700 pointer-events-none"></div>

              <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-700"></div>

              <div class="absolute bottom-10 left-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                 <span class="text-[10px] font-bold text-accent uppercase tracking-[0.4em] mb-3 block drop-shadow-md">{{ 'HOME.COLLECTION' | translate }} 0{{ i + 1 }}</span>
                 <h4 class="text-2xl md:text-3xl font-bold text-white drop-shadow-lg tracking-tighter">{{ 'HOME.' + item.key | translate }}</h4>
              </div>             
             <!-- Hover glow indicator -->
             <div class="absolute top-8 right-8 w-12 h-12 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-700">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
             </div>
          </div>
        </div>

        <div class="flex justify-center space-x-4 mt-4">
           <div *ngFor="let item of items; let first = first" 
                class="h-2 rounded-full transition-all duration-500"
                [class.w-12]="first" [class.bg-accent]="first"
                [class.w-2]="!first" [class.bg-stone-300]="!first" [class.dark:bg-stone-700]="!first">
           </div>
        </div>
      </div>
    </section>
  `
})
export class CarrouselHome {
  items = [
    { key: 'LIVING_SPACES', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000' },
    { key: 'ARTISAN_CURATION', img: 'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?q=80&w=1000' },
    { key: 'MODERN_TEXTURES', img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1000' }
  ];
}
