# User Authentication REST API

Node.js, Express, MongoDB Atlas, and JWT authentication REST API.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file based on `.env.example`:
   ```env
   PORT=5001
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_long_random_secret
   JWT_EXPIRES_IN=1d
   ```
3. Start the server:
   ```bash
   npm run dev
   ```

## Endpoints

- `GET /` — API health check
- `POST /api/auth/register` — Register a new user (`{"name","email","password"}`)
- `POST /api/auth/login` — Login and get JWT token (`{"email","password"}`)
- `GET /api/auth/me` — Get current user (`Authorization: Bearer <token>`)
