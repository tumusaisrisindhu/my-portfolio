import { useEffect, useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import axios from "axios";
import { Check, ClipboardList, Pencil, Plus, Trash } from "lucide-react";
import { apiOrigin } from "../services/apiOrigin";

const api = `${apiOrigin}/todos`;

export default function TodoPage() {
  const [todos, setTodos] = useState(null);
  const [draft, setDraft] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    axios.get(api, { signal: controller.signal })
      .then(({ data }) => setTodos(data))
      .catch(() => {
        if (!controller.signal.aborted) setError("Could not load your lists. Refresh to try again.");
      });
    return () => controller.abort();
  }, []);

  function open(mode, list) {
    setError("");
    setDraft({
      mode,
      id: list?.id,
      title: list?.title ?? "",
      items: list ? list.items.map((item) => ({ ...item })) : [{ text: "", completed: false }],
    });
  }

  function changeItem(index, fields) {
    setDraft({ ...draft, items: draft.items.map((item, i) => i === index ? { ...item, ...fields } : item) });
  }

  async function run(request, onSuccess) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const { data } = await request();
      onSuccess(data);
    } catch {
      setError("Your change could not be saved. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function save(event) {
    event.preventDefault();
    if (draft.mode === "preview") return;
    const title = draft.title.trim();
    if (!title) {
      setError("Give your list a title.");
      return;
    }
    const { id, items } = draft;
    const update = id !== undefined;
    run(() => update ? axios.put(`${api}/${id}`, { title, items }) : axios.post(api, { title, items }), (saved) => {
      setTodos((current) => update ? current.map((list) => list.id === id ? saved : list) : [...(current || []), saved]);
      setDraft(null);
    });
  }

  function complete(list) {
    const items = list.items.map((item) => ({ ...item, completed: true }));
    run(() => axios.put(`${api}/${list.id}`, { title: list.title, items }), (saved) => {
      setTodos((current) => current.map((item) => item.id === list.id ? saved : item));
    });
  }

  function remove(id) {
    run(() => axios.delete(`${api}/${id}`), () => setTodos((current) => current.filter((list) => list.id !== id)));
  }

  const preview = draft?.mode === "preview";

  return (
    <div className="todo-panel">
      <div className="section-heading">
        <h2>Your Lists</h2>
        <button className="button primary" type="button" disabled={!todos || busy} onClick={() => open("create")}><Plus size={17} /> Add List</button>
      </div>
      {!draft && error && <p className="app-error" role="alert">{error}</p>}
      {!todos && !error && <p className="app-loading" role="status">Loading lists…</p>}
      {todos?.length === 0 && (
        <div className="todo-empty"><ClipboardList size={36} /><h3>No lists yet</h3><p>Add your first checklist to get started.</p></div>
      )}
      <div className="todo-grid">
        {todos?.map((list) => {
          const completed = list.items.filter((item) => item.completed).length;
          return (
            <article className="todo-card" key={list.id}>
              <h3><button type="button" onClick={() => open("preview", list)}>{list.title}</button></h3>
              <p className="mono">{completed} of {list.items.length} completed</p>
              <ul>{list.items.slice(0, 3).map((item, i) => <li className={item.completed ? "completed" : ""} key={i}>{item.text}</li>)}</ul>
              <div className="actions">
                <button type="button" className="button secondary small" onClick={() => open("edit", list)} aria-label={`Edit ${list.title}`}><Pencil size={14} /> Edit</button>
                <button type="button" className="button secondary small" disabled={busy || completed === list.items.length} onClick={() => complete(list)}><Check size={15} /> Mark All Complete</button>
                <button type="button" className="social" disabled={busy} aria-label={`Delete ${list.title}`} onClick={() => remove(list.id)}><Trash size={15} /></button>
              </div>
            </article>
          );
        })}
      </div>
      {draft && (
        <Dialog open onClose={() => { if (!busy) setDraft(null); }} className="app-dialog">
          <div className="dialog-shade" />
          <div className="dialog-center">
            <DialogPanel className="dialog-content surface">
              <DialogTitle>{preview ? draft.title : draft.mode === "create" ? "New list" : "Edit list"}</DialogTitle>
              <form className="tool-form" onSubmit={save}>
                {!preview && <label>List title<input required value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></label>}
                {draft.items.map((item, i) => (
                  <div className="todo-item" key={i}>
                    <input type="checkbox" disabled={preview} aria-label={`Complete item ${i + 1}`} checked={item.completed} onChange={(event) => changeItem(i, { completed: event.target.checked })} />
                    {preview ? <p className={item.completed ? "completed" : ""}>{item.text}</p> : (
                      <>
                        <input type="text" aria-label={`Item ${i + 1}`} placeholder="Task description" value={item.text} onChange={(event) => changeItem(i, { text: event.target.value })} />
                        <button type="button" className="social" aria-label={`Remove item ${i + 1}`} onClick={() => setDraft({ ...draft, items: draft.items.filter((_, index) => index !== i) })}><Trash size={15} /></button>
                      </>
                    )}
                  </div>
                ))}
                {!preview && <button className="button secondary small justify-self-start" type="button" onClick={() => setDraft({ ...draft, items: [...draft.items, { text: "", completed: false }] })}><Plus size={15} /> Add Item</button>}
                {error && <p className="form-status error" role="alert">{error}</p>}
                <div className="actions">
                  <button className="button secondary" type="button" disabled={busy} onClick={() => setDraft(null)}>Close</button>
                  {preview ? <button className="button primary" type="button" onClick={() => setDraft({ ...draft, mode: "edit" })}>Edit</button>
                    : <button className="button primary" disabled={busy}>{busy ? "Saving…" : "Save"}</button>}
                </div>
              </form>
            </DialogPanel>
          </div>
        </Dialog>
      )}
    </div>
  );
}
