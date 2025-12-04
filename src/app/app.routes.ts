import { Routes } from '@angular/router';
import { loginGuard } from './core/guards/login.guard';
import { Dashboard } from './features/auth/pages/dashboard/dashboard';
import { PAGES_ROUTES } from './core/constants';

export const routes: Routes = [

    {
        path: PAGES_ROUTES.DASHBOARD,
        component:Dashboard,
        canActivate:[loginGuard]
    },

    {
        path: PAGES_ROUTES.AUTH,
        loadChildren: () => import('./features/auth/auth.routes').then(m => m.AuthRoutes)
    },

    {
        path: '**',
        redirectTo: PAGES_ROUTES.DASHBOARD
    }
];
