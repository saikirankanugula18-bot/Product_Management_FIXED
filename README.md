# Product Management System — Local setup

Open the extracted folder in VS Code. The backend entry point is backend/server.js; the database module is backend/config/db.js.

## Terminal 1 (PowerShell)

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Edit backend/.env with your MongoDB Atlas URI, a random JWT secret of at least 32 characters, and admin credentials. Then run:

```powershell
node createAdmin.js
npm run dev
```

Open http://localhost:5000/ to check the API. Keep this terminal running.

## Terminal 2 (PowerShell)

```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:5173/ and log in with the admin credentials you configured.

No live database, frontend build or deployment was verified in the packaging environment; npm registry was unreachable. Install dependencies on your machine with internet access. Do not commit .env or node_modules.
