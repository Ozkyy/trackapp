import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive , Router } from '@angular/router';

import { Auth } from './services/auth';
import { Api } from './services/api';


@Component({
    selector: 'app-root',
    imports: [RouterOutlet, RouterLink, RouterLinkActive],
    templateUrl: './app.html',
    styleUrl: './app.css'
})

export class App {
    //serwis auth
    protected auth = inject(Auth);

    private api = inject(Api);
    private router = inject(Router);

    protected bladWylogowania = signal<string | null>(null);

    wyloguj() {
        this.bladWylogowania.set(null);

        this.api.wyloguj().subscribe({
            next: () => {
                this.auth.usunToken();
                this.router.navigate(['/login']);
            },
            error: () => {
                this.bladWylogowania.set('Nie udalo sie wylogowac');
            }
        });
    }

}