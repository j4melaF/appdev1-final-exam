import React from "react";

function TodoItem({
  todo,
  isEditing,
  editText,
  onToggle,
  onDelete,
  onStartEdit,
  onCancelEdit,
  onEditTextChange,
  onSubmitEdit,
}) {
  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={!!todo.completed}
        onChange={() => onToggle(todo)}
      />
      <div className="todo-content">
        {isEditing ? (
          <div className="edit-form">
            <input
              className="edit-input"
              value={editText}
              onChange={(e) => onEditTextChange(e.target.value)}
            />
            <button className="btn" onClick={() => onSubmitEdit(todo.id)}>
              Save
            </button>
            <button className="btn" onClick={onCancelEdit}>
              Cancel
            </button>
          </div>
        ) : (
          <>
            <span
              className="todo-title"
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.title}
            </span>
            <span className="todo-actions">
              <button className="btn" onClick={() => onStartEdit(todo)}>
                Edit
              </button>
              <button
                className="btn btn-danger"
                onClick={() => onDelete(todo.id)}
              >
                Delete
              </button>
            </span>
          </>
        )}
      </div>
    </li>
  );
}

export default TodoItem;