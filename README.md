# Cloud IDS MERN

A scaffolded MERN (MongoDB, Express, React + Vite, Node) Intrusion Detection System with JWT auth, rules, logs, and realtime alerts via Socket.IO.

## Getting Started

- Dev (requires local Mongo):
  - Server: `cd server && npm run dev`
  - Client: `cd client && npm run dev`

- Docker Compose (Mongo + App):
  - `docker compose up --build`

## Env

Create `.env` at repo root or in `server/.env` and `client/.env`:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ids
JWT_SECRET=devsecret
CORS_ORIGIN=http://localhost:5173
VITE_API_URL=http://localhost:5000/api
```

## Seed Data

```
cd server
node ./scripts/seed.js
```
