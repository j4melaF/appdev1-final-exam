import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo, addTodoThunk } from "../features/todos/todosSlice";

function AddTodoForm({ useApi = true }) {
    const [title, setTitle] = useState("");
    const dispatch = useDispatch();

    const handleAdd = async (e) => {
        if (e) e.preventDefault();
        const t = title.trim();
        if (!t) return;

        if (useApi) {
            await dispatch(addTodoThunk({ title: t, completed: false }));
        } else {
            const newTodo = { id: Date.now(), title: t, completed: false };
            dispatch(addTodo(newTodo));
        }

        setTitle("");
    };

    return (
        <form onSubmit={handleAdd} style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <input
                aria-label="New todo"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Add a new task"
                className="todo-input"
            />
            <button type="submit" className="todo-btn">Add</button>
        </form>
    );
}

export default AddTodoForm;