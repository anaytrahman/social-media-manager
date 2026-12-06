import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class GlobalService {
    readonly baseUrl = environment.apiUrl;
    readonly _http = inject(HttpClient);

    

}
