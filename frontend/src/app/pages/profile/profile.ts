import { Component, inject, signal } from '@angular/core';

import { Api } from '../../services/api';

import { Auth } from '../../services/auth';

import { DaneProfilu } from '../../models/profil';

@Component({
    selector: 'app-profile',
    templateUrl: './profile.html',
    styleUrl: './profile.css'
})

export class Profile {
    private api = inject(Api);

    profil = signal<DaneProfilu | null>(null);

    pobierzProfil() {
        this.api.pobierzProfil().subscribe({
            next: (odpowiedz) => {
                this.profil.set(odpowiedz);
            }
        });
    }
    
}