import { Injectable, signal, computed } from '@angular/core';
import { DaneProfilu } from '../models/profil';

@Injectable({
    providedIn: 'root'
})

export class Auth {
    private token = signal<string | null>(null);

    
    private daneUzytkownika = signal<DaneProfilu | null>(null);
    //udostepnenie danych profilu 
    readonly profil = this.daneUzytkownika.asReadonly();
    //rola
    readonly rola = computed(() => this.daneUzytkownika()?.rola ?? null);

    readonly zalogowany = computed(() => this.token() !== null);

    zapiszToken(token: string) {
        this.token.set(token);
    }

    pobierzToken(){
        return this.token();
    }

    usunToken() {
        this.token.set(null);
        this.daneUzytkownika.set(null);
    }

    zapiszProfil(profil: DaneProfilu){
        this.daneUzytkownika.set(profil);
    }
}


