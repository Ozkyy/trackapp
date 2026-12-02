from fastapi import FastAPI, HTTPException
#model przesylania danych
from pydantic import BaseModel

#polaczenie do bazy
from database import polaczenie

import psycopg

app = FastAPI()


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

