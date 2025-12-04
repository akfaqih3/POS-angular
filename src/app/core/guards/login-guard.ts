import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../shared/service/auth.service';
import { inject } from '@angular/core';

export const loginGuard: CanActivateFn = (route, state) => {

  const authServcie = inject(AuthService);
  const router = inject(Router);

  if (!authServcie.isAtuhentacted()){
    router.navigate(['/auth/login']);
    return false;
  }
  
  return true;
};
