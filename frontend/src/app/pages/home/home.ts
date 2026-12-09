import { Component, inject, signal } from '@angular/core';

import { Api } from '../../services/api';

@Component({
    selector: 'app-home',
    templateUrl: './home.html',
    styleUrl: './home.css'
})

export class Home {
    //serwis api
    private api = inject(Api);

    status = signal('nieznany');

    baza= signal('nieznana');

    sprawdzStatus(){
        this.api.pobierzStatus().subscribe({
            next: (dane) => {
                this.status.set(dane.status);
            },
            error: () => {
                this.status.set('blad polaczenia');
            }
        });
    }

    sprawdzBaze(){
        this.api.pobierzBaze().subscribe({
            next: (dane) => {
                this.baza.set(dane.baza);
            },
            error: () => {
                this.baza.set('blad polaczenia')
            }
        });
    }

}