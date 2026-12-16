import { Component, inject, signal, OnInit } from '@angular/core';

import { Api } from '../../services/api';

import { Auth } from '../../services/auth';

import { DaneProfilu } from '../../models/profil';

import { finalize } from 'rxjs';

import { DatePipe } from '@angular/common';

import { Router } from '@angular/router';

@Component({
    selector: 'app-profile',
    templateUrl: './profile.html',
    styleUrl: './profile.css',
    imports: [DatePipe],
})

export class Profile implements OnInit {
    private api = inject(Api);

    private auth = inject(Auth);
    private router = inject(Router);

    profil = signal<DaneProfilu | null>(null);

    ladowanie = signal(false);

    blad = signal<string | null>(null);

    ngOnInit(): void {
        this.pobierzProfil();
    }

    

    pobierzProfil() {
        this.ladowanie.set(true);
        this.blad.set(null);

        this.api.pobierzProfil().pipe(
            finalize(() => this.ladowanie.set(false)) ).subscribe({
            next: (odpowiedz) => {
                this.profil.set(odpowiedz);
            },
            error: (blad) => {
                if (blad.status === 401) {
                    this.blad.set('Sesja wygasla lub uzytkownik nie jest zalogowany');
                } else if (blad.status === 0) {
                    this.blad.set('Brak polaczenia z serwerem');
                } else {
                    this.blad.set('Nie udalo sie pobrac danych profilu');
                }
            }
        });
    }

    wyloguj() {
        this.api.wyloguj().subscribe({
            next: () => {
                this.auth.usunToken();
                this,this.router.navigate(['/login']);
            },
            error: () => {
                this.blad.set('Nie udalo sie wylogowac');
            }
        });
    }
    
}