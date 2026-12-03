# trackapp
Aplikacja do analizy ruchu sieciowego.

## Wymagania
- Docker Desktop

## Uruchomienie
Należy utworzyć .env z hasłem do bazy danych.

Uruchomienie kontenerow: docker compose up -d --build

Stan kontenerów: docker compose ps

Zatrzymanie kontenerów: docker compose down

## Dostęp do aplikacji
- http://localhost:8000
- http://localhost:8000/docs

## Wykorzystane technologie
- Python 3.13
- Docker Compose
- FastAPI 0.165.0
- Uvicorn 0.55.0
- PostgreSQL 18.7
- Psycopg 3.3.9
- Pwdlib(argon2) 0.4.2
- Email-Validator 2.4.0
- Pydantic 2.14.4

## Endpoint API
- GET / - home page
- GET /api/status - stan api
- GET /api/db - polaczenie z baza
- POST /api/register - rejestracja uzytkownika
- POST /api/login - logowanie uzytkownika

## Dokumentacja
- https://docs.docker.com/compose/
- https://hub.docker.com/_/python
- https://docs.python.org/3.13/tutorial/

- https://fastapi.tiangolo.com/tutorial/
- https://uvicorn.dev/installation/
- https://docs.docker.com/reference/dockerfile/

- https://hub.docker.com/_/postgres
- https://www.postgresql.org/docs/18/

- https://www.psycopg.org/psycopg3/docs/

- https://frankie567.github.io/pwdlib/
- https://docs.pydantic.dev/
- https://www.psycopg.org/psycopg3/docs/basic/params.html

- https://fastapi.tiangolo.com/tutorial/security/oauth2-jwt/