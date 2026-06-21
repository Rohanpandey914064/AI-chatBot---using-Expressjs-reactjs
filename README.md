# AI chatBot

A small full-stack demo: a Node backend using Google's Generative AI library and a Vite + React frontend.

**Project structure**
- **Backend**: server and API endpoints — [Backend/index.js](Backend/index.js#L1)
- **Frontend**: React app (Vite) — [Frontend/src/main.jsx](Frontend/src/main.jsx#L1)

**Prerequisites**
- Node.js (v16+ recommended)
- npm or yarn

**Quick start (Backend)**
- Install dependencies:

```bash
cd Backend
npm install
```

- Create a `.env` file in `Backend/` with the following values:

```
KEY=your_google_api_key_here
PORT=5000
```

- Run the server:

```bash
# development (uses nodemon if available)
npm start
# or run directly
node index.js
```

The backend exposes POST /ask which accepts JSON { "question": "..." }.

**Quick start (Frontend)**
- Install dependencies and run the dev server:

```bash
cd Frontend
npm install
npm run dev
```

- The frontend is configured with Vite. Build for production with `npm run build` and preview with `npm run preview`.

**Useful files**
- Server entry: [Backend/index.js](Backend/index.js#L1)
- Backend package config: [Backend/package.json](Backend/package.json#L1)
- Frontend entry: [Frontend/src/main.jsx](Frontend/src/main.jsx#L1)
- Frontend package config: [Frontend/package.json](Frontend/package.json#L1)

**Notes**
- The backend expects a valid Google Generative AI `KEY` in `Backend/.env`.
- If `nodemon` is not installed globally the `start` script may fail; use `node index.js` or install nodemon as a dev dependency.

If you want, I can also:
- add a `.env.example` file
- add a root-level `package.json` to run both services with one command
- commit these changes
