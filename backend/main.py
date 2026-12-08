from fastapi import FastAPI, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

#model przesylania danych
from pydantic import BaseModel

#polaczenie do bazy
from database import polaczenie

import psycopg
import jwt

#modele danych
from models import Rejestracja, Logowanie

#funkcje zabezpieczen
from security import haszuj_haslo, sprawdz_haslo, dummy_hash, generuj_token, sprawdz_token, JWT_EXPIRATION_MINUTES
from uuid import uuid4
from datetime import datetime, timedelta, timezone

app = FastAPI()

#konfiguracja bearer
bearer = HTTPBearer()



#obsluga errorow walidacji
@app.exception_handler(RequestValidationError)
async def blad_walidacji(request, exc):
    return JSONResponse(
        status_code=442,
        content={"deatil": "Niepoprawne dane"}
    )


#home
@app.get("/")
def index():
    return {"message":"trackapp"}


#apistatus
@app.get("/api/status")
def status():
    return {"status": "online"}

#sprawdzenie polaczenia z db

@app.get("/api/db")
def sprawdz_baze():
    try:
        with polaczenie() as conn:
            with conn.cursor() as cur:
                cur.execute("SELECT current_database()")
                wynik = cur.fetchone()

        return {"baza": wynik[0]}

    except psycopg.OperationalError:
        raise HTTPException(
            status_code=503,
            detail="Baza danych niedostepna"
        )

#rejestracja uzytkownika
@app.post("/api/register", status_code=201)
def rejestracja(dane: Rejestracja):
    haslo_hash = haszuj_haslo(dane.haslo.get_secret_value())
    try:
        with polaczenie() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    INSERT INTO uzytkownicy (login, email, haslo_hash)
                    VALUES (%s, %s, %s)
                    RETURNING id
                    """,
                    (dane.login, dane.email, haslo_hash)
                )

                wynik = cur.fetchone()

        return {
            "id": wynik[0],
            "login": dane.login,
            "message": "Utworzono konto uzytkownika"
        }

    except psycopg.errors.UniqueViolation:
        raise HTTPException(
            status_code=409,
            detail="Login lub email juz jest w uzyciu"
        )

    except psycopg.OperationalError:
        raise HTTPException(
            status_code=503,
            detail="Baza danych niedostepna"
        )


#logowanie
@app.post("/api/login")
def logowanie(dane: Logowanie):
    try:
        with polaczenie() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT id, login, haslo_hash, rola
                    FROM uzytkownicy
                    WHERE login = %s
                    """,
                    (dane.login,)
                )
                wynik = cur.fetchone()

    except psycopg.OperationalError:
        raise HTTPException(
            status_code=503,
            detail="Baza danych niedostepnaa"
        )

    if wynik is None:
        sprawdz_haslo(dane.haslo.get_secret_value(), dummy_hash)

        raise HTTPException(
            status_code=401,
            detail="Niepoprawny login lub haslo"
        )

    if not sprawdz_haslo(dane.haslo.get_secret_value(), wynik[2]):
        raise HTTPException(
            status_code=401,
            detail="Niepoprawny login lub haslo"
        )
    
    # #tworzenie tokenu po log
    # token = generuj_token(wynik[0])
    # return {
    #     #"id": wynik[0],
    #     #"login": wynik[1],
    #     #"rola": wynik[3],
    #     #"message": "Zalogowano pomyslnie!"
    #     "access_token": token,
    #     "token_type": "bearer"
    # }

    #utworzenie sesji
    id_sesji = uuid4()
    teraz = datetime.now(timezone.utc).replace(microsecond=0)
    wygasa = teraz + timedelta(minutes=JWT_EXPIRATION_MINUTES)

    token = generuj_token(wynik[0], id_sesji, teraz, wygasa)

    #zapis
    try:
        with polaczenie() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    INSERT INTO sesje (id, uzytkownik_id, utworzono, wygasa) VALUES (%s, %s, %s, %s)
                    """,
                    (id_sesji, wynik[0], teraz, wygasa)
                )
    except psycopg.OperationalError:
        raise HTTPException(
            status_code=503,
            detail="Baza danych niedostepna"
        )

    return{
        "access_token": token,
        "token_type": "bearer"
    }

# #sprawdzenie zalogowanego uzytkownika
# def aktualny_uzytkownik(
#         credentials: HTTPAuthorizationCredentials = Depends(bearer)
# ):
#     try:
#         return sprawdz_token(credentials.credentials)

#     except (jwt.InvalidTokenError, ValueError, TypeError):
#         raise HTTPException(
#             status_code=401,
#             detail="Niepoprawny lub wygasly token",
#             headers={"WWW-Authenticate": "Bearer"}
#         )

#sprawdzenie aktywnej sesji 
def aktualna_sesja(
        credentials: HTTPAuthorizationCredentials = Depends(bearer)
):
    try:
        id_uzytkownika, id_sesji = sprawdz_token(
            credentials.credentials
        )
    except (jwt.InvalidTokenError, ValueError, TypeError):
        raise HTTPException(
            status_code=401,
            detail="Niepoprawny lub wygasly token",
            headers={"WWW-Authenticate": "Bearer"}
        )
    try:
        with polaczenie() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT id FROM sesje 
                    WHERE id = %s
                    AND uzytkownik_id = %s
                    AND zakonczono IS NULL
                    AND wygasa > CURRENT_TIMESTAMP
                    """,
                    (id_sesji,id_uzytkownika)
                )
                wynik = cur.fetchone()

    except psycopg.OperationalError:
        raise HTTPException(
            status_code=503,
            detail="Baza danych niedostepna."
        )

    if wynik is None:
        raise HTTPException(
            status_code=401,
            detail="Sesja nieaktywna",
            headers={"WWW-Authenticate": "Bearer"}
        )
    return id_uzytkownika, id_sesji

