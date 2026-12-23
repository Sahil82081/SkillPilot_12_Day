# SkillPilot Day 12 — Docker Compose Setup (API + React Frontend)

A containerized full-stack Express + React application using **Docker Compose** to run both the JWT-protected Todo API and the React frontend together on a shared bridge network.

> **Base app:** Copied from `Skill_Pilot_11_Day` (Express JWT-authenticated Todo API + React 18 / Tailwind frontend) into `SkillPilot_12_Day` and configured with Dockerfiles, Nginx reverse proxying, and Docker Compose.

## Task Implementation Steps

1. **Write separate Dockerfiles for backend and frontend**
   - `backend/Dockerfile` — `node:20-alpine` production image installing dependencies with `npm ci --omit=dev`, running as non-root `node`, exposing port `5000`, and defining a `/health` check.
   - `frontend/Dockerfile` — multi-stage build: `node:20-alpine` builds the React bundle with `REACT_APP_API_URL=/api`, then `nginx:1.27-alpine` serves static assets and proxies `/api/` to `http://backend:5000/` via `frontend/nginx.conf`.
   - `backend/.dockerignore` & `frontend/.dockerignore` keep images small and exclude local `node_modules`, `build`, and `.env` files.
2. **Define services in `docker-compose.yml` with proper networking**
   - `backend` and `frontend` services attached to the custom bridge network `skillpilot-network`.
   - `frontend` waits for `backend` healthcheck (`depends_on: condition: service_healthy`).
   - Host ports published: `http://localhost:3000` (frontend) and `http://localhost:5000` (backend API).
3. **Run `docker compose up` and verify both apps communicate**
   - See the verification commands below to test direct API health, proxied frontend-to-backend `/api/health`, and authenticated `/api/login` → `/api/todos` flow.
4. **Document start/stop commands for future use**
   - All lifecycle commands are documented below.

## Project Structure

```text
SkillPilot_12_Day/
├── backend/
│   ├── src/
│   ├── test/
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── .env.example
├── docker-compose.yml
└── README.md
```

## Architecture & Networking

```text
Browser ──► http://localhost:3000 ──► frontend (Nginx :80)
                                          │
                                          ├── /       ──► React SPA static files
                                          └── /api/*  ──► http://backend:5000/* (skillpilot-network)

Direct API access: http://localhost:5000/health
```

- Because Nginx proxies `/api/` to `http://backend:5000/` over `skillpilot-network`, the frontend container communicates with the backend using Docker Compose service DNS (`backend`) and the browser makes same-origin requests without CORS issues.

## Docker Compose Commands

> On newer Docker Desktop versions, use `docker compose` (space). On legacy Compose v1 installations, `docker-compose` (hyphen) works equivalently.

### Start (build & run)

```bash
# Build images and start both services in the foreground
docker compose up --build

# Or start in detached (background) mode
docker compose up -d --build
```

### Check Status & Logs

```bash
# List running containers and health status
docker compose ps

# Follow logs from all services
docker compose logs -f

# Follow logs from a single service
docker compose logs -f backend
docker compose logs -f frontend
```

### Stop & Clean Up

```bash
# Stop containers without removing them
docker compose stop

# Stop and remove containers and the Compose network
docker compose down

# Stop, remove containers, network, and locally built images
docker compose down --rmi local
```

### Restart / Rebuild Single Service

```bash
docker compose restart backend
docker compose up -d --build frontend
```

## Verify Both Apps Communicate

Once `docker compose up -d --build` is running and `docker compose ps` shows `backend` as `(healthy)`:

```bash
# 1. Backend direct health check
curl http://localhost:5000/health

# 2. Frontend serving React app
curl -I http://localhost:3000

# 3. Frontend Nginx proxying to backend over Docker network
curl http://localhost:3000/api/health

# 4. Login through the frontend proxy and verify JWT response
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password123"}'
```

Or open `http://localhost:3000` in your browser and sign in with the demo credentials:

| Field    | Default Value | Env Override    |
| -------- | ------------- | --------------- |
| Username | `admin`       | `DEMO_USERNAME` |
| Password | `password123` | `DEMO_PASSWORD` |

## Optional Environment Overrides

Copy `.env.example` to `.env` in the repository root to customize ports, credentials, or `JWT_SECRET` before running `docker compose up`:

```bash
cp .env.example .env
```

> **Note:** Replace `JWT_SECRET` with a strong random value for any non-local deployment.
