# Notes App Backend

REST API for a notes-taking application built with Node.js, Express, MongoDB (Mongoose), and JWT authentication.

## Setup
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and fill `MONGO_URI` and `JWT_SECRET`.
3. Start server: `npm start`

## Endpoints
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile` (Bearer token required)
- `POST /api/notes` (Bearer token required)
- `GET /api/notes` (Bearer token required)
- `GET /api/notes/:id` (Bearer token required)
- `PUT /api/notes/:id` (Bearer token required)
- `DELETE /api/notes/:id` (Bearer token required)
