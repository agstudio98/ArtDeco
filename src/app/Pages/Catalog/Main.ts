import { Component, signal, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { NgFor, NgIf } from '@angular/common';
import { CatalogService, Product } from '../../services/CatalogService';

@Component({
  selector: 'app-catalog-main',
  standalone: true,
  imports: [TranslateModule, NgFor, NgIf],
  template: `
    <div class="space-y-16">
      <!-- Products Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12">
        <div *ngFor="let product of catalogService.paginatedProducts()" (click)="openDialog(product)" class="group cursor-pointer space-y-6">
          <div class="aspect-[4/5] glass-card rounded-[2.5rem] overflow-hidden relative border border-white/10 group-hover:shadow-[0_20px_50px_rgba(124,58,237,0.1)] transition-all duration-700 hover:-translate-y-2">
             <div class="absolute inset-0 bg-gradient-to-tr from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
             
             <!-- Icon as Product Image -->
             <div class="absolute inset-0 flex items-center justify-center text-accent/30 group-hover:text-accent group-hover:scale-110 transition-all duration-700" [innerHTML]="product.icon">
             </div>

             <!-- Hover Overlay -->
             <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <span class="px-8 py-3 glass text-white border border-white/20 text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-accent transition-colors shadow-lg">
                   {{ 'CATALOG.ORDER' | translate }}
                </span>
             </div>
          </div>
          <div class="space-y-2 px-4">
             <div class="flex justify-between items-start gap-4">
                <h3 class="text-lg font-bold tracking-tight uppercase group-hover:text-accent transition-colors leading-tight">{{ product.name }}</h3>
                <span class="text-lg font-bold text-accent whitespace-nowrap">{{ product.price }}</span>
             </div>
             <div class="flex items-center space-x-2">
                <span class="text-[10px] opacity-40 uppercase tracking-widest font-bold">{{ product.category }}</span>
                <div class="w-1 h-1 rounded-full bg-accent/20"></div>
                <span class="text-[10px] opacity-40 uppercase tracking-widest font-bold">In Stock</span>
             </div>
          </div>
        </div>
      </div>

      <!-- No Results -->
      <div *ngIf="catalogService.filteredProducts().length === 0" class="text-center py-32 glass-card rounded-[3rem] space-y-8 max-w-4xl mx-auto border-dashed border-white/10">
         <div class="w-24 h-24 glass rounded-full flex items-center justify-center mx-auto text-accent/20">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
         </div>
         <div class="space-y-2">
            <p class="text-2xl font-bold tracking-tighter uppercase">{{ 'CATALOG.NO_RESULTS' | translate }}</p>
            <p class="text-sm opacity-40 font-light max-w-xs mx-auto italic">Try searching for something else or reset the category filter.</p>
         </div>
         <button (click)="catalogService.setSearch(''); catalogService.setCategory('All')" class="px-8 py-3 bg-accent text-white rounded-full text-[10px] font-bold uppercase tracking-widest shadow-xl shadow-accent/20 transition-all hover:scale-105 active:scale-95">Reset Filters</button>
      </div>

      <!-- Pagination -->
      <div *ngIf="catalogService.totalPages() > 1" class="flex items-center justify-center space-x-12 pt-20 border-t border-white/5 relative">
         <div class="absolute top-[-1px] left-1/2 -translate-x-1/2 w-32 h-0.5 bg-accent/20"></div>

         <button (click)="catalogService.prevPage()" 
                 [disabled]="catalogService.currentPage() === 1"
                 class="p-5 glass rounded-full disabled:opacity-10 disabled:cursor-not-allowed hover:bg-accent hover:text-white transition-all duration-500 hover:shadow-xl hover:shadow-accent/20 group">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 group-hover:-translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
         </button>
         
         <div class="text-center min-w-[120px]">
            <span class="text-[10px] font-bold uppercase tracking-[0.5em] text-accent opacity-60 block mb-2">{{ 'CATALOG.PAGE' | translate }}</span>
            <div class="flex items-center justify-center space-x-2">
               <span class="text-3xl font-black tracking-tighter">{{ catalogService.currentPage() }}</span>
               <span class="text-lg opacity-20 font-light">/</span>
               <span class="text-lg opacity-40 font-bold">{{ catalogService.totalPages() }}</span>
            </div>
         </div>

         <button (click)="catalogService.nextPage()" 
                 [disabled]="catalogService.currentPage() === catalogService.totalPages()"
                 class="p-5 glass rounded-full disabled:opacity-10 disabled:cursor-not-allowed hover:bg-accent hover:text-white transition-all duration-500 hover:shadow-xl hover:shadow-accent/20 group">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
         </button>
      </div>
    </div>

    <!-- Confirm Dialog -->
    <div *ngIf="selectedProduct()" class="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-500">
       <div class="glass-card max-w-md w-full p-12 rounded-[3.5rem] space-y-10 relative shadow-2xl border-white/10 overflow-hidden group/dialog">
          <div class="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-accent via-violet-400 to-amber-200 opacity-50"></div>

          <button (click)="closeDialog()" class="absolute top-8 right-8 text-stone-400 hover:text-accent transition-all duration-300 hover:rotate-90">
             <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          
          <div class="text-center space-y-8">
             <div class="w-32 h-32 glass rounded-[2.5rem] flex items-center justify-center mx-auto text-accent shadow-inner group-hover/dialog:scale-110 transition-transform duration-700" [innerHTML]="selectedProduct()?.icon"></div>
             <div class="space-y-3">
                <h2 class="text-3xl font-bold tracking-tighter uppercase">{{ 'CATALOG.ORDER' | translate }}</h2>
                <p class="text-sm opacity-60 font-light leading-relaxed">{{ 'CATALOG.CONFIRM_DESC' | translate }} <br><strong class="text-accent font-bold text-lg">{{ selectedProduct()?.name }}</strong></p>
             </div>
          </div>

          <div class="p-8 glass rounded-3xl flex justify-between items-center border-white/5 shadow-inner">
             <span class="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">{{ 'CATALOG.TOTAL' | translate }}</span>
             <span class="text-3xl font-black text-accent drop-shadow-xl">{{ selectedProduct()?.price }}</span>
          </div>

          <button class="w-full py-6 bg-accent text-white rounded-full text-xs font-black uppercase tracking-[0.4em] shadow-2xl shadow-accent/40 hover:scale-[1.02] active:scale-95 transition-all duration-500">
             {{ 'CATALOG.CONFIRM' | translate }}
          </button>
       </div>
    </div>
  `
})
export class MainCatalog {
  catalogService = inject(CatalogService);
  selectedProduct = signal<Product | null>(null);

  openDialog(product: Product) {
    this.selectedProduct.set(product);
  }

  closeDialog() {
    this.selectedProduct.set(null);
  }
}
