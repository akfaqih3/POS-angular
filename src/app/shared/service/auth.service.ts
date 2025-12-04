import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  isAtuhentacted(): boolean{
    return !!localStorage.getItem("auth_token");
  }
  
}
