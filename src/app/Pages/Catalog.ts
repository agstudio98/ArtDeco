import { Component } from '@angular/core';
import { MainCatalog } from './Catalog/Main';
import { FilterCatalog } from './Catalog/Filter';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [MainCatalog, FilterCatalog],
  template: `
    <div class="min-h-screen pt-24 px-6 md:px-12 bg-transparent transition-colors duration-500">
      <div class="max-w-7xl mx-auto space-y-12 pb-32">
        <app-catalog-filter></app-catalog-filter>
        <app-catalog-main></app-catalog-main>
      </div>
    </div>
  `
})
export class Catalog {}
