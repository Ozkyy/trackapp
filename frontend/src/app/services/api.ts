import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DaneRejestracji, OdpowiedzRejestracji } from '../models/rejestracja';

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

    //rejestracja
    zarejestruj(dane: DaneRejestracji) {
        return this.http.post<OdpowiedzRejestracji>(
            `${this.url}/register`,
            dane
        );
    }
}