import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-support-filter',
  standalone: true,
  imports: [TranslateModule, NgFor],
  template: `
    <div class="space-y-8 glass-card p-8 rounded-2xl h-fit transition-colors">
      <h2 class="text-xs font-bold uppercase tracking-[0.3em] text-accent">{{ 'SUPPORT.HISTORY' | translate }}</h2>
      
      <div class="space-y-4">
        <div *ngFor="let claim of claims" class="p-4 border-l-2 border-accent/20 hover:border-accent bg-black/5 dark:bg-white/5 rounded-r-xl transition-all group cursor-pointer">
           <div class="flex justify-between items-start">
              <span class="text-[10px] font-bold opacity-40 uppercase tracking-widest">{{ claim.date }}</span>
              <span class="px-2 py-0.5 bg-accent/10 text-accent text-[10px] font-bold uppercase rounded-full">{{ claim.status }}</span>
           </div>
           <h3 class="text-xs font-bold mt-2 uppercase tracking-tighter group-hover:text-accent transition-colors">{{ claim.id }} - {{ claim.subject }}</h3>
        </div>
      </div>
    </div>
  `
})
export class FilterSupport {
  claims = [
    { id: '#AD-00124', subject: 'Damaged Vase', date: '2026-03-15', status: 'Resolved' },
    { id: '#AD-00128', subject: 'Late Shipping', date: '2026-03-22', status: 'Pending' },
    { id: '#AD-00135', subject: 'Color Variant', date: '2026-04-01', status: 'Open' }
  ];
}
