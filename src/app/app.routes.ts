import { Routes } from '@angular/router';
import { Home } from './Pages/home';
import { Catalog } from './Pages/Catalog';
import { Support } from './Pages/Support';
import { User } from './Pages/User';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'catalog', component: Catalog },
  { path: 'support', component: Support },
  { path: 'user', component: User },
  { path: '**', redirectTo: '' }
];
