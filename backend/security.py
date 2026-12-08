from pwdlib import PasswordHash

import os
import jwt
from datetime import datetime, timedelta, timezone


from uuid import UUID

#conf trybu hash

password_hash = PasswordHash.recommended()

#zabezpieczenie przed wyszukiwaniem czy login istnieje
dummy_hash = password_hash.hash("TestoweHaslo12345")


def haszuj_haslo(haslo: str):
    return password_hash.hash(haslo)

#weryfikacja

def sprawdz_haslo(haslo: str, haslo_hash: str):
    return password_hash.verify(haslo, haslo_hash)


#konf token jwt
JWT_SECRET_KEY = os.environ["JWT_SECRET_KEY"]
JWT_ALGORITHM = os.environ["JWT_ALGORITHM"]
JWT_EXPIRATION_MINUTES = int(os.environ["JWT_EXPIRATION_MINUTES"])

#generowanie tokenu
def generuj_token(id_uzytkownika: int, id_sesji: UUID, teraz: datetime, wygasa: datetime):
    dane = {
        "sub": str(id_uzytkownika),
        "sid": str(id_sesji),
        "iat": teraz,
        "exp": wygasa
    }

    return jwt.encode(
        dane,
        JWT_SECRET_KEY,
        algorithm=JWT_ALGORITHM
    )


#weryfikacja jwt

def sprawdz_token(token: str):
    dane = jwt.decode(
        token,
        JWT_SECRET_KEY,
        algorithms=[JWT_ALGORITHM],
        options={"require": ["sub", "sid", "iat", "exp"]}
    )

    return int(dane["sub"]), UUID(str(dane["sid"]))