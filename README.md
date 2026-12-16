# MERN Frontend Exercise

A React + Vite frontend for the MERN JWT authentication exercise.

## Prerequisites

- Node.js and npm
- MongoDB running locally

## Frontend setup

Open a terminal in this directory and run:

```powershell
cd "C:\Users\placement\Desktop\MERN-FSD\4-MERN-FrontendExercise"
npm install
npm run dev
```

Open `http://127.0.0.1:5173/` in a browser.

Press `Ctrl+C` in the terminal to stop the frontend server.

## Backend setup

Open a second terminal and start the JWT backend:

```powershell
cd "C:\Users\placement\Desktop\MERN-FSD\02-MERN-JWT-AUTH-EXERCISE"
npm install
node index.js
```

The backend runs at `http://localhost:5000/`. Its health endpoint is `http://localhost:5000/health`.

The frontend proxies `/api` requests to `http://localhost:5000`, so both servers must be running.

## Available frontend scripts

```powershell
npm run dev
npm run build
npm run lint
npm run preview
```
