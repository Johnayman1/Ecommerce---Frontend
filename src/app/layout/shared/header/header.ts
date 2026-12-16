import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LoginService } from '../../../core/services/login-service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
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
