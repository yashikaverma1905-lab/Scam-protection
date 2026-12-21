# Windows PowerShell setup

## Backend

Run these commands from the repository root. Python 3.11 or newer must be
installed and available as `python`.

```powershell
python --version
python -m venv .venv
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

The execution-policy change applies only to the current PowerShell process. If
you do not want to activate the virtual environment, use its interpreter
directly, for example `.\.venv\Scripts\python.exe -m pip install -r
requirements.txt`.

Start the API from the repository root:

```powershell
uvicorn app.main:app --reload --app-dir backend
```

Run the tests:

```powershell
python -m pytest backend/tests
```

The initial API does not connect to PostgreSQL. Install and configure a local
PostgreSQL instance only when adding database-backed functionality.

## Frontend

In a second terminal:

```powershell
Set-Location frontend
npm install
npm run dev
```

If PowerShell blocks the `npm` script because of its execution policy, use
`npm.cmd install` and `npm.cmd run dev`.

## Local configuration and data

`.env.example` contains no credentials. Add local settings to `.env`, which is
ignored by Git. Never commit secrets or datasets containing personal
information. Raw and processed dataset contents and saved model files are
ignored; their placeholder files keep the directory structure in version
control.
