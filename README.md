# trackapp
Aplikacja do analizy ruchu sieciowego.

## Wymagania
- Docker Desktop

## Uruchomienie
Należy utworzyć .env i uzupelnic zmienne:
- POSTGRES_PASSWORD - hasło do bazy danych
- JWT_SECRET_KEY - klucz do podpisywania tokenów JWT

Generowanie klucza JWT: docker run --rm python:3.13-slim python -c "import secrets; print(secrets.token_hex(32))"

Instalacja wymagan frontendu: docker compose run --rm frontend npm ci

Uruchomienie kontenerow: docker compose up -d --build

Kompilacja frontendu: docker compose exec frontend npm run build

Stan kontenerów: docker compose ps

Zatrzymanie kontenerów: docker compose down

Aktualizacja strkuktury bazy: docker compose exec db psql -U trackapp -d trackapp -v ON_ERROR_STOP=1 -f /docker-entrypoint-initdb.d/init.sql

## Dostęp do aplikacji
- http://localhost:8000
- http://localhost:8000/docs
- http://localhost:8000 - backend FastAPI
- http://localhost:4200 - frontend Angular

## Routing
- / - strona główna
- /login - logowanie
- /register - rejestracja
- /profile - profil użytkownika
- /admin - panel administratora
- ** - przekierowanie na stronę główną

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
- PyJWT 2.15.1
- Angular 22.3.2
- Angular CLI 22.3.0
- Node.js 24.23.0
- npm 11.21.3
- TypeScript 6.0.3
- RxJS 7.8.2
- Vitest 5.1.2

## Endpoint API
- GET / - home page
- GET /api/status - stan api
- GET /api/db - polaczenie z baza
- POST /api/register - rejestracja uzytkownika
- POST /api/login - logowanie uzytkownika i generowanie tokenu JWT
- GET /api/profile - profil zalogowanego uzytkownika
- GET /api/admin - panel admina
- GET /api/admin/users - lista uzytkownikow
- POST /api/logout - wylogowanie uzytkownika i koniec sesji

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

- https://pyjwt.readthedocs.io/en/stable/

- https://pyjwt.readthedocs.io/en/latest/api.html
- https://fastapi.tiangolo.com/reference/security

- https://fastapi.tiangolo.com/tutorial/dependencies/sub-dependencies/

- https://pyjwt.readthedocs.io/en/latest/usage.html

- https://docs.npmjs.com/cli/v12/commands/npm-install

- https://angular.dev/installation


- https://angular.dev/guide/routing/define-routes
- https://angular.dev/guide/routing/navigate-to-routes
- https://angular.dev/api/router



- https://angular.dev/guide/forms/reactive-forms
- https://angular.dev/guide/forms/form-validation

- https://angular.dev/guide/signals
- https://angular.dev/api/core/computed

- https://angular.dev/guide/templates/control-flow
- https://angular.dev/guide/http/making-requests

- https://angular.dev/guide/components/lifecycle
- https://rxjs.dev/api/operators/finalize
- https://angular.dev/guide/http/making-requests#handling-request-failure
- https://angular.dev/api/common/DatePipe

- https://angular.dev/api/router/CanActivateFn

- https://rxjs.dev/api/operators/catchError

- https://developer.mozilla.org/en-US/docs/Web/CSS