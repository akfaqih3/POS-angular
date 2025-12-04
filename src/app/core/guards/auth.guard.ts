import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../shared/service/auth.service';
import { inject } from '@angular/core';

import { PAGES_ROUTES,AUTH_ROUTES } from '../constants/routes.constants';

export const authGuard: CanActivateFn = (route, state) => {

  const authServcie = inject(AuthService);
  const router = inject(Router);

  if (!authServcie.isAtuhentacted()){
    router.navigate([`${PAGES_ROUTES.AUTH}/${AUTH_ROUTES.LOGIN}`]);
    return false;
  }
  
  return true;
};
