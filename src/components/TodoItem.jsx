import { useState } from "react";
import { useTodos } from "../context/TodoContext";
import React from "react";

function TodoItem({ todo }) {
  const { toggleTodo, removeTodo, editTodo } = useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleEdit = () => {
    if (!newText.trim()) return;
    editTodo(todo.id, newText);
    setIsEditing(false);
  };

  return (
    <li>
      {isEditing ? (
        <>
          <input value={newText} onChange={(e) => setNewText(e.target.value)} />
          <button onClick={handleEdit}>Salvar</button>
        </>
      ) : (
        <>
          <span
            onClick={() => toggleTodo(todo.id)}
            className={todo.completed ? "completed" : ""}>
            {todo.text}
          </span>

          <div>
            <button onClick={() => setIsEditing(true)}>✏️</button>
            <button onClick={() => removeTodo(todo.id)}>❌</button>
          </div>
        </>
      )}
    </li>
  );
}

export default React.memo(TodoItem);
