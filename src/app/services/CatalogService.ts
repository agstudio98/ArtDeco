import { Injectable, signal, computed } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  icon: string;
}

@Injectable({
  providedIn: 'root'
})
export class CatalogService {
  private allProducts: Product[] = [];
  
  searchTerm = signal<string>('');
  selectedCategory = signal<string>('All');
  currentPage = signal<number>(1);
  pageSize = signal<number>(8);

  categories = ['All', 'Furniture', 'Decor', 'Lighting', 'Art', 'Textiles'];

  constructor() {
    this.generateMockProducts();
  }

  private generateMockProducts() {
    const categories = ['Furniture', 'Decor', 'Lighting', 'Art', 'Textiles'];
    const icons: Record<string, string> = {
      'Furniture': '<svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v14"/><path d="M2 20h20"/><path d="M14 12h.01"/></svg>',
      'Decor': '<svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5s-3 3.5-3 5.5a7 7 0 0 0 7 7z"/></svg>',
      'Lighting': '<svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v2"/><path d="M12 18v2"/><path d="M4.93 4.93l1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M6.34 17.66l-1.41 1.41"/><path d="M19.07 4.93l-1.41 1.41"/><circle cx="12" cy="12" r="4"/></svg>',
      'Art': '<svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',
      'Textiles': '<svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14"/><path d="M12 10V5"/></svg>'
    };

    const adjectives = ['Minimalist', 'Modern', 'Classic', 'Elegant', 'Nordic', 'Rustic', 'Vintage', 'Artisan', 'Boho', 'Industrial'];
    const nouns = ['Chair', 'Table', 'Sofa', 'Lamp', 'Rug', 'Vase', 'Canvas', 'Mirror', 'Shelf', 'Clock', 'Desk', 'Bed'];

    // Ensure variety and enough products for 10+ pages
    for (let i = 1; i <= 88; i++) {
      const cat = categories[i % categories.length];
      const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
      const noun = nouns[Math.floor(Math.random() * nouns.length)];
      
      this.allProducts.push({
        id: i,
        name: `${adj} ${noun} ${i}`,
        category: cat,
        price: `$${(Math.floor(Math.random() * 1500) + 150)}`,
        icon: icons[cat]
      });
    }
  }

  filteredProducts = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    const cat = this.selectedCategory();
    
    return this.allProducts.filter(p => {
      const matchesSearch = !term || p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term);
      const matchesCategory = cat === 'All' || p.category === cat;
      return matchesSearch && matchesCategory;
    });
  });

  paginatedProducts = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    const end = start + this.pageSize();
    return this.filteredProducts().slice(start, end);
  });

  totalPages = computed(() => {
    const count = this.filteredProducts().length;
    return Math.max(1, Math.ceil(count / this.pageSize()));
  });

  nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update(p => p + 1);
      this.scrollToTop();
    }
  }

  prevPage() {
    if (this.currentPage() > 1) {
      this.currentPage.update(p => p - 1);
      this.scrollToTop();
    }
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
      this.scrollToTop();
    }
  }

  setSearch(term: string) {
    this.searchTerm.set(term);
    this.currentPage.set(1); // Reset to first page on search
  }

  setCategory(cat: string) {
    this.selectedCategory.set(cat);
    this.currentPage.set(1); // Reset to first page on category change
  }

  resetFilters() {
    this.searchTerm.set('');
    this.selectedCategory.set('All');
    this.currentPage.set(1);
  }

  private scrollToTop() {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
