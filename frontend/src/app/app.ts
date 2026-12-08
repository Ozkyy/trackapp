import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Api } from './services/api';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet],
    templateUrl: './app.html',
    styleUrl: './app.css'
})

export class App {

    //serwis api
    private api = inject(Api);

    //stan backendu
    status = signal('nieznany');

    //stan bazy
    baza = signal('nieznana');

    //sprawdzenie stanu api
    sprawdzStatus() {
        this.api.pobierzStatus().subscribe({
            next: (dane) => {
                this.status.set(dane.status);
            },
            error: () => {
                this.status.set('blad polaczenia');
            }
        });
    }

    //sprawdzenie stanu bazy
    sprawdzBaze() {
        this.api.pobierzBaze().subscribe({
            next: (dane) => {
                this.baza.set(dane.baza);
            },
            error: () => {
                this.baza.set('blad polaczenia');
            }
        });
    }
}