import { Routes } from '@angular/router';
import path from 'path';
import { Home } from './home/home';
import { Cart } from './cart/cart';
import { Details } from './details/details';
import { Products } from './products/products';
import { About } from './about/about';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'cart', component: Cart },
  { path: 'about', component: About },
  { path: 'details/:id', component: Details },
  { path: 'products', component: Products },
];
