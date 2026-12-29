# Week 3 – Assignment 1: Full Stack To-Do Application (MERN)

A complete Full Stack To-Do Application connecting a **React (Vite)** frontend with an **Express + MongoDB Atlas** backend.

## Features
- **Authentication:** User Register & Login with JWT (JSON Web Tokens) and `bcryptjs` password hashing.
- **Protected Routes:** React Router guards `/todos` so unauthenticated users are redirected to `/login`.
- **State Management:** React Context API (`AuthContext`) manages user session across page reloads.
- **To-Do CRUD:** Create, Read, Update (edit & toggle completed), and Delete tasks connected to MongoDB.
- **Form Validation:** Client-side and server-side validation with clear error messages.
- **API Communication:** Axios instance with automatic `Authorization: Bearer <token>` interceptor.

## Folder Structure
```text
FullStack_Todo_App/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── todoController.js
│   ├── middleware/authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Todo.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── todoRoutes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   ├── api/axios.js
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── context/AuthContext.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   └── TodoDashboard.jsx
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .env.example
    ├── .gitignore
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Setup & Run Instructions (VS Code)

### 1. Backend Setup
1. Open terminal in VS Code:
   ```bash
   cd backend
   npm install
   ```
2. Copy `.env.example` to `.env` and add your MongoDB Atlas URI and a JWT secret:
   ```env
   PORT=5002
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/fullstack_todo?retryWrites=true&w=majority
   JWT_SECRET=your_super_secret_jwt_key_here
   CLIENT_URL=http://localhost:5173
   ```
3. Start the backend server:
   ```bash
   npm run dev
   ```
   You should see: `MongoDB Connected` and `Server running on port 5002`.

### 2. Frontend Setup
1. Open a **second terminal** in VS Code:
   ```bash
   cd frontend
   npm install
   ```
2. (Optional) Copy `.env.example` to `.env` if your backend runs on a different port:
   ```env
   VITE_API_URL=http://localhost:5002/api
   ```
3. Start the React frontend:
   ```bash
   npm run dev
   ```
4. Open the URL shown in terminal (usually `http://localhost:5173`).

## GitHub Upload Reminder
Before uploading to GitHub (`Week_3/FullStack_Todo_App`), **do NOT upload** `.env` or `node_modules` folders.
