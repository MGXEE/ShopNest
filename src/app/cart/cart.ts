import { Component } from '@angular/core';
import { proInterface } from '../proInterface';
import { Cart3 } from '../cart';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  cart: proInterface[] = [];
  total: number = 0;
  serviceFee: number = 0;
  subtotalWithService: number = 0;
  discountedTotal: number = 0;
  discountAmount: number = 0;

  constructor(private cartService: Cart3) {
    this.cart = this.cartService.getCart();
    this.calculateBill();
  }

  calculateBill() {
    this.total = this.cartService.caltotal();
    this.serviceFee = this.total * 0.1;
    this.subtotalWithService = this.total + this.serviceFee;

    if (this.total > 40) {
      this.discountAmount = this.subtotalWithService * 0.15;
      this.discountedTotal = this.subtotalWithService - this.discountAmount;
    } else {
      this.discountAmount = 0;
      this.discountedTotal = this.subtotalWithService;
    }
  }
}
