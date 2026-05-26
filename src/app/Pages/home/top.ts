import { Component, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { NgFor, SlicePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../services/CatalogService';

@Component({
  selector: 'app-home-top',
  standalone: true,
  imports: [TranslateModule, NgFor, RouterLink, SlicePipe],
  template: `
    <section class="py-32 px-6 bg-transparent transition-colors duration-500">
      <div class="max-w-7xl mx-auto space-y-20">
        <div class="flex flex-col md:flex-row justify-between items-end gap-10">
          <div class="space-y-4">
            <h2 class="text-xs font-bold uppercase tracking-[0.5em] text-accent">{{ 'HOME.CURATED_SELECTION' | translate }}</h2>
            <p class="text-4xl md:text-7xl font-bold tracking-tighter">{{ 'HOME.TOP_PRODUCTS' | translate }}</p>
          </div>
          <a routerLink="/catalog" class="group flex items-center space-x-3 text-xs font-bold uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity">
            <span>{{ 'HOME.EXPLORE_CATALOG' | translate }}</span>
            <div class="w-8 h-px bg-current group-hover:w-12 transition-all duration-500"></div>
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          <div *ngFor="let item of catalogService.filteredProducts() | slice:0:6" class="group relative">
            <div class="aspect-[4/5] glass-card rounded-[2.5rem] overflow-hidden relative border-white/10 group-hover:shadow-[0_20px_50px_rgba(124,58,237,0.1)] transition-all duration-700 hover:-translate-y-2">
               <div class="absolute inset-0 bg-gradient-to-tr from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
               
               <!-- Monochromatic SVG Icon as Product Image -->
               <div class="absolute inset-0 flex items-center justify-center text-accent/20 group-hover:text-accent group-hover:scale-110 transition-all duration-700" [innerHTML]="item.icon">
               </div>

               <!-- Details Overlay -->
               <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <a routerLink="/catalog" class="px-8 py-3 glass text-white text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-accent transition-colors">
                     {{ 'HOME.VIEW_DETAILS' | translate }}
                  </a>
               </div>
            </div>
            
            <div class="mt-8 flex justify-between items-end px-4">
               <div class="space-y-1">
                  <h3 class="text-xl font-bold tracking-tight uppercase group-hover:text-accent transition-colors">{{ item.name }}</h3>
                  <p class="text-[10px] opacity-40 uppercase tracking-[0.2em] font-bold">{{ item.category }}</p>
               </div>
               <div class="text-right">
                  <span class="text-xl font-bold text-accent drop-shadow-sm">{{ item.price }}</span>
                  <div class="w-12 h-0.5 bg-accent/20 ml-auto mt-2"></div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class TopHome {
  catalogService = inject(CatalogService);
}
