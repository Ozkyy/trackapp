import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../services/auth';

//interceptor auth
export const authInterceptor: HttpInterceptorFn = (zadanie, next) => {
    const auth = inject(Auth);
    const token = auth.pobierzToken();

    const chronione = [
        '/api/profile',
        '/api/admin',
        '/api/admin/users',
        '/api/logout',
    ];

    if (!token || !chronione.includes(zadanie.url)){
        return next(zadanie);
    }

    const noweZadanie = zadanie.clone({
        setHeaders: {
            Authorization: `Bearer ${token}`
        }
    });

    return next(noweZadanie);
}