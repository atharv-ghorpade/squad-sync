<div align="center">

# SquadSync 🎮

**Find teammates who fit the way you play**

*Built with FastAPI · React · PostgreSQL · WebSockets*

[![Python](https://img.shields.io/badge/Python-3.12+-3776AB?style=flat&logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.111+-009688?style=flat&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat&logo=vite&logoColor=white)](https://vite.dev)

</div>

---

## What is SquadSync?

SquadSync helps gamers find teammates. You answer five quick questions, and your answers become your **Gamer DNA™**: how you lead, communicate and play. SquadSync then lists players of your game with a match score, so you can draft a squad and invite them.

Matching uses fixed scoring rules, not a trained machine-learning model.

The matchmaker supports **VALORANT, CS2, Apex Legends, Rainbow Six Siege** and **Call of Duty**. You can also link Riot and Steam accounts; Steam includes Dota 2 stats.

> Built per IEEE 830 Software Requirements Specification by **Gaurav Ghude, Yash Patil, Atharv Ghorpade, and Ankur Kesarkar** at Vidyalankar Institute of Technology, Mumbai.

---

## Features

| Feature | What it does |
|---------|--------------|
| **Gamer DNA™** | A 5-question survey that gives you a play style, a suggested role and a shareable card |
| **Matchmaker** | Three steps: Gamer DNA, choose a game, draft your squad. Shows a match score for each player and for the squad |
| **Squads** | Up to 5 players. Invited players join only after they accept; the leader can cancel an invitation |
| **Friends** | Search players, send requests, block, and see who is online |
| **Chat** | Live direct and squad chat that reconnects by itself |
| **Notifications** | Friend requests and squad invitations in the bell menu |
| **Profile** | Avatar upload, games, roles, region and linked game accounts |
| **News** | Gaming news from NewsAPI.org, or built-in sample articles when no key is set |
| **Admin** | Platform numbers, user suspension and player reports |
| **Accounts** | Login that renews itself, 15-minute lockout after 5 wrong passwords, password reset |

### Known limits

- **Password reset emails are not sent yet.** In development the API returns the reset code; in production a reset cannot be completed.
- **Riot sign-in** needs approved Riot credentials. Real VALORANT ranks also need a Riot production key.
- The website has no automated tests yet; the backend does.

---

## Tech Stack

### Backend
| Layer | Technology |
|-------|-----------|
| Framework | FastAPI 0.111+ |
| Runtime | Python 3.12+ |
| ORM | SQLAlchemy 2.0 (async) |
| Database | PostgreSQL |
| Migrations | Alembic |
| Auth | JWT (PyJWT) + bcrypt (passlib) |
| Real-Time | WebSockets (native FastAPI) |
| Validation | Pydantic v2 |
| Testing | pytest + pytest-asyncio + httpx |

### Frontend
| Layer | Technology |
|-------|-----------|
| Framework | React 19 |
| Build Tool | Vite 8 |
| HTTP Client | Axios |
| Icons | Lucide React |
| Styling | Vanilla CSS (glassmorphism dark theme) |

---

## Project Structure

```
squad-sync/
├── backend/                        # FastAPI REST API & WebSocket backend
│   ├── app/
│   │   ├── api/                    # Canonical routing layer (router aggregators)
│   │   │   └── v1/
│   │   │       ├── router.py       # Mounts all v1 endpoint routers
│   │   │       └── endpoints/
│   │   │           └── health.py
│   │   ├── routers/                # Endpoint handler modules (imported by api/)
│   │   │   └── api_v1/
│   │   │       └── endpoints/      # auth, chat, matchmaking, admin, profile, news, ...
│   │   ├── core/                   # Config, database, security, DI, exceptions
│   │   │   ├── compatibility/      # Compatibility engine
│   │   │   ├── matchmaking/        # Matchmaking engine
│   │   │   ├── role_classifier/    # Role classification engine
│   │   │   ├── skill_profile/      # Skill profile generator
│   │   │   ├── squad_recommendation/
│   │   │   └── explanation/        # Explainability engine
│   │   ├── models/                 # SQLAlchemy ORM models
│   │   ├── schemas/                # Pydantic request/response schemas
│   │   ├── services/               # Business logic layer
│   │   ├── repositories/           # Database access layer (CRUD)
│   │   ├── providers/              # External API providers (Riot, Steam, OpenDota)
│   │   ├── middleware/             # CORS, request logging, correlation IDs
│   │   └── main.py                 # App factory & lifespan manager
│   ├── static/                     # User uploads and avatar assets
│   │   └── avatars/                # Uploaded profile pictures
│   ├── alembic/                    # Database migration scripts
│   ├── tests/                      # Pytest suite
│   ├── setup_database.py           # Automated PostgreSQL migration & demo seeder
│   ├── seed_data.py                # Rich test account, roster, and news data
│   ├── .env.example                # Environment variable template
│   └── requirements.txt
│
├── frontend-react/                 # React 19 + Vite SPA
│   └── src/
│       ├── api/                    # Axios API client modules
│       ├── components/
│       │   ├── admin/              # KPI telemetry & moderation console
│       │   ├── auth/               # Login, Register & Password Recovery modals
│       │   ├── chat/               # WebSocket chat drawer
│       │   ├── common/             # Navbar, NotificationDropdown, report modals
│       │   ├── friends/            # Friends network hub & request management
│       │   ├── landing/            # Landing page
│       │   ├── matchmaker/         # 3-step matchmaker (survey, game, draft)
│       │   ├── news/               # Esports news portal & admin publishing modal
│       │   ├── profile/            # Gamer Profile, Avatar file upload & DNA Card
│       │   └── squads/             # Squad creation & roster management
│       ├── context/                # AuthContext provider
│       └── utils/                  # Utility functions
│
├── docs/                           # IEEE 830 SRS & design documentation
├── docker-compose.yml              # Pre-configured PostgreSQL 16 container (port 5431)
├── run.py                          # Unified dev server launcher
├── setup_db.bat                    # Automated PostgreSQL setup script (CMD)
├── setup_db.ps1                    # Automated PostgreSQL setup script (PowerShell)
├── start.bat                       # Windows one-click launcher
└── start.ps1                       # PowerShell launcher
```

---

## Quick Start

You need **Python 3.12+**, **Node.js 20.19+ or 22.12+**, and either **Docker Desktop** or your own **PostgreSQL**.

Run every command from the project folder. The commands are for Windows PowerShell; see the note below for macOS / Linux.

### First time only

**1. Install the backend packages**

```powershell
python -m venv backend/.venv
backend/.venv/Scripts/python -m pip install -r backend/requirements.txt
```

**2. Install the website packages**

```powershell
npm install --prefix frontend-react
```

**3. Create the settings file**

```powershell
cp backend/.env.example backend/.env
```

Open `backend/.env` and replace `your_secure_db_password` in **both** places: `POSTGRES_PASSWORD` and `DATABASE_URL`.

- **Docker database:** the password is `root`.
- **Your own PostgreSQL:** use your own password, and change port `5431` in both places if yours is different (usually `5432`).

**4. Start the database** (Docker only; skip this if you use your own PostgreSQL)

```powershell
docker compose up -d
```

**5. Create the tables and demo data**

```powershell
backend/.venv/Scripts/python backend/setup_database.py
```

> **macOS / Linux:** use `python3` instead of `python`, and `backend/.venv/bin/python` instead of `backend/.venv/Scripts/python`.

### Every time

Make sure the database is running (`docker compose up -d` if you use Docker), then:

```powershell
python run.py
```

This starts the backend and the website together. Press `Ctrl+C` to stop both. On Windows you can also double-click `start.bat`.

| Open | URL |
|------|-----|
| Website | http://localhost:5173 |
| API documentation | http://127.0.0.1:8000/docs |
| Health check | http://127.0.0.1:8000/health |

### Demo logins

Created only when `ENVIRONMENT=development`. Never use them on a public server.

| Account | Email | Password |
|---------|-------|----------|
| Player | `gamer@squadsync.gg` | `password123` |
| Admin | `admin@squadsync.gg` | `password123` |

### If something goes wrong

| Problem | Fix |
|---------|-----|
| "PostgreSQL Database : OFFLINE" | Start the database, and check the port in `backend/.env` |
| Password error when connecting to the database | Set the right password in both `POSTGRES_PASSWORD` and `DATABASE_URL` |
| "Port 8000 is already in use" | Another backend is running. Close it first |
| "npm not found", or the website does not start | Install or update Node.js |
| Docker says port 5431 is already in use | Another PostgreSQL uses it. Stop that one, or use it instead of Docker |

### Run the two parts separately

```powershell
# Terminal 1
cd backend
.venv/Scripts/python -m uvicorn app.main:app --reload --port 8000

# Terminal 2
cd frontend-react
npm run dev
```

---

## Environment Configuration

The main settings in `backend/.env`:

```env
# Required for production — generate with: openssl rand -hex 32
SECRET_KEY=your-cryptographically-secure-secret-key

# development creates the tables and demo accounts; production does neither
ENVIRONMENT=development

# PostgreSQL (5431 is the port of the Docker database)
DATABASE_URL=postgresql+asyncpg://postgres:password@localhost:5431/squadsync_db

# Optional — leave the Riot values empty until you have real ones
NEWS_API_KEY=                # newsapi.org key (for live news)
STEAM_API_KEY=               # Steam Web API key (for Dota 2 stats)
RIOT_API_KEY=                # Riot Games API key (for VALORANT/LoL accounts)
RIOT_CLIENT_ID=              # Riot RSO OAuth client ID
RIOT_CLIENT_SECRET=          # Riot RSO OAuth client secret
```

> Local development needs a running PostgreSQL, but **no external keys**.

---

## Database Migrations

```bash
cd backend

# Run all pending migrations
alembic upgrade head

# Create a new migration after model changes
alembic revision --autogenerate -m "describe your change"

# Roll back one migration
alembic downgrade -1
```

---

## Testing

Run the full backend test suite:

```bash
cd backend
.venv\Scripts\pytest                     # Windows
# source .venv/bin/activate && pytest    # macOS/Linux
```

Tests use their own database: the name of your database plus `_test`, created automatically.
To use another one, set `TEST_DATABASE_URL`. Its name must contain `test`, because tests delete all data in it.

Run with coverage report:

```bash
pytest --cov=app --cov-report=term-missing
```

Run a specific test module:

```bash
pytest tests/test_matchmaking.py -v
```

The test suite covers:
- Auth flows, JWT validation, bcrypt hashing, and password recovery
- Matchmaking, compatibility, and role classification engines
- Game integrations (Riot, Steam, OpenDota) — verified and mocked
- WebSocket chat, squad management, friendship flows, and presence
- Multipart profile avatar uploads and file validation
- Repository CRUD, service edge cases, and exception handlers

---

## API Reference

Full interactive documentation is available at **http://127.0.0.1:8000/docs** when the backend is running.

### Key Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/v1/auth/register` | Register new user |
| `POST` | `/api/v1/auth/login` | Obtain JWT access token |
| `POST` | `/api/v1/auth/forgot-password` | Request password recovery verification token |
| `POST` | `/api/v1/auth/reset-password` | Complete password reset using signed token |
| `GET` | `/api/v1/profile/me` | Get authenticated user profile |
| `PUT` | `/api/v1/profile/me` | Update gamer profile details |
| `POST` | `/api/v1/profile/avatar` | Upload avatar image (JPG, PNG, WEBP, GIF, max 5MB) |
| `GET` | `/api/v1/survey/questions` | Get the survey questions |
| `POST` | `/api/v1/survey` | Submit survey answers |
| `POST` | `/api/v1/dna/generate` | Generate and save Gamer DNA™ |
| `GET` | `/api/v1/dna/me` | Get Gamer DNA™ card and psychometric radar |
| `GET` | `/api/v1/matchmaking/candidates` | List players of a game with match scores |
| `POST` | `/api/v1/matchmaking/evaluate-team` | Score a group of 2–5 players |
| `GET` | `/api/v1/compatibility/compare/{target_user_id}` | Get pairwise compatibility score |
| `POST` | `/api/v1/squads/recommend` | Get the best squad and top 10 teammates |
| `POST` | `/api/v1/teams` | Create a squad and invite players |
| `GET` | `/api/v1/teams/invites` | List your squad invitations |
| `PUT` | `/api/v1/teams/invites/{invite_id}` | Accept or decline an invitation |
| `GET` | `/api/v1/friends` | List confirmed friends |
| `GET` | `/api/v1/friends/requests` | List pending friend invitations |
| `GET` | `/api/v1/news` | Get esports news & patch notes (NewsAPI + DB cache) |
| `POST` | `/api/v1/news` | Publish news article (Admin only) |
| `GET` | `/api/v1/admin/analytics` | Get platform KPI metrics and moderation queue |
| `WS` | `/api/v1/chat/ws` | Real-time WebSocket tactical chat connection |
| `GET` | `/api/v1/games/steam/login` | Initiate Steam OpenID flow |
| `GET` | `/api/v1/games/riot/login` | Initiate Riot RSO OAuth flow |
| `GET` | `/health` | Health check |

---

## Architecture Overview

```
Browser
  │
  ▼
React SPA (Vite, port 5173)
  │  Axios HTTP + WebSocket
  ▼
FastAPI (Uvicorn, port 8000)
  ├── CORS Middleware
  ├── Request Logging Middleware
  ├── JWT Auth (PyJWT + bcrypt)
  │
  ├── /api/v1/*  ──► Router aggregator (app/api/v1/router.py)
  │                       │
  │                       ├── Endpoint handlers (app/routers/api_v1/endpoints/)
  │                       │       │
  │                       │       ├── Services (app/services/)
  │                       │       │       │
  │                       │       │       └── Repositories (app/repositories/)
  │                       │       │               │
  │                       │       │               └── SQLAlchemy async ORM
  │                       │       │                       │
  │                       │       │                       └── PostgreSQL
  │                       │       │
  │                       │       └── Scoring engines (app/core/)
  │                       │               ├── Compatibility Engine
  │                       │               ├── Role Classifier
  │                       │               ├── Matchmaking Engine
  │                       │               ├── Skill Profile Generator
  │                       │               ├── Squad Recommender
  │                       │               └── Explanation Engine
  │                       │
  │                       └── Providers (app/providers/)
  │                               ├── Riot Games API
  │                               ├── Steam Web API
  │                               └── OpenDota API
  │
  └── /api/v1/chat/ws  ──► WebSocket Manager (broadcast, rooms)
```

---

## Contributors

| Name | Role |
|------|------|
| Gaurav Ghude | Backend architecture, AI engines, game integrations |
| Yash Patil | Frontend (React), UI/UX, system integration |
| Atharv Ghorpade | Backend services, database design, testing |
| Ankur Kesarkar | API design, authentication, documentation |

*Vidyalankar Institute of Technology, Mumbai — Software Engineering Project (2026)*

---

## License

This project is an academic deliverable. All rights reserved by the contributors.
