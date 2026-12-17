export interface DaneRejestracji {
    login: string;
    email: string;
    haslo: string;
}

export interface OdpowiedzRejestracji {
    id: number;
    login: string;
    message: string;
}