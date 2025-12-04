import { Component, inject, signal, Signal } from '@angular/core';
import { FormControl, FormsModule, NgModel, ReactiveFormsModule } from '@angular/forms';
import { email } from '@angular/forms/signals';
import { LoginService } from '../../services/login.service';
import { AuthService } from '../../../../shared/service/auth.service';
import { Router } from '@angular/router';
import { PAGES_ROUTES } from '../../../../core/constants';



@Component({
  selector: 'app-login',
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
   
  LoginService: LoginService = inject(LoginService);
  router = inject(Router);

  email: FormControl = new FormControl('');
  password: FormControl = new FormControl('');

  isloading = signal<boolean>(false);

  submit():void{

    this.isloading.set(true);

    this.LoginService.login(
      this.email.value,
      this.password.value
    ).subscribe({
      next:()=>{
        console.log("success");
        this.router.navigate([PAGES_ROUTES.DASHBOARD]);
      },
      error:()=>{
        console.log("error");
        this.isloading.set(false);
      },
      complete:()=>{
        this.isloading.set(false);
      }
    });
    
  }

}
