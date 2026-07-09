# MURIGUS

Full-stack app with a React + Vite frontend and a Django + PostgreSQL backend, wired up for email/password authentication (JWT).

## Stack

- **Frontend**: React, TypeScript, Vite, React Router, Axios — package manager: pnpm
- **Backend**: Django, Django REST Framework, SimpleJWT, PostgreSQL
- **Auth**: custom email-based user model, JWT access/refresh tokens

## Project layout

```
backend/    Django project (config/) + accounts app (custom user, auth API, health check)
frontend/   Vite React app (login, register, dashboard pages)
docker-compose.yml   PostgreSQL for local dev
```

## Backend setup

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env        # adjust if needed
```

Start Postgres (from repo root):

```bash
cp .env.example .env        # sets POSTGRES_DB/USER/PASSWORD for docker-compose
docker compose up -d db
```

Then run migrations and start the API:

```bash
cd backend
python manage.py migrate
python manage.py runserver
```

The API runs at `http://localhost:8000/api/`:

| Endpoint             | Method | Description                     |
| -------------------- | ------ | -------------------------------- |
| `/api/health/`        | GET    | Health check (also pings the DB) |
| `/api/auth/register/` | POST   | Create a user (email, password, full_name) |
| `/api/auth/login/`    | POST   | Obtain access/refresh JWT tokens |
| `/api/auth/refresh/`  | POST   | Refresh an access token          |
| `/api/auth/me/`       | GET    | Current authenticated user       |

## Frontend setup

```bash
cd frontend
cp .env.example .env         # VITE_API_URL, defaults to http://localhost:8000/api
pnpm install
pnpm dev
```

Runs at `http://localhost:5173`. Pages: `/login`, `/register`, `/dashboard` (protected — redirects to `/login` if not authenticated). A live health badge in the corner polls the backend `/api/health/` endpoint.

## Notes

- The logo is a generated placeholder SVG wordmark (`frontend/src/components/Logo.tsx`) — swap it out for a real brand asset whenever one is available.
- `.env` files are git-ignored; only `.env.example` files are committed.
