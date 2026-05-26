import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-main',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section class="relative min-h-screen flex flex-col items-center justify-center text-center p-6 bg-transparent transition-colors duration-700 overflow-hidden">
      <!-- Animated Background elements -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none opacity-30 dark:opacity-50 mix-blend-multiply dark:mix-blend-screen">
        <div class="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] bg-violet-400/40 rounded-full blur-[100px] animate-pulse"></div>
        <div class="absolute top-[20%] -right-[10%] w-[50vw] h-[50vw] bg-amber-200/40 rounded-full blur-[100px] animate-pulse delay-700"></div>
        <div class="absolute -bottom-[20%] left-[20%] w-[70vw] h-[70vw] bg-rose-300/30 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div class="relative z-10 space-y-8 md:space-y-10 max-w-5xl mx-auto glass-card p-8 md:p-24 rounded-[2rem] md:rounded-[3rem] w-full">
        <h1 class="logo-font text-5xl sm:text-7xl md:text-[10rem] text-accent leading-none md:leading-[0.8] select-none tracking-tighter drop-shadow-2xl animate-in fade-in zoom-in-95 duration-1000">
          ArtDeco
        </h1>
        <p class="text-sm sm:text-lg md:text-3xl font-light uppercase tracking-[0.3em] md:tracking-[0.6em] text-stone-600 dark:text-stone-300 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 drop-shadow-md max-w-xs md:max-w-none mx-auto leading-relaxed">
          {{ 'HOME.SLOGAN' | translate }}
        </p>
        <div class="pt-8 md:pt-16 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
           <a href="#who" class="px-8 md:px-12 py-4 md:py-5 bg-black/5 dark:bg-white/5 backdrop-blur-md border border-stone-300/50 dark:border-stone-700/50 rounded-full text-[10px] md:text-sm font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] hover:bg-accent hover:text-white hover:border-accent hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] hover:scale-105 active:scale-95 transition-all duration-500">
             {{ 'HOME.EXPLORE' | translate }}
           </a>
        </div>
      </div>
    </section>
  `
})
export class MainHome {}
