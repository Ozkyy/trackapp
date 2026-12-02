from fastapi import FastAPI

#model przesylania danych
from pydantic import BaseModel

app = FastAPI()


#model danych uzytkownika
class Uzytkownik(BaseModel):
    nazwa: str
    wiek: int


#home
@app.get("/")
def index():
    return {"message":"trackapp"}


#apistatus
@app.get("/api/status")
def status():
    return {"status": "online"}

#powitanie uzytkownika
@app.get("/api/hello")
def hello(nazwa: str):
    return {"message": "Witaj " + nazwa}


#odebranie danych uzytkownika
@app.post("/api/test")
def test(uzytkownik: Uzytkownik):
    return {
        "nazwa": uzytkownik.nazwa,
        "wiek": uzytkownik.wiek
    }