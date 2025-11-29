import axios from "axios";

const baseURL = typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_API_BASE_URL
  ? import.meta.env.VITE_API_BASE_URL
  : "https://jsonplaceholder.typicode.com";

const api = axios.create({ baseURL });

/**
 * Fetch all todos
 * @returns {Promise<Array>} 
 */
export async function getTodosAPI() {
  try {
    const res = await api.get("/todos");
    return res.data;
  } catch (err) {
    throw err.response?.data || err;
  }
}

/**
 * Add a new todo
 * @param {Object} todo 
 * @returns {Promise<Object>} 
 */
export async function addTodoAPI(todo) {
  try {
    const res = await api.post("/todos", todo);
    return res.data;
  } catch (err) {
    throw err.response?.data || err;
  }
}

/**
 * Update a todo by id
 * @param {string|number} id
 * @param {Object} changes
 * @returns {Promise<Object>} 
 */
export async function updateTodoAPI(id, changes) {
  try {
    const res = await api.patch(`/todos/${id}`, changes);
    return res.data;
  } catch (err) {
    throw err.response?.data || err;
  }
}

/**
 * Delete a todo by id
 * @param {string|number} id
 * @returns {Promise<null|Object>} 
 */
export async function deleteTodoAPI(id) {
  try {
    const res = await api.delete(`/todos/${id}`);
    return res.data;
  } catch (err) {
    throw err.response?.data || err;
  }
}

export default api;
