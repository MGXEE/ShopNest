import { Component } from '@angular/core';
import { proInterface } from '../proInterface';
import { productsInfo } from '../productsinfo';
import { RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';
import { Cart3 } from '../cart';

@Component({
  selector: 'app-products',
  imports: [RouterLink, NgClass],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  HTMLproducts: proInterface[] = productsInfo;

  constructor(private CartService: Cart3) {}

  AddToCart(product: proInterface) {
    this.CartService.AddToCart(product);
    alert('Product added to cart');
  }
}
