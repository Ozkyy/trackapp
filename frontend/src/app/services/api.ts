import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DaneRejestracji, OdpowiedzRejestracji } from '../models/rejestracja';

import { DaneLogowania, OdpowiedzLogowania } from '../models/logowanie';

import { DaneProfilu } from '../models/profil';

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
    //logowanie
    zaloguj(dane: DaneLogowania) {
        return this.http.post<OdpowiedzLogowania>(`${this.url}/login`, dane);
    }

    //pobranie prof
    pobierzProfil() {
        return this.http.get<DaneProfilu>(`${this.url}/profile`);
    }

    //logout
    wyloguj() {
        return this.http.post(`${this.url}/logout`, {});
    }

    //lista uzytkoiwnikow dla admina
    pobierzUzytkownikow() {
        return this.http.get<DaneProfilu[]>(`${this.url}/admin/users`);
    }
}