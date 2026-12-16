import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { env } from '../../../../environment/env';
import { BehaviorSubject, tap } from 'rxjs';
import { IDecodedToken, ILoginData } from '../models/auth.model';
import { Router } from '@angular/router';
import { IRes } from '../models/response.model';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private loginData = new BehaviorSubject<IDecodedToken | null>(null);
  private _http = inject(HttpClient);
  private _apiUrl = env.apiUrl + 'auth/login';
  private _router = inject(Router);

  login(loginData: ILoginData) {
    return this._http.post<IRes<string>>(this._apiUrl, loginData).pipe(
      tap((res) => {
        const token = res.data;
        this.storeToken(token);
        const decoded = this.decodeToken(token);
        if (decoded) {
          this.setLoginData(decoded);
          if (decoded.role == 'admin') {
            this._router.navigate(['/dashboard']);
          } else {
            this._router.navigate(['/']);
          }
        }
      }),
    );
  }

  checkIfLogedIn() {
    const token = this.getToken();
    if (token) {
      const decoded = this.decodeToken(token);
      if (decoded) {
        if (decoded.exp * 1000 > Date.now()) {
          this.loginData.next(decoded);
        }
      }
    }
  }

  checkIfLogedInWithRole(role: string) {
    const token = this.getToken();
    if (token) {
      const decoded = this.decodeToken(token);
      if (decoded) {
        console.log(decoded.exp, Date.now());

        if (decoded.exp * 1000 > Date.now()) {
          if (role === decoded.role) {
            return true;
          }
        }
      }
    }
    return false;
  }

  getTokenAfterCheck() {
    const token = this.getToken();
    if (token) {
      const decoded = this.decodeToken(token);
      if (decoded) {
        if (decoded.exp * 1000 > Date.now()) {
          return token;
        }
      }
    }
    return null;
  }

  logout() {
    this.deleteToken();
    this.loginData.next(null);
  }

  getUserData() {
    return this.loginData.asObservable();
  }

  private setLoginData(data: IDecodedToken | null) {
    this.loginData.next(data);
  }

  private tokenKey = 'token';

  private storeToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  private getToken() {
    return localStorage.getItem(this.tokenKey);
  }

  private deleteToken() {
    localStorage.removeItem(this.tokenKey);
  }

  private decodeToken(token: string): IDecodedToken | null {
    try {
      const decoded = jwtDecode<IDecodedToken>(token);
      return decoded;
    } catch (err) {
      console.log(err);
      return null;
    }
  }
}
