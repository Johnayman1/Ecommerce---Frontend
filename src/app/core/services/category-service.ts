import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { env } from '../../../../environment/env';
import { IRes } from '../models/response.model';
import { ICategory } from '../models/category.model';
import { LoginService } from './login-service';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiUrl + 'category';

  getAllCategories() {
    return this._http.get<IRes<ICategory[]>>(this._apiURL);
  }

  getCategoryBySlug(slug: string) {
    return this._http.get<IRes<ICategory>>(this._apiURL + `/${slug}`);
  }

  addCategory(category: { name: string; isActive: boolean }) {
    return this._http.post(`${this._apiURL}`, category);
  }

  updateCategory(id: string, category: { name: string; isActive: boolean }) {
    return this._http.put(`${this._apiURL}/${id}`, category);
  }

  deleteCategory(id: string) {
    return this._http.delete(`${this._apiURL}/${id}`);
  }
}
