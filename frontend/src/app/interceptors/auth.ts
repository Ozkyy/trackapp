import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../services/auth';

import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

//interceptor auth
export const authInterceptor: HttpInterceptorFn = (zadanie, next) => {
    const auth = inject(Auth);
    const router = inject(Router);
    const token = auth.pobierzToken();

    const chronione = [
        '/api/profile',
        '/api/admin',
        '/api/admin/users',
        '/api/logout',
    ];

    if (!chronione.includes(zadanie.url)){
        return next(zadanie);
    }

    const noweZadanie = token ? zadanie.clone({
        setHeaders: {
            Authorization: `Bearer ${token}`
        }
    }) : zadanie;

    //odpowiedzi serwera
    return next(noweZadanie).pipe(
        catchError((blad) => {
            //auth error
            if (blad.status === 401) {
                auth.usunToken();
                router.navigate(['/login']);
            }
            //permission error
            else if (blad.status === 403) {
                router.navigate(['/profile']);
            }
        
            return throwError(() => blad);
        })
    );
};