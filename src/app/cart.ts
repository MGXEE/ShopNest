import { Injectable } from '@angular/core';
import { proInterface } from './proInterface';

@Injectable({
  providedIn: 'root',
})
export class Cart3 {
  private cart: proInterface[] = [];

  AddToCart(product: proInterface) {
    let expro = this.cart.find((val) => val.id === product.id);
    if (expro) {
      expro.quantity++;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
  }

  getCart() {
    return this.cart;
  }

  caltotal() {
    let total = 0;
    for (let value of this.cart) {
      total = total + value.price * value.quantity;
    }
    return total;
  }
  constructor() {}
}
