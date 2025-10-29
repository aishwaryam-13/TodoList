import React, { useEffect, useState } from "react";
import {
  getTodos,
  addTodo,
  deleteTodo,
  updateTodo,
} from "../services/Services";
import './todo.css'

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [deletedTodos, setDeletedTodos] = useState([]);

  const fetchTodos = async () => {
    setLoading(true);
    const data = await getTodos();
    setTodos(data);
    setLoading(false);
  };

  const fetchDeletedTodos = () => {
    const stored = JSON.parse(localStorage.getItem("deletedTodos")) || [];
    setDeletedTodos(stored);
  };

  useEffect(() => {
    fetchTodos();
    fetchDeletedTodos();
  }, []);

  const handleAdd = async () => {
    if (!newTodo.trim()) return;
    const todo = { title: newTodo, completed: false };
    await addTodo(todo);
    setNewTodo("");
    fetchTodos();
  };

  const handleDelete = async (id) => {
    const deletedTodo = todos.find((todo) => todo.id === id);
    const existingDeleted =
      JSON.parse(localStorage.getItem("deletedTodos")) || [];
    const updatedDeleted = [...existingDeleted, deletedTodo];
    localStorage.setItem("deletedTodos", JSON.stringify(updatedDeleted));
    setDeletedTodos(updatedDeleted);

    await deleteTodo(id);
    fetchTodos();
  };

  const handleToggle = async (id, currentStatus) => {
    await updateTodo(id, { completed: !currentStatus });
    fetchTodos();
  };

  const handleEdit = (todo) => {
    setEditId(todo.id);
    setEditTitle(todo.title);
  };

  const handleSave = async (id) => {
    if (!editTitle.trim()) return;
    await updateTodo(id, { title: editTitle });
    setEditId(null);
    setEditTitle("");
    fetchTodos();
  };

  const clearDeletedTodos = () => {
    localStorage.removeItem("deletedTodos");
    setDeletedTodos([]);
  };

  return (
    <div className="container mt-5">
      <div
        className="card shadow-lg p-4 mx-auto"
        style={{ maxWidth: "600px", borderRadius: "15px" }}
      >
        <h2 className="text-center mb-4 text-secondary fw-bold">
          <i className="bi bi-list-check me-8"></i> My Todo List
        </h2>

        <div className="input-group mb-4">
          <input
            type="text"
            className="form-control form-control-lg"
            placeholder="ADD YOUR TODOS"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
          />
          <button onClick={handleAdd} className="btn btn-warning btn-lg px-4">
            <i className="bi bi-plus-circle"></i> Add
          </button>
        </div>

        {loading ? (
          <div className="text-center text-secondary py-4">Loading...</div>
        ) : todos.length === 0 ? (
          <div className="text-center text-muted py-4">
            <i className="bi bi-emoji-smile" style={{ fontSize: "1.8rem" }}></i>
            <p className="mt-2">Your Todos</p>
          </div>
        ) : (
          <ul className="list-group list-group-flush">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className={`list-group-item d-flex justify-content-between align-items-center py-3 ${
                  todo.completed ? "list-group-item-success bg-opacity-50" : ""
                }`}
              >
                {editId === todo.id ? (
                  <>
                    <input
                      type="text"
                      className="form-control me-2"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      style={{ maxWidth: "60%" }}
                    />
                    <div>
                      <button
                        className="btn btn-sm btn-success me-2"
                        onClick={() => handleSave(todo.id)}
                      >
                        <i className="bi bi-check-lg"></i> Update
                      </button>
                      <button
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => setEditId(null)}
                      >
                        <i className="bi bi-x-lg"></i> Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <span
                      onClick={() => handleToggle(todo.id, todo.completed)}
                      style={{
                        textDecoration: todo.completed
                          ? "line-through"
                          : "none",
                        cursor: "pointer",
                      }}
                      className="fw-semibold"
                    >
                      {todo.title}
                    </span>
                    <div>
                      <button
                        onClick={() => handleEdit(todo)}
                        className="btn btn-sm btn-outline-primary me-2"
                      >
                        <i className="bi bi-pencil"></i> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(todo.id)}
                        className="btn btn-sm btn-outline-danger"
                      >
                        <i className="bi bi-trash"></i> Delete
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}

        {deletedTodos.length > 0 && (
          <div className="mt-5">
            <h5 className="text-danger">
              <i className="bi bi-trash3 me-2"></i> Deleted Todos
            </h5>
            <ul className="list-group list-group-flush">
              {deletedTodos.map((todo, index) => (
                <li
                  key={index}
                  className="list-group-item d-flex justify-content-between align-items-center py-2 text-muted"
                >
                  {todo.title}
                </li>
              ))}
            </ul>
            <div className="text-end mt-3">
              <button
                onClick={clearDeletedTodos}
                className="btn btn-sm btn-outline-danger"
              >
                <i className="bi bi-x-circle"></i> Clear Deleted
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Todo;
