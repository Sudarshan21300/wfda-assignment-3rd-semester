import React from "react";

function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <li
      style={{
        textDecoration: todo.completed ? "line-through" : "none",
        marginBottom: "10px",
      }}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />
      {todo.text}
      <button
        onClick={() => deleteTodo(todo.id)}
        style={{ marginLeft: "10px", color: "red" }}
      >
        Delete
      </button>
    </li>
  );
}

export default TodoItem;
