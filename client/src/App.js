import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  const API_URL = "http://localhost:5000/api/todos";

  // Fetch tasks from backend
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await axios.get(API_URL);
        setTasks(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchTasks();
  }, []);

  // Add Task
  const addTask = async () => {
    if (task.trim() === "") {
      alert("Task cannot be empty");
      return;
    }

    try {
      const res = await axios.post(API_URL, { title: task, status: "pending" });
      setTasks([...tasks, res.data]);
      setTask("");
    } catch (err) {
      console.log(err);
    }
  };

  // Delete Task
  const deleteTask = async (index) => {
    const t = tasks[index];
    try {
      await axios.delete(`${API_URL}/${t._id}`);
      setTasks(tasks.filter((_, i) => i !== index));
    } catch (err) {
      console.log(err);
    }
  };

  // Toggle Complete
  const toggleTask = async (index) => {
    const t = tasks[index];
    try {
      const res = await axios.put(`${API_URL}/${t._id}`, {
        title: t.title || t.text,
        status: t.status === "pending" ? "completed" : "pending"
      });

      const updatedTasks = tasks.map((task, i) =>
        i === index ? res.data : task
      );
      setTasks(updatedTasks);
    } catch (err) {
      console.log(err);
    }
  };

  // Filter Tasks
  const filteredTasks = tasks.filter((t) => {
    if (filter === "completed") return t.status === "completed";
    if (filter === "pending") return t.status === "pending";
    return true;
  });

  return (
    <div className="container">
      <h1>Todo App</h1>

      {/* Input */}
      <div className="input-section">
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button onClick={addTask}>Add</button>
      </div>

      {/* Filters */}
      <div className="filters">
        {["all", "completed", "pending"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={filter === f ? "active" : ""}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Task List */}
      <ul>
        {filteredTasks.length === 0 && <p className="empty">No tasks found</p>}

        {filteredTasks.map((t, index) => (
          <li key={t._id} className={t.status === "completed" ? "completed" : ""}>
            <span>{t.title || t.text}</span>

            <div className="btn-group">
              <button onClick={() => toggleTask(index)} className="complete-btn">
                {t.status === "completed" ? "⟳" : "✔"}
              </button>

              <button onClick={() => deleteTask(index)} className="delete-btn">
                ❌
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;