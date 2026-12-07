import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { LocalStorage } from '../services/local-storage';
import { environment } from '../../../environments/environment.development';

export const authInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
    const _storage = inject(LocalStorage);
    const token = _storage.getToken();
    if(token && req.url.startsWith(environment.apiUrl)){
           req = req.clone({
            setHeaders: {
              Authorization: `Bearer ${token}`,
            }
           });
    }
    
  return next(req);
};
