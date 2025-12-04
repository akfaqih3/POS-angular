import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { Dashboard } from './features/auth/pages/dashboard/dashboard';
import { PAGES_ROUTES } from './core/constants';
import { guestGuard } from './core/guards/guest-guard';

export const routes: Routes = [

    {
        path: PAGES_ROUTES.DASHBOARD,
        component:Dashboard,
        canActivate:[authGuard]
    },

    {
        path: PAGES_ROUTES.AUTH,
        loadChildren: () => import('./features/auth/auth.routes').then(m => m.AuthRoutes),
        canActivate:[guestGuard],
    },

    // {
    //     path: '**',
    //     redirectTo: PAGES_ROUTES.DASHBOARD
    // }
];
