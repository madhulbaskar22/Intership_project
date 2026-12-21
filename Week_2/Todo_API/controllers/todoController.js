const Task = require("../models/Task");

// GET /api/todos - get all tasks
exports.getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json({ count: tasks.length, tasks });
  } catch (error) {
    next(error);
  }
};

// POST /api/todos - add a task
exports.createTask = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Please enter a task title." });
    }

    const task = await Task.create({ title, description });
    res.status(201).json({ message: "Task created successfully", task });
  } catch (error) {
    next(error);
  }
};

// PUT /api/todos/:id - update a task
exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json({ message: "Task updated successfully", task });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/todos/:id - delete a task
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json({ message: "Task deleted successfully", task });
  } catch (error) {
    next(error);
  }
};