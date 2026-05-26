import { Component, inject, signal } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CatalogService } from '../../services/CatalogService';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-catalog-filter',
  standalone: true,
  imports: [TranslateModule, NgFor, NgIf],
  template: `
    <div class="space-y-12 border-b border-stone-200/30 dark:border-stone-800/30 pb-16 transition-colors">
      <div class="flex flex-col md:flex-row justify-between items-end gap-12">
        <div class="space-y-4 text-center md:text-left">
           <h1 class="text-5xl md:text-8xl font-bold tracking-tighter uppercase leading-[0.8] animate-in slide-in-from-left duration-700">{{ 'CATALOG.TITLE' | translate }}</h1>
           <div class="flex items-center space-x-4 justify-center md:justify-start">
              <p class="text-[10px] font-bold uppercase tracking-[0.5em] text-accent opacity-60">{{ 'CATALOG.FILTER' | translate }}</p>
              <div *ngIf="catalogService.searchTerm() || catalogService.selectedCategory() !== 'All'" 
                   (click)="catalogService.resetFilters()"
                   class="px-3 py-1 glass rounded-full text-[8px] font-black text-accent uppercase tracking-widest cursor-pointer hover:bg-accent hover:text-white transition-all animate-in fade-in zoom-in duration-300">
                 Clear Filters ✕
              </div>
           </div>
        </div>
        
        <div class="flex items-center space-x-6 w-full md:w-auto">
          <div class="relative w-full md:w-96 group">
             <input type="text" 
                    [value]="catalogService.searchTerm()"
                    [placeholder]="'CATALOG.SEARCH_PLACEHOLDER' | translate" 
                    (input)="onSearch($event)"
                    class="w-full pl-14 pr-8 py-5 glass border-white/10 rounded-full text-xs font-bold uppercase tracking-widest focus:ring-2 focus:ring-accent outline-none transition-all group-hover:bg-white/10 dark:group-hover:bg-white/5 shadow-inner">
             <svg xmlns="http://www.w3.org/2000/svg" class="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-accent opacity-40 group-hover:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </div>
        </div>
      </div>

      <!-- Category Tags -->
      <div class="flex flex-wrap justify-center md:justify-start gap-4">
         <button *ngFor="let cat of catalogService.categories" 
                 (click)="catalogService.setCategory(cat)"
                 [class.bg-accent]="catalogService.selectedCategory() === cat"
                 [class.text-white]="catalogService.selectedCategory() === cat"
                 [class.glass]="catalogService.selectedCategory() !== cat"
                 [class.scale-105]="catalogService.selectedCategory() === cat"
                 class="px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-500 hover:scale-105 active:scale-95 border border-white/10 shadow-lg">
            {{ cat === 'All' ? 'All Pieces' : cat }}
         </button>
      </div>

      <!-- Results Info -->
      <div class="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.3em] opacity-40">
         <p>{{ catalogService.filteredProducts().length }} Results Found</p>
         <p *ngIf="catalogService.searchTerm()">Searching for: <span class="text-accent">"{{ catalogService.searchTerm() }}"</span></p>
      </div>
    </div>
  `
})
export class FilterCatalog {
  catalogService = inject(CatalogService);

  onSearch(event: Event) {
    const term = (event.target as HTMLInputElement).value;
    this.catalogService.setSearch(term);
  }
}
