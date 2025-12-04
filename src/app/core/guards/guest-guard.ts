import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../shared/service/auth.service';
import { inject } from '@angular/core';
import { PAGES_ROUTES } from '../constants';


export const guestGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);
  const router = inject(Router);
  
  if (authService.isAtuhentacted()){
    router.navigate([PAGES_ROUTES.DASHBOARD]);
    return false;
  }

  return true;
};
