import TodoItem from "./TodoItem";

function TodoList({
  todos,
  editingId,
  editText,
  onToggle,
  onDelete,
  onStartEdit,
  onCancelEdit,
  onEditTextChange,
  onSubmitEdit,
}) {
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          isEditing={editingId === todo.id}
          editText={editText}
          onToggle={onToggle}
          onDelete={onDelete}
          onStartEdit={onStartEdit}
          onCancelEdit={onCancelEdit}
          onEditTextChange={onEditTextChange}
          onSubmitEdit={onSubmitEdit}
        />
      ))}
    </ul>
  );
}

export default TodoList;
