import { Component } from '@angular/core';
import { FormUser } from './User/Form';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [FormUser],
  template: `
    <div class="min-h-screen pt-24 flex items-center justify-center bg-stone-50 dark:bg-black transition-colors duration-500">
      <div class="w-full max-w-xl px-6 pb-32">
        <app-user-form></app-user-form>
      </div>
    </div>
  `
})
export class User {}
