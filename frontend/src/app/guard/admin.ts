import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

//spr admina
export const adminGuard: CanActivateFn = () => {

    const auth = inject(Auth);
    const router = inject(Router);

    if (auth.rola() === 'admin') {
        return true;
    }

    return router.createUrlTree(['/profile']);
};