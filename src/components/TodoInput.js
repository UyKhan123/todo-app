import { useState } from "react";

function TodoInput({ addTask }) {
  const [task, setTask] = useState("");

  const handleAdd = () => {
    if (task.trim() !== "") {
      addTask(task);
      setTask("");
    }
  };

  return (
    <div>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task"
        style={{ padding: "8px", width: "200px" }}
      />
      <button
        onClick={handleAdd}
        style={{ marginLeft: "10px", padding: "8px" }}
      >
        Add task
      </button>
    </div>
  );
}

export default TodoInput;
