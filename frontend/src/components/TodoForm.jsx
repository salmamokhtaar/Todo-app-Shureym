import { useState, useEffect } from "react";

export default function TodoForm({ onSubmit, initial }) {
  const [title, setTitle] = useState("");
  const [description, setDesc] = useState("");

  useEffect(() => {
    setTitle(initial?.title || "");
    setDesc(initial?.description || "");
  }, [initial]);

  const submit = (e) => {
    e.preventDefault();
    const t = title.trim();
    if (!t) return;
    onSubmit({ title: t, description: description.trim() });
    if (!initial) { setTitle(""); setDesc(""); }
  };

  return (
    <form onSubmit={submit} className="space-y-2">
      <input className="w-full rounded border px-3 py-2" placeholder="Title"
             value={title} onChange={(e)=>setTitle(e.target.value)} />
      <textarea className="w-full rounded border px-3 py-2" rows={3}
                placeholder="Description (optional)"
                value={description} onChange={(e)=>setDesc(e.target.value)} />
      <div className="flex gap-2">
        <button className="rounded bg-blue-600 px-4 py-2 text-white">
          {initial ? "Save" : "Add Todo"}
        </button>
        {initial?.onCancel && (
          <button type="button" onClick={initial.onCancel}
                  className="rounded border px-4 py-2">Cancel</button>
        )}
      </div>
    </form>
  );
}
