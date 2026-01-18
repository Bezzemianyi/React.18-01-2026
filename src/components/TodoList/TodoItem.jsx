import React from "react";

export const TodoItem = ({ id, task, completed, handleDelete }) => {
  return (
    <li>
      <input type="checkbox" />
      <span>{task}</span>
      <button onClick={() => handleDelete(id)}>Delete</button>
    </li>
  );
};
