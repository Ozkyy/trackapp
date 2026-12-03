from fastapi import FastAPI, HTTPException
#model przesylania danych
from pydantic import BaseModel

#polaczenie do bazy
from database import polaczenie

import psycopg

from models import Rejestracja
from security import haszuj_haslo



app = FastAPI()

#nie odslyanie nieporawnych hasel z api
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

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