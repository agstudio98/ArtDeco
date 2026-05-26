import { Component } from '@angular/core';
import { FilterSupport } from './Support/Filter';
import { ChatSupport } from './Support/Chat';

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [FilterSupport, ChatSupport],
  template: `
    <div class="min-h-screen pt-24 px-6 md:px-12 bg-transparent transition-colors duration-500 relative overflow-hidden">
      <!-- Animated Background elements (matching home) -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none opacity-30 dark:opacity-50 mix-blend-multiply dark:mix-blend-screen">
        <div class="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] bg-violet-400/40 rounded-full blur-[100px] animate-pulse"></div>
        <div class="absolute top-[20%] -right-[10%] w-[50vw] h-[50vw] bg-amber-200/40 rounded-full blur-[100px] animate-pulse delay-700"></div>
        <div class="absolute -bottom-[20%] left-[20%] w-[70vw] h-[70vw] bg-rose-300/30 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div class="max-w-7xl mx-auto grid lg:grid-cols-[1fr_2fr] gap-12 pb-32 relative z-10">
        <app-support-filter></app-support-filter>
        <app-support-chat></app-support-chat>
      </div>
    </div>
  `
})
export class Support {}
