# ScamShield AI

ScamShield AI is a modular starter monorepo for an intelligent digital scam
detection and prevention platform. This initial setup provides a FastAPI
service with basic root and health endpoints and a React landing page. Detection
logic, database integration, and machine-learning workflows are not implemented
in this scaffold.

## Requirements

- Python 3.11 or newer
- Node.js and npm
- PostgreSQL for future database-backed work; the initial API does not require
  a running database

## Setup

- Backend setup for Windows PowerShell: [docs/WINDOWS_SETUP.md](docs/WINDOWS_SETUP.md)
- Frontend setup: from `frontend`, run `npm install` and `npm run dev`
- Environment: copy `.env.example` to `.env` and set local values when needed.
  Never commit `.env` or other credentials.

## Run and test the API

From the repository root, with the Python virtual environment activated:

```powershell
uvicorn app.main:app --reload --app-dir backend
```

In another terminal:

```powershell
python -m pytest backend/tests
```

The API is available at `http://127.0.0.1:8000`; interactive API documentation
is at `http://127.0.0.1:8000/docs`.

## Repository layout

- `backend/app/`: FastAPI application and reserved modular packages
- `backend/tests/`: API tests
- `ml/`: reserved locations for datasets, preprocessing, training, notebooks,
  and saved models
- `frontend/`: Vite, React, and Tailwind CSS landing page
- `docs/`: setup and project notes

Do not add datasets containing personal information. Keep raw and processed
dataset contents local; only the placeholder files are tracked. Do not commit
credentials, populated environment files, or generated model artifacts.

## Current scope

Only the project scaffold, `GET /`, `GET /health`, a basic frontend landing
page, and endpoint tests are included. The remaining directories are
placeholders for later work.
