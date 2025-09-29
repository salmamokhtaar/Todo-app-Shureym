import { useState } from "react";
import TodoForm from "./TodoForm.jsx";

export default function TodoItem({ todo, onUpdate, onDelete }) {
  const [edit, setEdit] = useState(false);

  return (
    <li className="rounded border bg-white p-3">
      {edit ? (
        <TodoForm
          initial={{ ...todo, onCancel: () => setEdit(false) }}
          onSubmit={(data) => { onUpdate(todo._id, data); setEdit(false); }}
        />
      ) : (
        <>
          <h3 className="font-semibold">{todo.title}</h3>
          {todo.description && <p className="text-sm text-gray-600 mt-1">{todo.description}</p>}
          <div className="mt-2 flex gap-2">
            <button onClick={()=>setEdit(true)} className="rounded border px-3 py-1 text-sm">Edit</button>
            <button onClick={()=>onDelete(todo._id)} className="rounded bg-rose-600 px-3 py-1 text-sm text-white">
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}
