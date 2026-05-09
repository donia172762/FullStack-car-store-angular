import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { CartItem } from '../../models/cart-item';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
  cartItems: CartItem[] = [];

  fullName: string = '';
  address: string = '';
  cardNumber: string = '';

  constructor(
    private cartService: CartService,
    private router: Router
  ) {
    this.cartItems = this.cartService.getCartItems();
  }

  getTotal(): number {
    return this.cartService.getCartTotal();
  }

  updateQuantity(productId: number, quantity: number): void {
    this.cartService.updateQuantity(productId, Number(quantity));
    this.cartItems = this.cartService.getCartItems();
  }

  removeItem(productId: number): void {
    this.cartService.removeFromCart(productId);
    this.cartItems = this.cartService.getCartItems();
  }

  submitOrder(): void {
    if (
      this.fullName.length < 3 ||
      this.address.length < 6 ||
      this.cardNumber.length < 8 ||
      !/^[0-9]+$/.test(this.cardNumber)
    ) {
      return;
    }

    const total = this.getTotal();
    const name = this.fullName;

    localStorage.setItem('lastOrderItems', JSON.stringify(this.cartItems));
    localStorage.setItem('lastOrderTotal', JSON.stringify(total));

    this.cartService.clearCart();

    this.router.navigate(['/confirmation'], {
      queryParams: {
        name,
        total
      }
    });
  }
}