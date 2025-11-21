import { useState } from "react";
import "../css/App.css";

const TodoList = () => {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");

  const handleSaveClick = () => {
    if (task.trim() === "") return alert("Please enter your task!");

    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  };

  const handleDelClick = (id) => {
    const newTasks = tasks.filter((item) => item.id !== id);
    setTasks(newTasks);
  };

  const handleToggle = (id) => {
    setTasks((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  return (
    <div className="container">
      <h1>
        Todo-<span>List</span>
        <span className="developer">By: RelDevX</span>
      </h1>

      <div className="control-add-task">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={handleSaveClick}>Add Task</button>
      </div>

      <ul>
        {tasks.map((value) => (
          <li key={value.id} onClick={() => handleToggle(value.id)}>
            <span className={value.completed ? "finished" : ""}>
              {value.text}
            </span>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDelClick(value.id);
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
