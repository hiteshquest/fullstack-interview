# Simple Notes App (Mock Data)

This is a minimal notes application using an Express backend with in-memory mock data and a simple React frontend (served via CDN in a static HTML file).

Run the app:

1. Install server dependencies

```bash
cd server
npm install
```

2. Start the server (development)

```bash
npm start
# then open http://localhost:3000
```

Notes:
- The backend uses mock in-memory data located in `server/src/mock/notes.js`.
- The frontend is a single `client/index.html` file that uses React via CDN to keep the scaffold light.
