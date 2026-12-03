from pwdlib import PasswordHash

#conf trybu hash

password_hash = PasswordHash.recommended()

#zabezpieczenie przed wyszukiwaniem czy login istnieje
dummy_hash = password_hash.hash("TestoweHaslo12345")


def haszuj_haslo(haslo: str):
    return password_hash.hash(haslo)

#weryfikacja

def sprawdz_haslo(haslo: str, haslo_hash: str):
    return password_hash.verify(haslo, haslo_hash)