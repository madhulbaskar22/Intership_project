import { useEffect, useState } from "react";

const API_URL = "http://localhost:5004/api/tasks";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadTasks(currentFilter = filter) {
    setLoading(true);
    setError("");
    try {
      const url =
        currentFilter === "all" ? API_URL : `${API_URL}?status=${currentFilter}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to load tasks");
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      setError(err.message || "Backend not reachable on port 5004");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks(filter);
  }, [filter]);

  async function handleAddTask(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setError("");

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), priority })
      });
      if (!res.ok) throw new Error("Failed to add task");
      setTitle("");
      await loadTasks(filter);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggle(task) {
    setError("");
    try {
      const res = await fetch(`${API_URL}/${task.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !task.completed })
      });
      if (!res.ok) throw new Error("Failed to update task");
      await loadTasks(filter);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setError("");
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete task");
      await loadTasks(filter);
    } catch (err) {
      setError(err.message);
    }
  }

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="container">
      <header className="header">
        <h1>TaskFlow — Week 3 Assignment 3</h1>
        <p>Full-Stack Task Manager (Express REST API + React Preview)</p>
      </header>

      <form className="card form" onSubmit={handleAddTask}>
        <input
          type="text"
          placeholder="Enter a new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit">Add Task</button>
      </form>

      <div className="toolbar">
        <div className="filters">
          {["all", "pending", "completed"].map((tab) => (
            <button
              key={tab}
              type="button"
              className={filter === tab ? "active" : ""}
              onClick={() => setFilter(tab)}
            >
              {tab[0].toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
        <span className="summary">
          Showing {tasks.length} ({completedCount} completed)
        </span>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="card">
        {loading ? (
          <p className="empty">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="empty">No tasks in this view.</p>
        ) : (
          <ul className="list">
            {tasks.map((task) => (
              <li key={task.id} className={task.completed ? "done" : ""}>
                <label className="task-main">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleToggle(task)}
                  />
                  <span>{task.title}</span>
                </label>
                <div className="actions">
                  <span className={`badge ${task.priority}`}>{task.priority}</span>
                  <button
                    type="button"
                    className="danger"
                    onClick={() => handleDelete(task.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
