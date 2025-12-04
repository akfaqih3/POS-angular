import { Injectable } from '@angular/core';
import { AUTH_KEYS } from '../../core/constants';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  isAtuhentacted(): boolean{
    return !!localStorage.getItem(AUTH_KEYS.ACCESS_TOKEN);
  }

  logout(): void{
    localStorage.removeItem(AUTH_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(AUTH_KEYS.REFRESH_TOKEN);
  }
  
}
