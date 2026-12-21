require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const todoRoutes = require("./routes/todoRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ message: "To-Do List REST API is running", endpoint: "/api/todos" }));
app.use("/api/todos", todoRoutes);
app.use((req, res) => res.status(404).json({ message: "Route not found" }));
app.use((err, req, res, next) => res.status(500).json({ message: err.message || "Server error" }));

const PORT = process.env.PORT || 5001;
connectDB().then(() => app.listen(PORT, () => console.log(`To-Do API running at http://localhost:${PORT}`)))
  .catch(err => { console.error("Could not start server:", err.message); process.exit(1); });
