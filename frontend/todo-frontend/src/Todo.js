import React, { useEffect, useState } from "react";
import axios from "axios";

function Todo({ user }) {
  const [task, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/tasks/${user.id}`)
      .then((res) => setTasks(res.data));
  }, [user]);

  const addTask = () => {
    axios
      .post("http://localhost:8080/api/tasks", {
        title,
        user: { id: user.id },
      })
      .then((res) => {
        setTasks((prev) => [...prev, res.data]);
        setTitle("");
      });
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/tasks/${id}`);

      // remove task from UI
      setTasks(task.filter((task) => task.id !== id));
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  };

  //update task
  const updateTask = async (id, updatedTask) => {
    try {
      const response = await axios.put(
        `http://localhost:8080/api/tasks/${id}`,
        updatedTask,
      );
      return response.data;
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const handleToggle = async (task) => {
    const updated = {
      ...task,
      completed: !task.completed,
    };

    await updateTask(task.id, updated);

    // update UI
    setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
  };

  return (
    <div className="todo-page">
      <div className="todo-card">
        <div className="todo-header">
          <h2>My Tasks</h2>
          <p>Keep your day organized with quick notes and clean priorities.</p>
        </div>
        <div className="todo-form">
          <input
            className="todo-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a new task"
          />

          <button className="todo-button" onClick={addTask}>
            Add
          </button>
        </div>
        <ul className="task-list">
          {task.map((item) => (
            <li className="task-item" key={item.id}>
              <span>{item.title}</span>
              <button
                className="delete-button"
                onClick={() => deleteTask(item.id)}
              >
                🗑
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Todo;
