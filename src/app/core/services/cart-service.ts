import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { LoginService } from './login-service';
import { env } from '../../../../environment/env';
import { ICart, IGuestCartItem } from '../models/cart.model';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private _http = inject(HttpClient);
  private _loginService = inject(LoginService);

  private _apiURL = `${env.apiUrl}cart`;
  private guestCartKey = 'guestCart';

  isLoggedIn(): boolean {
    return !!this._loginService.getTokenAfterCheck();
  }

  getGuestCart(): IGuestCartItem[] {
    return JSON.parse(localStorage.getItem(this.guestCartKey) || '[]');
  }

  saveGuestCart(cart: IGuestCartItem[]): void {
    localStorage.setItem(this.guestCartKey, JSON.stringify(cart));
  }

  addGuestItem(product: any, quantity = 1): void {
    const cart = this.getGuestCart();

    const existingItem = cart.find((item) => item.productId === product._id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        productId: product._id,
        quantity,
        price: product.price,
        name: product.name,
        imgUrl: product.imgUrl,
        slug: product.slug,
      });
    }

    this.saveGuestCart(cart);
  }

  getCart() {
    return this._http.get<{ message: string; data: ICart }>(this._apiURL);
  }

  addItem(productId: string, quantity = 1) {
    return this._http.post<{ message: string; data: ICart }>(`${this._apiURL}/add`, {
      productId,
      quantity,
    });
  }

  updateQuantity(productId: string, quantity: number) {
    return this._http.patch<{ message: string; data: ICart }>(
      `${this._apiURL}/quantity/${productId}`,
      { quantity },
    );
  }

  acceptPriceChange(productId: string) {
    return this._http.patch<{ message: string; data: ICart }>(
      `${this._apiURL}/price/${productId}`,
      {},
    );
  }

  removeItem(productId: string) {
    return this._http.delete<{ message: string; data: ICart }>(`${this._apiURL}/${productId}`);
  }

  syncGuestCart() {
    const guestCart = this.getGuestCart();

    if (!guestCart.length) {
      return null;
    }

    return this._http.post<{ message: string; data: ICart }>(`${this._apiURL}/sync`, {
      items: guestCart,
    });
  }

  clearGuestCart(): void {
    localStorage.removeItem(this.guestCartKey);
  }
}
