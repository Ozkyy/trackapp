import { Component, inject, signal } from '@angular/core';

import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

import { Router } from '@angular/router';

import { HttpErrorResponse } from '@angular/common/http';

import { Api } from '../../services/api';

import { Auth } from '../../services/auth';

@Component({
    selector: 'app-login',
    templateUrl: './login.html',
    styleUrl: './login.css',
    imports: [ReactiveFormsModule],
})

export class Login {

    private api = inject(Api);

    private router = inject(Router);

    private auth = inject(Auth);

    komunikat = signal('');

    wysylanie = signal(false);

    formularz = new FormGroup({
        login: new FormControl('', {
            nonNullable: true,
            validators: [
                Validators.required,
                Validators.minLength(3),
                Validators.maxLength(50),
            ]
        }),

        haslo: new FormControl('', {
            nonNullable: true,
            validators: [
                Validators.required,
                Validators.minLength(8),
                Validators.maxLength(128),
            ]
        }),
    });

    logowanie() {
        if (this.formularz.invalid || this.wysylanie()) {
            return;
        }

        const dane = this.formularz.getRawValue();

        this.wysylanie.set(true);
        this.komunikat.set('');

        //wyslanie danych logowania
        this.api.zaloguj(dane).subscribe({
            next: (odpowiedz) => {
                this.auth.zapiszToken(odpowiedz.access_token);
                this.formularz.reset();
                this.wysylanie.set(false);
                this.router.navigate(['/profile']);
            },
            error: (blad: HttpErrorResponse) => {
                if (blad.status === 401) {
                    this.komunikat.set('Niepoprawny login lub haslo');
                } else if (blad.status === 422) {
                    this.komunikat.set('Niepoprawne dane logowania');
                } else if (blad.status === 503) {
                    this.komunikat.set('Baza danych niedostepna');
                } else if (blad.status === 0) {
                    this.komunikat.set('Brak polaczenia z serwerem');
                } else {
                    this.komunikat.set('Blad logowania');
                }

                this.wysylanie.set(false);
    }
});
}
    
}