import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getTodosAPI, addTodoAPI, updateTodoAPI, deleteTodoAPI } from "./todosAPI.js";

// Async thunks
export const fetchTodos = createAsyncThunk(
	"todos/fetchTodos",
	async (_, { rejectWithValue }) => {
		try {
			return await getTodosAPI();
		} catch (err) {
			return rejectWithValue(err);
		}
	}
);

export const addTodoThunk = createAsyncThunk(
	"todos/addTodo",
	async (todo, { rejectWithValue }) => {
		try {
			return await addTodoAPI(todo);
		} catch (err) {
			return rejectWithValue(err);
		}
	}
);

export const updateTodoThunk = createAsyncThunk(
	"todos/updateTodo",
	async ({ id, changes }, { rejectWithValue }) => {
		try {
			return await updateTodoAPI(id, changes);
		} catch (err) {
			return rejectWithValue(err);
		}
	}
);

export const deleteTodoThunk = createAsyncThunk(
	"todos/deleteTodo",
	async (id, { rejectWithValue }) => {
		try {
			await deleteTodoAPI(id);
			return id;
		} catch (err) {
			return rejectWithValue(err);
		}
	}
);

const initialState = {
	todos: [],
	loading: false,
	error: null
};

const todosSlice = createSlice({
	name: "todos",
	initialState,
	reducers: {
		setTodos(state, action) {
			state.todos = action.payload;
		},
		addTodo(state, action) {
			state.todos.unshift(action.payload);
		},
		updateTodo(state, action) {
			const { id, changes } = action.payload;
			const todo = state.todos.find((t) => t.id === id);
			if (todo) {
				Object.assign(todo, changes);
			}
		},
		deleteTodo(state, action) {
			const id = action.payload;
			state.todos = state.todos.filter((t) => t.id !== id);
		},
	},
	extraReducers: (builder) => {
		// fetchTodos
		builder
			.addCase(fetchTodos.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchTodos.fulfilled, (state, action) => {
				state.loading = false;
				state.todos = action.payload;
			})
			.addCase(fetchTodos.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			});

		// addTodoThunk
		builder
			.addCase(addTodoThunk.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(addTodoThunk.fulfilled, (state, action) => {
				state.loading = false;
				const payload = {
					title: action.payload?.title ?? "",
					completed: action.payload?.completed ?? false,
					...action.payload,
				};
				state.todos.unshift(payload);
			})
			.addCase(addTodoThunk.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			});

		// updateTodoThunk
		builder
			.addCase(updateTodoThunk.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(updateTodoThunk.fulfilled, (state, action) => {
				state.loading = false;
				const updated = action.payload || {};
				const index = state.todos.findIndex((t) => t.id === updated.id);
				if (index !== -1) {
					Object.assign(state.todos[index], updated);
				}
			})
			.addCase(updateTodoThunk.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			});

		// deleteTodoThunk
		builder
			.addCase(deleteTodoThunk.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(deleteTodoThunk.fulfilled, (state, action) => {
				state.loading = false;
				state.todos = state.todos.filter((t) => t.id !== action.payload);
			})
			.addCase(deleteTodoThunk.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			});
	}
});

export const { setTodos, addTodo, updateTodo, deleteTodo } = todosSlice.actions;

export default todosSlice.reducer;

