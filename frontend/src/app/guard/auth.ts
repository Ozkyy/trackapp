import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

//spr dostepu do stron 
export const authGuard: CanActivateFn = () => {

    const auth = inject(Auth);
    const router = inject(Router);

    if (auth.zalogowany()) {
        return true;
    }

    return router.createUrlTree(['/login']);
};