import { HttpInterceptorFn } from '@angular/common/http';
import { LoginService } from '../services/login-service';
import { inject } from '@angular/core';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const _authService = inject(LoginService);
  const token = _authService.getTokenAfterCheck();
  if (token) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
    return next(cloned);
  }

  return next(req);
};
