import { Routes } from '@angular/router';
import { AuthPage } from './pages/auth/auth.page';
import { Login } from './components/login/login';

export const AuthRoutes: Routes = [
  {
    path: '',
    component: AuthPage,
    children: [
        {
            path: 'login',
            component: Login
        },
        
    ]
  }
];