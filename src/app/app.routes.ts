import { Routes } from '@angular/router';
import { loginGuard } from './core/guards/login-guard';
import { Dashboard } from './features/auth/pages/dashboard/dashboard';

export const routes: Routes = [
    {
        path: '',
        component:Dashboard,
        canActivate:[loginGuard]
    },

    {
        path: 'auth',
        loadChildren: () => import('./features/auth/auth.routes').then(m => m.AuthRoutes)
    }
];
