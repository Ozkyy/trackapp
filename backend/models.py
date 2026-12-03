from pydantic import BaseModel, Field, EmailStr, SecretStr 

#model rejestr
class Rejestracja(BaseModel):
    login: str = Field(min_length=3, max_length=50)
    email: EmailStr = Field(max_length=255)
    haslo: SecretStr = Field(min_length=8, max_length=128)

#model login

class Logowanie(BaseModel):
    login: str = Field(min_length=3, max_length=50)
    haslo: SecretStr = Field(min_length=8, max_length=128)