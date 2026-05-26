import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-who',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section id="who" class="py-32 px-6 md:px-24 bg-transparent transition-colors duration-500 relative z-10">
      <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
        <div class="order-2 md:order-1 space-y-12">
          <div class="inline-flex items-center space-x-4">
             <div class="w-12 h-px bg-accent"></div>
             <h2 class="text-xs font-bold uppercase tracking-[0.5em] text-accent opacity-90">{{ 'HOME.WHO_WE_ARE' | translate }}</h2>
          </div>
          <p class="text-4xl md:text-6xl font-bold leading-[1.1] tracking-tighter text-stone-900 dark:text-stone-100">
             {{ 'HOME.WHO_DESCRIPTION' | translate }}
          </p>
          <p class="text-xl opacity-60 leading-relaxed max-w-lg font-light">
             {{ 'HOME.CORDOBA' | translate }}
          </p>
        </div>
        <div class="order-1 md:order-2">
           <!-- Refined card layout to avoid overlap -->
           <div class="aspect-[4/5] glass-card rounded-[3rem] overflow-hidden relative group shadow-2xl flex flex-col justify-end">
              <!-- Black and white decoration image -->
              <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop" 
                   alt="Interior Design" 
                   class="absolute inset-0 w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:scale-110 group-hover:brightness-100 transition-all duration-1000 ease-in-out">

              <div class="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700"></div>

              <!-- Subtle inner border -->
              <div class="absolute inset-4 border border-white/20 dark:border-white/10 rounded-[2.5rem] pointer-events-none"></div>

              <div class="relative z-10 p-10 m-6 glass rounded-3xl transition-all duration-700 group-hover:scale-[1.02] group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.25)]">                 <p class="text-[10px] uppercase tracking-[0.4em] text-accent/80 mb-3 font-bold">{{ 'HOME.CURATION' | translate }}</p>
                 <h3 class="text-3xl text-main font-bold tracking-tighter drop-shadow-sm">{{ 'HOME.CERRO' | translate }}</h3>
                 <div class="h-1 w-0 bg-accent mt-4 group-hover:w-full transition-all duration-700"></div>
              </div>
           </div>
        </div>
      </div>
    </section>
  `
})
export class WhoHome {}
