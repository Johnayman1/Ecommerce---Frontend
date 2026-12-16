import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from '../services/login-service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const _loginService = inject(LoginService);
  const _router = inject(Router);
  if (
    _loginService.checkIfLogedInWithRole('user') ||
    _loginService.checkIfLogedInWithRole('admin')
  ) {
    return true;
  }
  _router.navigate(['/login']);
  return false;
};
