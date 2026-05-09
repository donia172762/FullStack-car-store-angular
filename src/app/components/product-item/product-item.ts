import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { Product } from '../../models/product';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-product-item',
  imports: [RouterLink, FormsModule],
  templateUrl: './product-item.html',
  styleUrl: './product-item.css'
})
export class ProductItem {
  @Input() product!: Product;
  @Output() addedToCart = new EventEmitter<{ product: Product; quantity: number }>();

  quantity: number = 1;

  constructor(private cartService: CartService) {}

  addToCart(): void {
    this.cartService.addToCart(this.product, Number(this.quantity));
    this.addedToCart.emit({ product: this.product, quantity: Number(this.quantity) });
  }
}