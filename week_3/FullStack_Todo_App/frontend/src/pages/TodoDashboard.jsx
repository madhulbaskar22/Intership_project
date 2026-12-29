import { useEffect, useState } from 'react';
import API from '../api/axios';

export default function TodoDashboard() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchTodos = async () => {
    try {
      const { data } = await API.get('/todos');
      setTodos(data);
    } catch (err) {
      setError('Failed to load tasks.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Task title is required.');
      return;
    }

    try {
      if (editingId) {
        const { data } = await API.put(`/todos/${editingId}`, { title, description });
        setTodos((prev) => prev.map((t) => (t._id === editingId ? data : t)));
        setEditingId(null);
      } else {
        const { data } = await API.post('/todos', { title, description });
        setTodos((prev) => [data, ...prev]);
      }
      setTitle('');
      setDescription('');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save task.');
    }
  };

  const toggleComplete = async (todo) => {
    try {
      const { data } = await API.put(`/todos/${todo._id}`, {
        completed: !todo.completed,
      });
      setTodos((prev) => prev.map((t) => (t._id === todo._id ? data : t)));
    } catch {
      setError('Could not update task status.');
    }
  };

  const startEdit = (todo) => {
    setEditingId(todo._id);
    setTitle(todo.title);
    setDescription(todo.description || '');
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/todos/${id}`);
      setTodos((prev) => prev.filter((t) => t._id !== id));
    } catch {
      setError('Could not delete task.');
    }
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'completed') return todo.completed;
    if (filter === 'pending') return !todo.completed;
    return true;
  });

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="dashboard">
      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-num">{todos.length}</span>
          <span className="stat-label">Total Tasks</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">{todos.length - completedCount}</span>
          <span className="stat-label">Pending</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">{completedCount}</span>
          <span className="stat-label">Completed</span>
        </div>
      </div>

      <div className="card form-card">
        <h3>{editingId ? 'Edit Task' : 'Add New Task'}</h3>
        {error && <div className="alert error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              placeholder="Task title (required)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="form-group">
            <input
              type="text"
              placeholder="Short description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="btn-row">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update Task' : 'Add Task'}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setEditingId(null);
                  setTitle('');
                  setDescription('');
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="filter-bar">
        {['all', 'pending', 'completed'].map((type) => (
          <button
            key={type}
            className={`filter-btn ${filter === type ? 'active' : ''}`}
            onClick={() => setFilter(type)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading">Loading your tasks...</div>
      ) : filteredTodos.length === 0 ? (
        <div className="empty-state">No tasks found. Add one above!</div>
      ) : (
        <div className="todo-list">
          {filteredTodos.map((todo) => (
            <div key={todo._id} className={`todo-item ${todo.completed ? 'done' : ''}`}>
              <div className="todo-left">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo)}
                />
                <div>
                  <h4>{todo.title}</h4>
                  {todo.description && <p>{todo.description}</p>}
                </div>
              </div>
              <div className="todo-actions">
                <button className="btn btn-sm" onClick={() => startEdit(todo)}>
                  Edit
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(todo._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
