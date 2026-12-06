import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';


@Injectable({
  providedIn: 'root',
})
export class LoginService {

  private readonly _http = inject(HttpClient);
  private readonly _baseUrl = environment.apiUrl;

  login(data:any) {
    debugger
    const url = `${this._baseUrl}Auth/Login`;
    return this._http.post<any>(url, data);
  }

  registerUser(data:any){
     const url = `${this._baseUrl}Auth/RegisterUser`;
     return this._http.post<any>(url, data);
  }
}