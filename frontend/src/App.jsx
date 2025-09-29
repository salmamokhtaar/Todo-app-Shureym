import { useEffect, useState } from "react";
import axios from "axios";
import TodoForm from "./components/TodoForm.jsx";
import TodoItem from "./components/TodoItem.jsx";

const API = "http://localhost:8000/api/todos";

export default function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => { axios.get(API).then(r => setTodos(r.data)); }, []);

// src/App.jsx (only replace the handlers)
const add = async (data) => {
  const { data: created } = await axios.post(API, data);
  setTodos(prev => [created, ...prev]);
};

const update = async (id, data) => {
  const { data: updated } = await axios.put(`${API}/${id}`, data);
  setTodos(prev => prev.map(t => (t._id === id ? updated : t)));
};

const remove = async (id) => {
  await axios.delete(`${API}/${id}`);
  setTodos(prev => prev.filter(t => t._id !== id));
};

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="mx-auto max-w-2xl px-4 py-6">
          <h1 className="text-2xl font-semibold">Todo</h1>
          <p className="text-sm text-gray-500">Add • Edit • Delete</p>
        </div>
      </header>

      <main className="mx-auto max-w-2xl p-4">
        <div className="rounded-2xl bg-white p-5 shadow">
          <TodoForm onSubmit={add} />
          <ul className="mt-4 space-y-3">
            {todos.length === 0 ? (
              <li className="rounded border border-dashed bg-gray-50 p-6 text-center text-gray-500">
                No todos yet — add one above.
              </li>
            ) : (
              todos.map(t => (
                <TodoItem key={t._id} todo={t} onUpdate={update} onDelete={remove} />
              ))
            )}
          </ul>
        </div>
      </main>
    </div>
  );
}