#sprawdzenie zalogowanego uzytkownika
def aktualny_uzytkownik(sesja = Depends(aktualna_sesja)):
    return sesja[0]

#profil uzytkownika
@app.get("/api/profile")
def profil(id_uzytkownika: int = Depends(aktualny_uzytkownik)):
    try:
        with polaczenie() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT id, login, email, rola, data_rejestracji
                    FROM uzytkownicy
                    WHERE id = %s
                    """,
                    (id_uzytkownika,)
                )
                wynik = cur.fetchone()

    except psycopg.OperationalError:
        raise HTTPException(
            status_code=503,
            detail="Baza danych niedostepna"
        )

    if wynik is None:
        raise HTTPException(
            status_Code=401,
            detail="Uzytkownik nie istnieje",
            headers={"WWW-Authenticate": "Bearer"}
        )

    return {
        "id": wynik[0],
        "login": wynik[1],
        "email": wynik[2],
        "rola": wynik[3],
        "data_rejestracji": wynik[4]
    }



#sprawdzenie uprawnien admina
def sprawdz_admina(
        id_uzytkownika: int = Depends(aktualny_uzytkownik)
):
    try:
        with polaczenie() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT rola FROM uzytkownicy
                    WHERE id = %s
                    """,
                    (id_uzytkownika,)
                )

                wynik = cur.fetchone()

    except psycopg.OperationalError:
        raise HTTPException(
            status_code=503,
            detail="Baza danych niedostepna"
        )
    if wynik is None:
        raise HTTPException(
            status_code=401,
            detail="Uzytkownik nie istnieje",
            headers={"WWW-Authenticate": "Bearer"}
        )

    if wynik[0] != "admin":
        raise HTTPException(
            status_code=403,
            detail="Brak uprawnien administratora"
        )

    return id_uzytkownika



#panel admina
@app.get("/api/admin")
def admin(id_uzytkownika: int = Depends(sprawdz_admina)):
    return {
        "id": id_uzytkownika,
        "message": "Panel administratora"
    }

#lista uzytkownikow
@app.get("/api/admin/users")
def lista_uzytkonikow(
    id_uzytkownika: int = Depends(sprawdz_admina)
):
    try:
        with polaczenie() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT id, login, email, rola, data_rejestracji
                    FROM uzytkownicy
                    ORDER BY id
                    """
                )

                wyniki = cur.fetchall()

    except psycopg.OperationalError:
        raise HTTPException(
            status_code=503,
            detail="Baza danych jest niedostepna"
        )

    uzytkownicy = []

    for wynik in wyniki:
        uzytkownicy.append({
            "id": wynik[0],
            "login": wynik[1],
            "email": wynik[2],
            "rola": wynik[3],
            "data_rejestracji": wynik[4]
        })

    return uzytkownicy


#wylogowywanie uzytkownika
@app.post("/api/logout")
def wylogowanie(sesja = Depends(aktualna_sesja)):
    id_uzytkownika, id_sesji = sesja

    try:
        with polaczenie() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    UPDATE sesje
                    SET zakonczono = CURRENT_TIMESTAMP
                    WHERE id = %s
                    AND uzytkownik_id = %s
                    AND zakonczono IS NULL
                    """,
                    (id_sesji, id_uzytkownika)
                )

    except psycopg.OperationalError:
        raise HTTPException(
            status_code=503,
            detail="Baza danych niedostepna"
        )

    return {"message": "Wylogowano pomyslnie"}