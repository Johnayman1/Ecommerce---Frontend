import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { env } from '../../../../environment/env';
import { IFaq } from '../models/faq.model';
import { IRes } from '../models/response.model';
import { LoginService } from './login-service';

@Injectable({
  providedIn: 'root',
})
export class FaqService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiUrl + 'faq';

  getAllFaqs() {
    return this._http.get<IRes<IFaq[]>>(this._apiURL);
  }

  addFaq(faq: { question: string; answer: string; order: number }) {
    return this._http.post(this._apiURL, faq);
  }
  updateFaq(id: string, faq: { question: string; answer: string; order: number }) {
    return this._http.put(`${this._apiURL}/${id}`, faq);
  }
  deleteFaq(id: string) {
    return this._http.delete(`${this._apiURL}/${id}`);
  }
}
