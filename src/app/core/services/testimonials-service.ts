import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { env } from '../../../../environment/env';
import { ITestimonial } from '../models/testimonial';
import { LoginService } from './login-service';
import { IRes } from '../models/response.model';

@Injectable({
  providedIn: 'root',
})
export class TestimonialsService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiUrl + 'testimonials';

  getApprovedTestimonials() {
    return this._http.get<IRes<ITestimonial[]>>(this._apiURL);
  }

  getAllTestimonials() {
    return this._http.get<IRes<ITestimonial[]>>(`${this._apiURL}`);
  }

  addTestimonials(product: FormData) {
    return this._http.post(`${this._apiURL}`, product);
  }

  toggleApproval(id: string) {
    return this._http.put(`${this._apiURL}/${id}`, {});
  }

  deleteTestimonial(id: string) {
    return this._http.delete(`${this._apiURL}/${id}`);
  }
}