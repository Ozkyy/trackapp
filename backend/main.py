from fastapi import FastAPI

#model przesylania danych
from pydantic import BaseModel

app = FastAPI()


#home
@app.get("/")
def index():
    return {"message":"trackapp"}


#apistatus
@app.get("/api/status")
def status():
    return {"status": "online"}


