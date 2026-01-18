import React, { useState } from "react";
import todosData from "../../assets/todos";
import { TodoItem } from "./TodoItem";
const TodoList = () => {
  const [todos, setTodos] = useState(todosData);
  const [newTask, setNewTask] = useState("");
  const handleDelete = (id) => {
    const newData = todos.filter((item) => item.id !== id);
    setTodos(newData);
  };
  const addTask = () => {
    const newObj = {
      id: crypto.randomUUID(),
      task: newTask,
    };
    setTodos((prev) => [...prev, newObj]);
    setNewTask("");
  };
  return (
    <div>
      <div className="">
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          type="text"
        />
        <button onClick={addTask}>Add</button>
      </div>
      <ul>
        {todos.map((todo) => (
          <TodoItem key={todo.id} {...todo} handleDelete={handleDelete} />
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
