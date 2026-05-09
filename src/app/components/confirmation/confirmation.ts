import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CartItem } from '../../models/cart-item';

@Component({
  selector: 'app-confirmation',
  imports: [RouterLink, CommonModule],
  templateUrl: './confirmation.html',
  styleUrl: './confirmation.css'
})
export class Confirmation implements OnInit {
  customerName: string = '';
  total: number = 0;
  orderItems: CartItem[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.customerName = this.route.snapshot.queryParamMap.get('name') || 'Customer';
    this.total = Number(this.route.snapshot.queryParamMap.get('total')) || 0;

    const savedOrder = localStorage.getItem('lastOrderItems');

    if (savedOrder) {
      this.orderItems = JSON.parse(savedOrder);
    }
  }
}