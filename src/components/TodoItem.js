import React from "react";

function TodoItem({ task, index, deleteTask }) {
  return (
    <li style={{ margin: "10px 0" }}>
      {task}
      <button
        onClick={() => deleteTask(index)}
        style={{ marginLeft: "10px", padding: "5px" }}
      >
        ❌ Delete
      </button>
    </li>
  );
}

export default TodoItem;
