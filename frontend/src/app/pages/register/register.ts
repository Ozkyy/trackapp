import { Component, inject, signal } from '@angular/core';

import { ReactiveFormsModule, FormGroup, FormControl, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

import { Api } from '../../services/api';

import { HttpErrorResponse } from '@angular/common/http'

import { Router } from '@angular/router';

//zgoidnosc hasel
function zgodnoscHasel(formularz: AbstractControl): ValidationErrors | null {
    const haslo = formularz.get('haslo')?.value;
    const powtorzhaslo = formularz.get('powtorzhaslo')?.value;
    if (haslo !== powtorzhaslo) {
        return { niezgodneHasla: true };
    }
    return null;
}

@Component({
    selector: 'app-register',
    templateUrl: './register.html',
    styleUrl: './register.css',
    imports: [ReactiveFormsModule],
})

export class Register {
    private api = inject(Api);

    private router = inject(Router);

    komunikat = signal('');

    wysylanie = signal(false);

    formularz = new FormGroup({
        login: new FormControl('', {
            nonNullable: true,
            validators: [
                Validators.required,
                Validators.minLength(3),
                Validators.maxLength(50)
            ]
        }),
        email: new FormControl('', {
            nonNullable: true,
            validators: [
                Validators.required,
                Validators.email,
                Validators.maxLength(255)
            ]
        }),
        haslo: new FormControl('', {
            nonNullable: true,
            validators:[
                Validators.required,
                Validators.minLength(8),
                Validators.maxLength(128)
            ]
        }),
        powtorzhaslo: new FormControl('', {
            nonNullable: true,
            validators:[
                Validators.required,
            ]
        }),
        },{
            validators: zgodnoscHasel
        }); 

    //rejestracja
    rejestracja() {

        if (this.formularz.invalid || this.wysylanie()){
            return;
        }
    
        const dane = {
            login: this.formularz.controls.login.value,
            email: this.formularz.controls.email.value,
            haslo: this.formularz.controls.haslo.value
        };

        this.wysylanie.set(true);
        this.komunikat.set('');




        this.api.zarejestruj(dane).subscribe({
        next: () => {
            this.formularz.reset();
            this.wysylanie.set(false);
            this.router.navigate(['/login']);
        },
        error: (blad: HttpErrorResponse) => {
            if (blad.status === 409) {
                this.komunikat.set('Login lub email jest juz zajety');
            } else if (blad.status === 422) {
                this.komunikat.set('Niepoprawne dane rejestracji');
            } else if (blad.status === 503) {
                this.komunikat.set('Baza danych niedostepna');
            } else if (blad.status === 0) {
                this.komunikat.set('Brak polaczenia z serwerem');
            } else {
                this.komunikat.set('Blad rejestracji');
            }

            this.wysylanie.set(false);
}
    
        });
    }
}