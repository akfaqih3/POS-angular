import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { API_ENDPOINTS ,AUTH_KEYS} from '../../../core/constants';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class 
LoginService {
  httpClient: HttpClient = inject(HttpClient);

  login(email: string, password: string): Observable<any>{
      return this.httpClient.post<any>(
        API_ENDPOINTS.LOGIN,
      {
        email: email,
        password: password
      },
    ).pipe(
      tap(
        (response:any)=>{
          localStorage.setItem(AUTH_KEYS.ACCESS_TOKEN,response.access)
          localStorage.setItem(AUTH_KEYS.REFRESH_TOKEN,response.refresh)
        }
      )
    )
    ;

  }
  
}
