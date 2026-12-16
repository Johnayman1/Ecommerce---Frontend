import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ICartItem } from '../../core/models/cart.model';
import { CartService } from '../../core/services/cart-service';
import { env } from '../../../../environment/env';
import { OrderService } from '../../core/services/order-service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout implements OnInit {
  private cdr = inject(ChangeDetectorRef);
  items: ICartItem[] = [];

  address = '';
  phone = '';

  loading = true;
  submitting = false;
  errorMessage = '';

  staticURL = env.staticUrl;

  private _cartService = inject(CartService);
  private _orderService = inject(OrderService);
  private _router = inject(Router);

  ngOnInit(): void {
    if (!this._cartService.isLoggedIn()) {
      this._router.navigate(['/login']);
      return;
    }

    this.loadCart();
  }

  loadCart(): void {
    this._cartService.getCart().subscribe({
      next: (res) => {
        this.items = res.data.items.filter((item) => item.product && !item.product.isDeleted);

        this.loading = false;

        if (this.items.length === 0) {
          this._router.navigate(['/cart']);
        }
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Failed to load your cart';
      },
    });
  }

  get subtotal(): number {
    return this.items.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  placeOrder(): void {
    if (!this.address.trim() || !this.phone.trim()) {
      this.errorMessage = 'Please enter your address and phone number';
      return;
    }

    if (this.items.length === 0) {
      this.errorMessage = 'Your cart is empty';
      return;
    }

    this.submitting = true;
    this.errorMessage = '';

    const orderData = {
      address: this.address.trim(),
      phone: this.phone.trim(),
    };

    this._orderService.checkout(orderData).subscribe({
      next: (res) => {
        this.submitting = false;

        alert('Your order has been placed successfully!');

        this._router.navigate(['/orders']);
      },
      error: (err) => {
        this.submitting = false;
        this.errorMessage = err.error?.message || 'Something went wrong. Please try again.';
      },
    });
  }
}
