import { inject, Injectable } from '@angular/core';
import { IProduct, IProductsRes } from '../models/product.model';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { env } from '../../../../environment/env';
import { IRes } from '../models/response.model';
import { LoginService } from './login-service';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiUrl + 'products';
  private _loginService = inject(LoginService);

  getAllProducts() {
    return this._http.get<IProductsRes>(this._apiURL);
  }

  getNewArrivals() {
    return this._http.get<IProductsRes>(`${this._apiURL}/new-arrivals`);
  }

  getBestSellers() {
    return this._http.get<IProductsRes>(`${this._apiURL}/best-sellers`);
  }

  getProductBySlug(slug: string) {
    return this._http.get<IRes<IProduct>>(this._apiURL + `/${slug}`);
  }

  getRelatedProducts(slug: string) {
    return this._http.get<IRes<IProduct[]>>(this._apiURL + `/related/${slug}`);
  }

  addProduct(product: FormData) {
    return this._http.post(`${this._apiURL}`, product);
  }

  updateProduct(id: string, product: FormData) {
    return this._http.put(`${this._apiURL}/${id}`, product);
  }

  deleteProduct(id: string) {
    return this._http.delete(`${this._apiURL}/${id}`);
  }
}
