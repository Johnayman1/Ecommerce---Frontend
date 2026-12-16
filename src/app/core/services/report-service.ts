import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { env } from '../../../../environment/env';
import { IRes } from '../models/response.model';
import { LoginService } from './login-service';
import { ISalesReport } from '../models/report.model';

@Injectable({
  providedIn: 'root',
})
export class ReportService {
  private _apiURL = `${env.apiUrl}report`;
  private _http = inject(HttpClient);

  getSalesReport(startDate?: string, endDate?: string) {
    let params = new HttpParams();
    if (startDate) {
      params = params.set('startDate', startDate);
    }
    if (endDate) {
      params = params.set('endDate', endDate);
    }
    return this._http.get<IRes<ISalesReport[]>>(`${this._apiURL}/sales-report`, { params });
  }
}
