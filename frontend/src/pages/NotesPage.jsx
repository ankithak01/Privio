import {
  Check,
  NotebookText,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import api, { getApiError } from "../api/client.js";
import PageHeader from "../components/PageHeader.jsx";

const emptyForm = {
  title: "",
  category: "personal",
  content: "",
};

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(true);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function loadNotes() {
    setLoading(true);
    setError("");

    try {
      const { data } = await api.get("/notes");
      setNotes(data);
    } catch (err) {
      setError(getApiError(err, "Unable to load notes"));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNotes();
  }, []);

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  }

  function editNote(note) {
    setForm({
      title: note.title,
      category: note.category || "personal",
      content: note.content,
    });
    setEditingId(note._id);
    setShowForm(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (editingId) {
        const { data } = await api.put(`/notes/${editingId}`, form);
        setNotes((current) =>
          current.map((note) => (note._id === editingId ? data : note))
        );
      } else {
        const { data } = await api.post("/notes", form);
        setNotes((current) => [data, ...current]);
      }

      resetForm();
    } catch (err) {
      setError(getApiError(err, "Unable to save note"));
    } finally {
      setSubmitting(false);
    }
  }

  async function deleteNote(id) {
    setError("");

    try {
      await api.delete(`/notes/${id}`);
      setNotes((current) => current.filter((note) => note._id !== id));
      if (editingId === id) resetForm();
    } catch (err) {
      setError(getApiError(err, "Unable to delete note"));
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Private notes"
        title="Notes"
        actions={
          <>
            <button className="button-secondary" type="button" onClick={loadNotes}>
              <RefreshCw size={17} aria-hidden="true" />
              Refresh
            </button>
            <button
              className="button-primary"
              type="button"
              onClick={resetForm}
            >
              <Plus size={17} aria-hidden="true" />
              New note
            </button>
          </>
        }
      />

      {error && <div className="alert alert-danger mb-5">{error}</div>}

      <div className="grid gap-5 xl:grid-cols-[380px_minmax(0,1fr)]">
        {showForm && (
          <section className="panel">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-md bg-privio-panelSoft text-privio-green">
                  <NotebookText size={20} aria-hidden="true" />
                </div>
                <h2 className="text-lg font-semibold">
                  {editingId ? "Edit note" : "New note"}
                </h2>
              </div>
              {editingId && (
                <button
                  className="icon-button"
                  type="button"
                  title="Cancel edit"
                  onClick={resetForm}
                >
                  <X size={18} aria-hidden="true" />
                  <span className="sr-only">Cancel edit</span>
                </button>
              )}
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <label className="field-label" htmlFor="note-title">
                Title
              </label>
              <input
                className="input"
                id="note-title"
                value={form.title}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    title: event.target.value,
                  }))
                }
                required
              />

              <label className="field-label" htmlFor="note-category">
                Category
              </label>
              <input
                className="input"
                id="note-category"
                value={form.category}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    category: event.target.value,
                  }))
                }
              />

              <label className="field-label" htmlFor="note-content">
                Content
              </label>
              <textarea
                className="textarea min-h-44"
                id="note-content"
                value={form.content}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    content: event.target.value,
                  }))
                }
                required
              />

              <button className="button-primary w-full" disabled={submitting} type="submit">
                <Check size={17} aria-hidden="true" />
                {submitting ? "Saving" : editingId ? "Save note" : "Create note"}
              </button>
            </form>
          </section>
        )}

        <section className="min-w-0">
          {loading ? (
            <StateBlock text="Loading notes" />
          ) : notes.length === 0 ? (
            <StateBlock text="No notes saved" />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {notes.map((note) => (
                <article className="card" key={note._id}>
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="break-words text-lg font-semibold text-privio-text">
                        {note.title}
                      </h2>
                      <p className="mt-1 text-xs font-semibold uppercase text-privio-green">
                        {note.category || "personal"}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        className="icon-button"
                        type="button"
                        title="Edit note"
                        onClick={() => editNote(note)}
                      >
                        <Pencil size={17} aria-hidden="true" />
                        <span className="sr-only">Edit note</span>
                      </button>
                      <button
                        className="icon-button danger"
                        type="button"
                        title="Delete note"
                        onClick={() => deleteNote(note._id)}
                      >
                        <Trash2 size={17} aria-hidden="true" />
                        <span className="sr-only">Delete note</span>
                      </button>
                    </div>
                  </div>
                  <p className="whitespace-pre-wrap break-words text-sm leading-6 text-privio-muted">
                    {note.content}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}

function StateBlock({ text }) {
  return (
    <div className="grid min-h-64 place-items-center rounded-lg border border-dashed border-privio-line bg-privio-panel/70 px-4 text-center text-sm text-privio-muted">
      {text}
    </div>
  );
}
