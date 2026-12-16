import { inject, Injectable } from '@angular/core';
import { env } from '../../../../environment/env';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { LoginService } from './login-service';
import { IRes } from '../models/response.model';
import { IOrder } from '../models/order.model';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private _apiURL = `${env.apiUrl}orders`;
  private _http = inject(HttpClient);

  getAllOrders() {
    return this._http.get<IRes<IOrder[]>>(this._apiURL);
  }

  checkout(data: { address: string; phone: string }) {
    return this._http.post(`${this._apiURL}`, data);
  }

  updateStatus(id: string, status: string) {
    return this._http.put(`${this._apiURL}/${id}/`, { status });
  }
}
