import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LoginService } from '../../core/services/login-service';
import { CartService } from '../../core/services/cart-service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private _loginService = inject(LoginService);
  private _cartService = inject(CartService);

  onSubmit(form: NgForm) {
    if (form.invalid) return;

    this._loginService.login(form.value).subscribe({
      next: (res) => {
        console.log('Login successful', res);
        this._loginService.checkIfLogedIn();
        this._cartService.syncGuestCart()?.subscribe({
          next: () => {
            this._cartService.clearGuestCart();
          },
          error: (err) => {
            console.log('Cart synchronization failed:', err);
          },
        });
      },
      error: (err) => {
        console.log('Login failed', err);
      },
    });
  }
}
