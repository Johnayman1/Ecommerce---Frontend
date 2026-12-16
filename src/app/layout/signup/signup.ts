import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { SignupService } from '../../core/services/signup-service';
import { LoginService } from '../../core/services/login-service';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-signup',
  imports: [FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  private _signupService = inject(SignupService);
  private _loginService = inject(LoginService);

  onSubmit(form: NgForm) {
    if (form.invalid) return;

    const userData = {
      name: form.value.name,
      email: form.value.email,
      phone: form.value.phone,
      password: form.value.password,
      ...(form.value.label?.trim() || form.value.address?.trim()
        ? { address: form.value.address }
        : {}),
    };

    this._signupService
      .signup(userData)
      .pipe(
        switchMap(() =>
          this._loginService.login({
            email: userData.email,
            password: userData.password,
          }),
        ),
      )
      .subscribe({
        next: (res) => {
          console.log('Signup successful', res);
        },
        error: (err) => {
          console.log('Signup failed', err);
        },
      });
  }
}
