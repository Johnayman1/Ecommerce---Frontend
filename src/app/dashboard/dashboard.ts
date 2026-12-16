import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Header } from './shared/header/header';
import { LoginService } from '../core/services/login-service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet,RouterLink,RouterLinkActive],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private _loginService = inject(LoginService);
  name = '';
  ngOnInit(): void {
    this._loginService.getUserData().subscribe((data) => {
      if (data) {
        this.name = data.name;
      } else {
        this.name = '';
      }
    });
  }

  logout() {
    this._loginService.logout();
  }
}
