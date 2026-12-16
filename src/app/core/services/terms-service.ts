import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { env } from '../../../../environment/env';
import { IRes } from '../models/response.model';
import { ITermsAndConditions } from '../models/terms-conditions.model';
import { LoginService } from './login-service';

@Injectable({
  providedIn: 'root',
})
export class TermsService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiUrl + 'terms-conditions';
  private _loginService = inject(LoginService);

  getAllTerms() {
    return this._http.get<IRes<ITermsAndConditions>>(this._apiURL);
  }

  addTerm(data: any) {
    return this._http.post<any>(this._apiURL, data);
  }

  updateTerm(id: string, data: any) {
    return this._http.put<any>(`${this._apiURL}/${id}`, data);
  }

  activateTerm(id: string) {
    return this._http.patch<any>(`${this._apiURL}/activate/${id}`, {});
  }

  deleteTerm(id: string) {
    return this._http.delete(`${this._apiURL}/${id}`);
  }
}
