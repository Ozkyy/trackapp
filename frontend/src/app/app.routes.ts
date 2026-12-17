import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Profile } from './pages/profile/profile';
import { Admin } from './pages/admin/admin';

import { authGuard } from './guard/auth';
import { adminGuard } from './guard/admin';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },

    {
        path: 'login',
        component: Login
    },

    {
        path: 'register',
        component: Register
    },

    {
        path: 'profile',
        component: Profile,
        canActivate: [authGuard]
    },

    {
        path: 'admin',
        component: Admin,
        canActivate: [authGuard, adminGuard]
    },

    //obsluga nieistniejacej trasy
    {
        path: '**',
        redirectTo: ''
    }
];
