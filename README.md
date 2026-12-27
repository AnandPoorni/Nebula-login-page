# Nebula Login Project

A beginner-friendly React + Vite frontend with a Node.js + Express backend.
It uses mock credentials only. There is no database and this is not production authentication.

## Project structure

```text
nebula-login-project/
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── backend/
    ├── server.js
    └── package.json
```

## Requirements

Install Node.js (LTS) first. Open the project folder in VS Code.

## 1. Start the backend

Open a terminal in VS Code:

```bash
cd backend
npm install
npm run dev
```

The API runs at `http://localhost:5000`.

## 2. Start the frontend

Open a **second terminal**:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown by Vite (usually `http://localhost:5173`).
The Vite development server proxies `/api` requests to the backend.

## Deploy to Vercel

Import this repository in Vercel. The root `vercel.json` builds the frontend
and serves the login API as a Vercel function. No backend server needs to be
started separately after deployment.

## Demo login

Use these sample details:

- Email: `student@example.com`
- Password: `react123`

Any other email/password combination will show an error. These are only sample values for this assignment.

## What this project demonstrates

- React form state with `useState`
- Frontend checks for empty fields, email format and password length
- `fetch()` to send a POST request to Express
- Mock credential checking on the backend
- Loading, success, error and network-failure messages
- Redirect to the `/dashboard` route after a successful login

## Important

This is a learning project. It does not store users, hash passwords, create sessions, or provide production-grade authentication. Never use real passwords in a mock project.
