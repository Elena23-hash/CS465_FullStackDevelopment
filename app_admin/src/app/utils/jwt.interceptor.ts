import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { BROWSER_STORAGE } from '../storage';

// Adds the JWT to every API request, except login and register
export const jwtInterceptor: HttpInterceptorFn = (request, next) => {
  const storage = inject(BROWSER_STORAGE);
  const token = storage.getItem('travlr-token');
  const isAuthAPI =
    request.url.endsWith('/login') || request.url.endsWith('/register');

  if (token && !isAuthAPI) {
    const authReq = request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
    return next(authReq);
  }
  return next(request);
};
