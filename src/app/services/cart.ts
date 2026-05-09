import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

import { Product } from '../models/product';
import { CartItem } from '../models/cart-item';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: CartItem[] = [];
  private storageKey = 'autoMarketCart';
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    this.isBrowser = isPlatformBrowser(this.platformId);

    if (this.isBrowser) {
      const savedCart = localStorage.getItem(this.storageKey);

      if (savedCart) {
        this.cartItems = JSON.parse(savedCart);
      }
    }
  }

  private saveCart(): void {
    if (this.isBrowser) {
      localStorage.setItem(this.storageKey, JSON.stringify(this.cartItems));
    }
  }

  addToCart(product: Product, quantity: number): void {
    const existingItem = this.cartItems.find(
      (item) => item.product.id === product.id
    );

    if (existingItem) {
      existingItem.quantity += Number(quantity);
    } else {
      this.cartItems.push({
        product,
        quantity: Number(quantity)
      });
    }

    this.saveCart();

    if (this.isBrowser) {
      alert(`${product.name} has been added to your cart.`);
    }
  }

  getCartItems(): CartItem[] {
    return this.cartItems;
  }

  getCartCount(): number {
    return this.cartItems.reduce(
      (count, item) => count + Number(item.quantity),
      0
    );
  }

  removeFromCart(productId: number): void {
    const removedItem = this.cartItems.find(
      (item) => item.product.id === productId
    );

    this.cartItems = this.cartItems.filter(
      (item) => item.product.id !== productId
    );

    this.saveCart();

    if (this.isBrowser && removedItem) {
      alert(`${removedItem.product.name} has been removed from your cart.`);
    }
  }

  updateQuantity(productId: number, quantity: number): void {
    const item = this.cartItems.find(
      (cartItem) => cartItem.product.id === productId
    );

    if (item) {
      item.quantity = Number(quantity);
      this.saveCart();
    }
  }

  getCartTotal(): number {
    return this.cartItems.reduce((total, item) => {
      return total + item.product.price * Number(item.quantity);
    }, 0);
  }

  clearCart(): void {
    this.cartItems = [];

    if (this.isBrowser) {
      localStorage.removeItem(this.storageKey);
    }
  }
}