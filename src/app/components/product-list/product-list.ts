import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product';
import { ProductItem } from '../product-item/product-item';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, ProductItem],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];

  brands: string[] = [];
  selectedBrand: string = 'All';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe((data) => {
      this.products = data;
      this.filteredProducts = data;

      this.brands = ['All', ...new Set(data.map((product) => product.brand))];
    });
  }

  filterByBrand(brand: string): void {
    this.selectedBrand = brand;

    if (brand === 'All') {
      this.filteredProducts = this.products;
    } else {
      this.filteredProducts = this.products.filter(
        (product) => product.brand === brand
      );
    }
  }

  onAddedToCart(event: { product: Product; quantity: number }): void {
    // Parent receives notification from child via @Output EventEmitter
    // Additional parent-level logic can be added here if needed
  }
}