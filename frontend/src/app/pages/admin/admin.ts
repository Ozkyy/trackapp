import { Component, inject, signal, OnInit } from '@angular/core';

import { Api } from '../../services/api';

import { DatePipe } from '@angular/common';
import { DaneProfilu } from '../../models/profil';
import { finalize } from 'rxjs';

@Component({
    selector: 'app-admin',
    templateUrl: './admin.html',
    styleUrl: './admin.css',
    imports: [DatePipe]
})

export class Admin implements OnInit {
    private api = inject(Api);

    //lista uzyt
    uzytkownicy = signal<DaneProfilu[]>([]);

    ladowanie = signal(false);

    blad = signal<string | null>(null);

    ngOnInit(): void{
        this.pobierzUzytkownikow();
    }
    //pobierz liste uzyt
    pobierzUzytkownikow(){
        this.ladowanie.set(true);
        this.blad.set(null);

        this.api.pobierzUzytkownikow().pipe(
            finalize(() => this.ladowanie.set(false))
        ).subscribe({
            next: (odpowiedz) => {
                this.uzytkownicy.set(odpowiedz);
            },
            error: () => {
                this.blad.set('Nie udalo sie pobrac uzytkownikow');
            }
        });
    }
    
}