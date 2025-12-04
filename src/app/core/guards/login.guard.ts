import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../shared/service/auth.service';
import { inject } from '@angular/core';

import { AUTH_ROUTES } from '../constants/routes.constants';

export const loginGuard: CanActivateFn = (route, state) => {

  const authServcie = inject(AuthService);
  const router = inject(Router);

  if (!authServcie.isAtuhentacted()){
    router.navigate([AUTH_ROUTES.LOGIN]);
    return false;
  }
  
  return true;
};
