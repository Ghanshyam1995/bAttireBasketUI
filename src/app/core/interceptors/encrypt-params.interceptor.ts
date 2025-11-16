import { HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { HttpParams } from '@angular/common/http';

export const encryptParamsInterceptor: HttpInterceptorFn = (req, next) => {
  // Only encrypt query parameters for GET requests
  if (req.method === 'GET' && req.params && req.params.keys().length > 0) {
    const params = req.params;
    const encryptedParams: { [key: string]: string } = {};

    params.keys().forEach(key => {
      const value = params.get(key);
      if (value) {
        // Encrypt using btoa
        encryptedParams[key] = btoa(value);
      }
    });

    // Create new HttpParams with encrypted values
    let newParams = new HttpParams();
    Object.keys(encryptedParams).forEach(key => {
      newParams = newParams.set(key, encryptedParams[key]);
    });

    const clonedReq = req.clone({
      params: newParams
    });

    return next(clonedReq);
  }

  return next(req);
};
