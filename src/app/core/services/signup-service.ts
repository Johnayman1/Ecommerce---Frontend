import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {env} from "../../../../environment/env"
import { INewUser, IUser } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class SignupService {
  private _http = inject(HttpClient);
  private _apiUrl = env.apiUrl + 'auth/signup';

  signup(user : INewUser){
    return this._http.post(this._apiUrl , user)
  }
}
