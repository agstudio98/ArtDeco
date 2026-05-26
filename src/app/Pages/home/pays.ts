import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-pays',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section class="py-32 px-6 bg-transparent transition-colors duration-500 relative overflow-hidden">
      <!-- Decor Background elements -->
      <div class="absolute top-1/2 left-0 -translate-y-1/2 w-[40vw] h-[40vw] bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div class="max-w-7xl mx-auto space-y-24 relative z-10">
        <!-- Header -->
        <div class="text-center space-y-6 max-w-2xl mx-auto">
          <div class="inline-flex items-center space-x-3 px-4 py-1.5 glass rounded-full border-accent/20">
             <span class="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
             <span class="text-[10px] font-bold uppercase tracking-[0.4em] text-accent">{{ 'HOME.PAYMENTS' | translate }}</span>
          </div>
          <h2 class="text-4xl md:text-6xl font-bold tracking-tighter">{{ 'HOME.PROMOTIONS' | translate }}</h2>
          <p class="text-sm opacity-60 leading-relaxed font-light uppercase tracking-widest">
             {{ 'HOME.PAYMENT_DESC' | translate }}
          </p>
        </div>
        
        <!-- Payment Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
           <!-- Mercado Pago -->
           <div class="glass-card p-10 rounded-[2.5rem] flex flex-col items-center justify-center space-y-6 group hover:scale-[1.03] transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10 border-white/10">
              <div class="w-20 h-20 glass rounded-3xl flex items-center justify-center text-blue-400 group-hover:bg-blue-400 group-hover:text-white transition-all duration-500">
                 <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
              </div>
              <div class="text-center">
                 <h3 class="text-lg font-bold tracking-tight uppercase">{{ 'HOME.MERCADO_PAGO' | translate }}</h3>
                 <p class="text-[10px] opacity-40 font-bold uppercase tracking-widest mt-2">{{ 'HOME.DIGITAL_WALLET' | translate }}</p>
              </div>
           </div>

           <!-- MasterCard -->
           <div class="glass-card p-10 rounded-[2.5rem] flex flex-col items-center justify-center space-y-6 group hover:scale-[1.03] transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10 border-white/10">
              <div class="w-20 h-20 glass rounded-3xl flex items-center justify-center text-orange-400 group-hover:bg-orange-400 group-hover:text-white transition-all duration-500">
                 <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="12" r="6"/><circle cx="16" cy="12" r="6"/></svg>
              </div>
              <div class="text-center">
                 <h3 class="text-lg font-bold tracking-tight uppercase">{{ 'HOME.MASTERCARD' | translate }}</h3>
                 <p class="text-[10px] opacity-40 font-bold uppercase tracking-widest mt-2">{{ 'HOME.CREDIT_DEBIT' | translate }}</p>
              </div>
           </div>

           <!-- Efectivo -->
           <div class="glass-card p-10 rounded-[2.5rem] flex flex-col items-center justify-center space-y-6 group hover:scale-[1.03] transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10 border-white/10">
              <div class="w-20 h-20 glass rounded-3xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-400 group-hover:text-white transition-all duration-500">
                 <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>
              </div>
              <div class="text-center">
                 <h3 class="text-lg font-bold tracking-tight uppercase">{{ 'HOME.CASH' | translate }}</h3>
                 <p class="text-[10px] opacity-40 font-bold uppercase tracking-widest mt-2">{{ 'HOME.IN_STORE' | translate }}</p>
              </div>
           </div>
        </div>

        <!-- Promo Banner -->
        <div class="relative group">
          <div class="absolute -inset-1 bg-gradient-to-r from-accent via-violet-400 to-amber-200 rounded-[3rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div class="relative p-12 bg-white dark:bg-stone-900/40 backdrop-blur-3xl rounded-[3rem] border border-white/20 dark:border-white/10 flex flex-col items-center justify-center text-center gap-12">
            <div class="space-y-4 max-w-2xl mx-auto">
              <p class="text-xs font-bold uppercase tracking-[0.5em] text-accent">{{ 'HOME.EXCLUSIVE' | translate }}</p>
              <h3 class="text-5xl md:text-7xl font-bold tracking-tighter text-glow-black">{{ 'HOME.OFF_15' | translate }}</h3>
              <p class="text-sm opacity-60 leading-relaxed uppercase tracking-[0.2em] max-w-md mx-auto">{{ 'HOME.SUBSCRIBE_DESC' | translate }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class PaysHome {}
