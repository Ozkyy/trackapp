import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})

export class Api {

    //klient http
    private http = inject(HttpClient);

    //adres api
    private url = '/api';

    //pobranie stanu backendu
    pobierzStatus() {
        return this.http.get<{ status: string }>(
            `${this.url}/status`
        );
    }

    //sprawdzenie polaczenia z baza
    pobierzBaze() {
        return this.http.get<{ baza: string }>(
            `${this.url}/db`
        );
    }
}