import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5004;

app.use(cors());
app.use(express.json());

let tasks = [
  {
    id: "1",
    title: "Verify Multer Image Upload on GitHub",
    priority: "high",
    completed: true,
    createdAt: new Date().toISOString()
  },
  {
    id: "2",
    title: "Test Task Manager CRUD endpoints",
    priority: "medium",
    completed: false,
    createdAt: new Date().toISOString()
  }
];

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    service: "Task Manager API",
    endpoints: {
      list: "GET /api/tasks",
      create: "POST /api/tasks",
      toggle: "PATCH /api/tasks/:id",
      remove: "DELETE /api/tasks/:id"
    }
  });
});

app.get("/api/tasks", (req, res) => {
  const { status } = req.query;
  if (status === "completed") {
    return res.json(tasks.filter((t) => t.completed));
  }
  if (status === "pending") {
    return res.json(tasks.filter((t) => !t.completed));
  }
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const title = String(req.body?.title || "").trim();
  const priority = ["low", "medium", "high"].includes(req.body?.priority)
    ? req.body.priority
    : "medium";

  if (!title) {
    return res.status(400).json({ error: "Task title is required" });
  }

  const newTask = {
    id: String(Date.now()),
    title,
    priority,
    completed: false,
    createdAt: new Date().toISOString()
  };

  tasks = [newTask, ...tasks];
  res.status(201).json(newTask);
});

app.patch("/api/tasks/:id", (req, res) => {
  const idx = tasks.findIndex((t) => t.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  if (typeof req.body?.completed === "boolean") {
    tasks[idx].completed = req.body.completed;
  } else {
    tasks[idx].completed = !tasks[idx].completed;
  }

  if (req.body?.title && String(req.body.title).trim()) {
    tasks[idx].title = String(req.body.title).trim();
  }

  res.json(tasks[idx]);
});

app.delete("/api/tasks/:id", (req, res) => {
  const before = tasks.length;
  tasks = tasks.filter((t) => t.id !== req.params.id);
  if (tasks.length === before) {
    return res.status(404).json({ error: "Task not found" });
  }
  res.json({ deleted: true, id: req.params.id });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
