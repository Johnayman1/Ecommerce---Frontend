import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { env } from '../../../../environment/env';
import { ISubCategory } from '../models/sub-category';
import { IRes } from '../models/response.model';
import { LoginService } from './login-service';

@Injectable({
  providedIn: 'root',
})
export class SubCategoryService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiUrl + 'sub-category';
  private _loginService = inject(LoginService);

  getAllSubCategories() {
    return this._http.get<IRes<ISubCategory[]>>(this._apiURL);
  }

  getCategoryBySlug(slug: string) {
    return this._http.get<IRes<ISubCategory>>(this._apiURL + `/${slug}`);
  }

  addSubCategory(subCategory: { name: string; isActive: boolean }) {
    return this._http.post(`${this._apiURL}`, subCategory);
  }

  updateSubCategory(id: string, subCategory: { name: string; isActive: boolean }) {
    return this._http.put(`${this._apiURL}/${id}`, subCategory);
  }

  deleteSubCategory(id: string) {
    return this._http.delete(`${this._apiURL}/${id}`);
  }
}
