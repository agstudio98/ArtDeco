import { Component, signal } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [TranslateModule, NgIf],
  template: `
    <div class="bg-white dark:bg-stone-900 p-12 rounded-3xl border border-stone-100 dark:border-stone-800 shadow-2xl space-y-12 relative overflow-hidden transition-colors">
      <div class="absolute top-0 left-0 w-full h-2 bg-accent/20"></div>
      
      <div class="text-center space-y-4">
        <h1 class="text-3xl font-bold uppercase tracking-tighter">{{ 'USER.TITLE' | translate }}</h1>
        <p class="text-xs font-bold opacity-40 uppercase tracking-[0.2em]">{{ 'USER.CREDENTIALS' | translate }}</p>
      </div>

      <div class="space-y-6">
        <div class="space-y-2">
           <label class="text-[10px] font-bold uppercase tracking-widest opacity-60">{{ 'USER.EMAIL' | translate }}</label>
           <input type="email" class="w-full px-6 py-4 bg-stone-50 dark:bg-black border-none rounded-xl text-sm focus:ring-2 focus:ring-accent outline-none transition-all" placeholder="name@company.com">
        </div>
        <div class="space-y-2">
           <label class="text-[10px] font-bold uppercase tracking-widest opacity-60">{{ 'USER.PASSWORD' | translate }}</label>
           <input type="password" class="w-full px-6 py-4 bg-stone-50 dark:bg-black border-none rounded-xl text-sm focus:ring-2 focus:ring-accent outline-none transition-all" placeholder="••••••••">
        </div>

        <button (click)="showAlert()" class="w-full py-4 bg-stone-900 dark:bg-white text-white dark:text-black rounded-xl text-xs font-bold uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-lg">
           {{ 'NAVBAR.LOGIN' | translate }}
        </button>

        <div class="flex items-center space-x-4 py-4">
           <div class="flex-1 h-px bg-stone-100 dark:bg-stone-800"></div>
           <span class="text-[10px] font-bold opacity-30 uppercase tracking-widest">{{ 'USER.OR' | translate }}</span>
           <div class="flex-1 h-px bg-stone-100 dark:bg-stone-800"></div>
        </div>

        <button (click)="showAlert()" class="w-full py-4 bg-white dark:bg-stone-800 border border-stone-100 dark:border-stone-700 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-3 hover:bg-stone-50 dark:hover:bg-stone-700 transition-all">
           <svg class="w-5 h-5" viewBox="0 0 24 24"><path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3.09c-2.113-1.964-4.882-3.09-7.91-3.09C7.436 0 3.427 2.455 1.255 6.109l3.41 2.656h.6zm13.12 1.436C18.14 10.455 17.81 9.71 17.314 9.045l-3.327 2.59l-.023.018l3.327 2.59c.62-.832.96-1.845.96-2.909c0-.527-.055-1.045-.164-1.545zM12 20.182a7.077 7.077 0 0 1-6.734-4.856l-3.41 2.656C4.032 21.636 7.723 24 12 24c3.15 0 6.004-1.182 8.127-3.136l-3.313-2.582a5.03 5.03 0 0 1-2.814.9z"/><path fill="#4285F4" d="M24 12.273c0-.827-.073-1.627-.21-2.4H12v4.545h6.732c-.29 1.564-1.177 2.891-2.5 3.773l3.313 2.582c1.945-1.791 3.064-4.427 3.064-7.5h.391z"/></svg>
           <span>{{ 'USER.GOOGLE' | translate }}</span>
        </button>
      </div>

      <!-- Maintenance Alert -->
      <div *ngIf="showMaintenance()" class="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in zoom-in duration-300">
         <div class="bg-white dark:bg-stone-900 p-12 rounded-3xl text-center space-y-8 shadow-2xl max-w-sm">
            <div class="w-20 h-20 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mx-auto text-amber-500">
               <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/></svg>
            </div>
            <p class="text-sm font-bold uppercase tracking-widest leading-relaxed">{{ 'USER.MAINTENANCE' | translate }}</p>
            <button (click)="showMaintenance.set(false)" class="px-8 py-3 bg-accent text-white rounded-full text-[10px] font-bold uppercase tracking-widest shadow-xl shadow-accent/20">{{ 'USER.CLOSE' | translate }}</button>
         </div>
      </div>
    </div>
  `
})
export class FormUser {
  showMaintenance = signal(false);

  showAlert() {
    this.showMaintenance.set(true);
  }
}
