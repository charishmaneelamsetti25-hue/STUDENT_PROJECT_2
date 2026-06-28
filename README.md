# Charishma - Student Assignment Submission System

This is a full-stack MERN student project. It is different from the first project because it includes a React frontend, an Express backend, and MongoDB database integration for real student assignment records.

## Features

- Student registration form with MongoDB storage
- Assignment creation with due dates and max score
- Submission tracking with review status updates
- Dashboard showing students, assignments, and pending reviews
- REST API backend for CRUD operations

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB + Mongoose

## Project Structure

```text
charishma/
├── backend/
├── public/
├── src/
├── index.html
├── package.json
└── vite.config.js
```

## Frontend Setup

```bash
npm install
npm run dev
```

The frontend runs on `http://localhost:5173`.

## Backend Setup

Open a second terminal inside `backend`:

```bash
cd backend
npm install
cp .env.example .env
```

Add your MongoDB connection string inside `.env`:

```text
MONGO_URI=mongodb://127.0.0.1:27017/student_assignment_system
PORT=5000
```

Start the backend:

```bash
npm run dev
```

The backend runs on `http://localhost:5000`.

## API Routes

- `GET /api/students`
- `POST /api/students`
- `GET /api/assignments`
- `POST /api/assignments`
- `GET /api/submissions`
- `POST /api/submissions`
- `PATCH /api/submissions/:id/status`

## Notes

- Sample data is seeded automatically when the database is empty.
- If the backend is not running, the frontend shows a clear connection error.

## Deployment Notes

- Frontend can be hosted on GitHub Pages, Netlify, or Vercel.
- Backend cannot run on GitHub Pages. Deploy `backend/` separately on Render, Railway, or another Node host.
- Before deploying the frontend, create a frontend `.env` with:

```text
VITE_API_URL=https://your-backend-service-url/api
```

- Before deploying the backend, create `backend/.env` from `backend/.env.example` and add your real MongoDB Atlas URI.
- The app uses `HashRouter`, so GitHub Pages routing works without server-side rewrite rules.
