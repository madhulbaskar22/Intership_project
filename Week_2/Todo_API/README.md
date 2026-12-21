# Assignment 1 – To-Do List REST API

## Run in VS Code
1. Extract this ZIP and open the folder in VS Code.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Make sure MongoDB is running locally, or set your own MongoDB Atlas URI in `.env`.
5. Run `npm run dev` (or `npm start`).

Open `http://localhost:5001` to check the API.

## Endpoints
Base URL: `http://localhost:5001/api/todos`

- `GET /api/todos` – list all tasks
- `POST /api/todos` – add task; JSON: `{"title":"Study Node.js","description":"Learn Express"}`
- `PUT /api/todos/TASK_ID` – update task; use an actual `_id`; JSON: `{"title":"Study MongoDB","completed":true}`
- `DELETE /api/todos/TASK_ID` – delete task; use an actual `_id`

Use Postman to send POST, PUT and DELETE requests. This is an API project, so responses are JSON, not a visual webpage.
