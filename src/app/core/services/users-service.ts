import { inject, Injectable } from '@angular/core';
import { IRes } from '../models/response.model';
import { INewUser, IUser } from '../models/user.model';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { env } from '../../../../environment/env';
import { LoginService } from './login-service';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiUrl + 'users';

  getAllUsers() {
    return this._http.get<IRes<IUser[]>>(this._apiURL);
  }
}
