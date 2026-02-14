# Pulse Link UI (Frontend)

Lightweight React + Vite frontend for the Pulse Link REST API described in `instructions.dat`.

Getting started

1. Install dependencies

```bash
npm install
```

2. Start dev server

```bash
npm run dev
```

By default the app expects the API to be reachable at `http://localhost:3000/api`. To change this, set the env var `VITE_API_BASE` (for example: `VITE_API_BASE=https://api.example.com/api npm run dev`).

What I built

- React + Vite scaffold
- Routes and pages for auth, devices, users, subscribers, and assignments
- Minimal API service wrapper using axios

Assumptions & next steps

- This is a UI scaffold wired to the API routes listed in `instructions.dat`. The app uses live network calls to the API; if the backend isn't running, the pages will show error messages and fallback UI.
- Next: add forms validations, pagination, error boundaries, and improved responsive styles.
# pulse_link_ui
