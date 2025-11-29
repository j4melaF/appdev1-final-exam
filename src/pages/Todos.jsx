import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTodos,
  addTodoThunk,
  updateTodoThunk,
  deleteTodoThunk,
  setTodos,
  addTodo,
  updateTodo,
  deleteTodo,
} from "../features/todos/todosSlice.js";
import AddTodoForm from "../components/AddTodoForm.jsx";
import TodoList from "../components/TodoList.jsx";

export default function Todos() {
  const dispatch = useDispatch();
  const { todos, loading, error } = useSelector((s) => s.todos);
  const [newTitle, setNewTitle] = useState("");
  const [useApi, setUseApi] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (useApi) {
      dispatch(fetchTodos());
    } else {
      
      dispatch(
        setTodos([
          { id: 1, title: "Learn Redux", completed: false },
          { id: 2, title: "Build app", completed: false },
        ])
      );
    }
  }, [dispatch, useApi]);

  const visibleTodos = useMemo(() => (useApi ? todos.slice(0, 10) : todos), [todos, useApi]);

  const handleAdd = async (e) => {
    e && e.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    if (useApi) {
      await dispatch(addTodoThunk({ title, completed: false }));
    } else {
      const newTodo = { id: Date.now(), title, completed: false };
      dispatch(addTodo(newTodo));
    }
    setNewTitle("");
  };

  const handleToggle = async (todo) => {
    if (useApi) {
      await dispatch(updateTodoThunk({ id: todo.id, changes: { completed: !todo.completed } }));
    } else {
      dispatch(updateTodo({ id: todo.id, changes: { completed: !todo.completed } }));
    }
  };

  const handleDelete = async (id) => {
    if (useApi) {
      await dispatch(deleteTodoThunk(id));
    } else {
      dispatch(deleteTodo(id));
    }
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.title);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  const submitEdit = async (id) => {
    const title = editText.trim();
    if (!title) return;
    if (useApi) {
      await dispatch(updateTodoThunk({ id, changes: { title } }));
    } else {
      dispatch(updateTodo({ id, changes: { title } }));
    }
    cancelEdit();
  };

  return (
    <div className="todos-page">
      <header className="todos-header">
        <h1 className="todos-title">Just do it.</h1>
        <div className="todos-meta">
          <div className="todos-datetime">{dateTime.toLocaleString()}</div>
          <div className="todos-mode">
            <label>
              <input type="checkbox" checked={useApi} onChange={() => setUseApi((v) => !v)} /> API Mode
            </label>
          </div>
        </div>
      </header>

      <AddTodoForm useApi={useApi} />

      {error && <div className="error-msg">Error: {JSON.stringify(error)}</div>}

      <div id="myUnOrdList">
        {loading && <div>Loading...</div>}
        <TodoList
          todos={visibleTodos}
          editingId={editingId}
          editText={editText}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onStartEdit={startEdit}
          onCancelEdit={cancelEdit}
          onEditTextChange={setEditText}
          onSubmitEdit={submitEdit}
        />
      </div>
    </div>
  );
}
