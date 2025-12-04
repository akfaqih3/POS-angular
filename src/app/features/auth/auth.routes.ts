import { Routes } from '@angular/router';
import { AuthPage } from './pages/auth/auth.page';
import { Login } from './components/login/login';
import { AUTH_ROUTES } from '../../core/constants';

export const AuthRoutes: Routes = [
  {
    path: '',
    component: AuthPage,
    children: [
        {
            path: AUTH_ROUTES.LOGIN,
            component: Login
        },    
    ]
  }
];