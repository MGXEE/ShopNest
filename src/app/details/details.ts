import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { log } from 'console';
import { proInterface } from '../proInterface';
import { productsInfo } from '../productsinfo';
import { Cart3 } from '../cart';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  product: proInterface | undefined;
  constructor(private route: ActivatedRoute, private cartservice: Cart3) {
    let productID = Number(this.route.snapshot.params['id']);
    this.product = productsInfo.find((val) => val.id === productID);
  }

  AddToCart() {
    if (this.product) {
      this.cartservice.AddToCart(this.product!);
      alert('Product added to cart');
    } else {
      alert('Product not found');
    }
  }
}
