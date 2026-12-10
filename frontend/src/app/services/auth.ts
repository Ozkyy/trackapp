import { Injectable, signal, computed } from '@angular/core';

@Injectable({
    providedIn: 'root'
})

export class Auth {
    private token = signal<string | null>(null);

    readonly zalogowany = computed(() => this.token() !== null);

    zapiszToken(token: string) {
        this.token.set(token);
    }

    pobierzToken(){
        return this.token();
    }

    usunToken() {
        this.token.set(null);
    }
}


