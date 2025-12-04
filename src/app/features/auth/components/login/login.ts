import { Component, inject, signal, Signal } from '@angular/core';
import { FormControl, FormsModule, NgModel, ReactiveFormsModule } from '@angular/forms';
import { email } from '@angular/forms/signals';
import { LoginService } from '../../services/login.service';
import { AuthService } from '../../../../shared/service/auth.service';


@Component({
  selector: 'app-login',
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
   
  LoginService: LoginService = inject(LoginService);

  email: FormControl = new FormControl('');
  password: FormControl = new FormControl('');

  isloading = signal<boolean>(false);

  submit():void{
    this.isloading.set(true);
    this.LoginService.login(
      this.email.value,
      this.password.value
    );
    this.isloading.set(false);
    
  }

}
