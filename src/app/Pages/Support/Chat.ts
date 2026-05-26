import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-support-chat',
  standalone: true,
  imports: [TranslateModule, NgFor],
  template: `
    <div class="flex flex-col glass-card rounded-3xl h-[700px] overflow-hidden transition-colors relative">
      <!-- Header -->
      <div class="relative z-10 p-8 border-b border-stone-200/20 dark:border-stone-800 flex items-center justify-between bg-transparent backdrop-blur-md">
         <div class="flex items-center space-x-4">
            <div class="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent">
               <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-11.5h.5"/></svg>
            </div>
            <div>
               <h2 class="text-xl font-bold uppercase tracking-tighter">{{ 'SUPPORT.CHAT' | translate }}</h2>
               <p class="text-[10px] font-bold text-green-500 uppercase tracking-widest">{{ 'SUPPORT.ONLINE' | translate }}</p>
            </div>
         </div>
      </div>

      <!-- Messages -->
      <div class="relative z-10 flex-1 overflow-y-auto p-8 space-y-6 bg-transparent backdrop-blur-sm">
        <div *ngFor="let msg of messages" class="flex" [class.justify-end]="msg.isUser">
           <div class="max-w-[80%] p-5 rounded-[2rem] text-sm leading-relaxed backdrop-blur-xl border border-white/10 dark:border-white/5 shadow-sm transition-all text-stone-900 dark:text-stone-100" 
                [class.bg-accent/10]="msg.isUser" [class.rounded-tr-none]="msg.isUser"
                [class.bg-white/10]="!msg.isUser" [class.dark:bg-white/5]="!msg.isUser" [class.rounded-tl-none]="!msg.isUser">
              {{ 'SUPPORT.' + msg.text | translate }}
              <div class="mt-2 text-[8px] font-bold opacity-40 uppercase tracking-widest" [class.text-right]="msg.isUser">
                {{ msg.time }}
              </div>
           </div>
        </div>
      </div>

      <!-- Input -->
      <div class="relative z-10 p-8 border-t border-stone-200/20 dark:border-stone-800 bg-transparent backdrop-blur-md">
         <div class="relative">
            <input type="text" [placeholder]="'SUPPORT.SEND' | translate" class="w-full pl-6 pr-32 py-4 bg-black/5 dark:bg-white/5 border-none rounded-full text-xs font-bold uppercase tracking-widest focus:ring-2 focus:ring-accent outline-none transition-all">
            <button class="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 bg-accent text-white rounded-full text-[10px] font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all">
               {{ 'SUPPORT.SEND' | translate }}
            </button>
         </div>
      </div>
    </div>
  `
})
export class ChatSupport {
  messages = [
    { text: 'MSG_1', isUser: false, time: '10:00 AM' },
    { text: 'MSG_2', isUser: true, time: '10:05 AM' },
    { text: 'MSG_3', isUser: false, time: '10:06 AM' }
  ];
}