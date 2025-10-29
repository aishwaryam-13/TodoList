import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000", // main backend URL
});

// ✅ Get all todos
export const getTodos = async () => {
  const response = await API.get("/todos");
  return response.data;
};

// ✅ Add a new todo
export const addTodo = async (newTodo) => {
  const response = await API.post("/todos", newTodo);
  return response.data;
};

// ✅ Delete a todo
export const deleteTodo = async (id) => {
  await API.delete(`/todos/${id}`);
};

// ✅ Update a todo
export const updateTodo = async (id, updatedTodo) => {
  const response = await API.put(`/todos/${id}`, updatedTodo);
  return response.data;
};
