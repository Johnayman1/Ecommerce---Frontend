import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './shared/footer/footer';
import { LoginService } from './core/services/login-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  protected readonly title = signal('E-Commerce');
  private _loginService = inject(LoginService)

  ngOnInit(): void {
    this._loginService.checkIfLogedIn();
  }
}
