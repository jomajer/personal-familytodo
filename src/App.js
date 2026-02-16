import React, { useState } from "react";
import "./App.css";

const USERS = ["Mama", "Tata", "Sin", "Kćerka1", "Kćerka2"];

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      text: "Pročitati lektiru",
      owner: "Mama",
    },
  ]);

  const [newTaskText, setNewTaskText] = useState("");
  const [selectedUser, setSelectedUser] = useState(USERS[0]);

  const handleAddTask = (e) => {
    e.preventDefault();

    const trimmed = newTaskText.trim();
    if (!trimmed) return;

    const newTask = {
      id: Date.now(),
      text: trimmed,
      owner: selectedUser,
    };

    setTasks([...tasks, newTask]);
    setNewTaskText("");
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="app-container">
      <h1>Obiteljska To-Do lista</h1>

      <form onSubmit={handleAddTask} className="task-form">
        <label>
          Korisnik:
          <select
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
          >
            {USERS.map((user) => (
              <option key={user} value={user}>
                {user}
              </option>
            ))}
          </select>
        </label>

        <label>
          Novi zadatak:
          <input
            type="text"
            placeholder="npr. Baciti smeće"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
          />
        </label>

        <button type="submit">Dodaj zadatak</button>
      </form>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <span className="task-text">{task.text}</span>
            <span className="task-owner">({task.owner})</span>
            <button
              className="delete-button"
              onClick={() => handleDeleteTask(task.id)}
            >
              Obriši
            </button>
          </li>
        ))}

        {tasks.length === 0 && (
          <li className="empty-state">Još nema zadataka.</li>
        )}
      </ul>
    </div>
  );
}

export default App;