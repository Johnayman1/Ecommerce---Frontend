import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CartService } from '../../core/services/cart-service';
import { ICartItem, IGuestCartItem } from '../../core/models/cart.model';
import { CommonModule } from '@angular/common';
import { env } from '../../../../environment/env';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CommonModule,RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  private _cartService = inject(CartService);
  private cdr = inject(ChangeDetectorRef);

  items: ICartItem[] = [];
  guestItems: IGuestCartItem[] = [];
  loading = false;
  LoggedIn = false;
  staticURL = env.staticUrl;

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.LoggedIn = this._cartService.isLoggedIn();

    if (!this.LoggedIn) {
      this.guestItems = this._cartService.getGuestCart();
      this.items = [];
      return;
    }
    if (!this._cartService.isLoggedIn()) {
      this.guestItems = this._cartService.getGuestCart();
      this.items = [];
      return;
    }

    this.loading = true;

    this._cartService.getCart().subscribe({
      next: (res) => {
        this.items = res.data.items.filter((item) => item.product && !item.product.isDeleted);

        this.loading = false;
        this.checkNextPriceChange();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
        this.loading = false;
      },
    });
  }

  checkNextPriceChange(): void {
    const changedItem = this.items.find((item) => item.price !== item.product.price);

    if (!changedItem) return;

    const oldPrice = changedItem.price;
    const newPrice = changedItem.product.price;

    const accepted = confirm(
      `The price of ${changedItem.product.name} has changed.\n\n` +
        `Previous price: ${oldPrice} EGP\n` +
        `New price: ${newPrice} EGP\n\n` +
        `Do you want to keep this product at the new price?`,
    );

    if (accepted) {
      this._cartService.acceptPriceChange(changedItem.product._id).subscribe({
        next: () => this.loadCart(),
        error: (err) => {
          alert(err.error?.message || 'Could not update product price');
        },
      });
    } else {
      this._cartService.removeItem(changedItem.product._id).subscribe({
        next: () => this.loadCart(),
        error: (err) => {
          alert(err.error?.message || 'Could not remove product');
        },
      });
    }
  }

  updateQuantity(item: ICartItem, quantity: number): void {
    if (quantity < 1 || quantity > item.product.stock) return;

    this._cartService.updateQuantity(item.product._id, quantity).subscribe({
      next: (res) => {
        this.items = res.data.items.filter(
          (cartItem) => cartItem.product && !cartItem.product.isDeleted,
        );
        this.cdr.detectChanges();
      },
      error: (err) => {
        alert(err.error?.message || 'Could not update quantity');
      },
    });
  }

  removeItem(productId: string): void {
    this._cartService.removeItem(productId).subscribe({
      next: (res) => {
        this.items = res.data.items.filter((item) => item.product && !item.product.isDeleted);
        this.cdr.detectChanges();
      },
      error: (err) => {
        alert(err.error?.message || 'Could not remove product');
      },
    });
  }

  get total(): number {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  removeGuestItem(productId: string): void {
    this.guestItems = this.guestItems.filter((item) => item.productId !== productId);

    this._cartService.saveGuestCart(this.guestItems);
    this.cdr.detectChanges();
  }

  updateGuestQuantity(item: IGuestCartItem, quantity: number): void {
    if (quantity < 1) return;

    item.quantity = quantity;

    this._cartService.saveGuestCart(this.guestItems);
    this.cdr.detectChanges();
  }

  get guestTotal(): number {
    return this.guestItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }
}
