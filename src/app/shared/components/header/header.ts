import { Component, inject } from '@angular/core';
import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  authService: AuthService = inject(AuthService);


  Logout(){
    this.authService.logout();
    location.reload();
  }

}
