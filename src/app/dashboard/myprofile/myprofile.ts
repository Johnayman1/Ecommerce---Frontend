import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { LoginService } from '../../core/services/login-service';
import { IUser } from '../../core/models/user.model';

@Component({
  selector: 'app-myprofile',
  imports: [],
  templateUrl: './myprofile.html',
  styleUrl: './myprofile.css',
})
export class Myprofile implements OnInit {
  private _loginService = inject(LoginService);
  private cdr = inject(ChangeDetectorRef);

  name = '';
  role = '';

  loading = true;

  ngOnInit(): void {
    this._loginService.getUserData().subscribe({
      next: (res) => {
        this.name = res?.name ? res.name : '';
        this.role = res?.role ? res.role : 'user';
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }
}
