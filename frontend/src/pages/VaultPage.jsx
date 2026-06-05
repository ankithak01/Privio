import {
  Check,
  Clipboard,
  Eye,
  EyeOff,
  KeyRound,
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
  website: "",
  username: "",
  password: "",
  notes: "",
};

export default function VaultPage() {
  const [entries, setEntries] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [visibleIds, setVisibleIds] = useState({});
  const [showForm, setShowForm] = useState(true);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadEntries() {
    setLoading(true);
    setError("");

    try {
      const { data } = await api.get("/vault");
      setEntries(data);
    } catch (err) {
      setError(getApiError(err, "Unable to load vault"));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEntries();
  }, []);

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  }

  function editEntry(entry) {
    setForm({
      website: entry.website,
      username: entry.username,
      password: entry.password,
      notes: entry.notes || "",
    });
    setEditingId(entry._id);
    setShowForm(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    setSubmitting(true);

    try {
      if (editingId) {
        const { data } = await api.put(`/vault/${editingId}`, form);
        setEntries((current) =>
          current.map((entry) => (entry._id === editingId ? data : entry))
        );
      } else {
        const { data } = await api.post("/vault", form);
        setEntries((current) => [data, ...current]);
      }

      resetForm();
    } catch (err) {
      setError(getApiError(err, "Unable to save vault entry"));
    } finally {
      setSubmitting(false);
    }
  }

  async function deleteEntry(id) {
    setError("");
    setMessage("");

    try {
      await api.delete(`/vault/${id}`);
      setEntries((current) => current.filter((entry) => entry._id !== id));
      if (editingId === id) resetForm();
    } catch (err) {
      setError(getApiError(err, "Unable to delete vault entry"));
    }
  }

  async function copyValue(value, label) {
    setError("");
    setMessage("");

    try {
      await navigator.clipboard.writeText(value);
      setMessage(`${label} copied`);
    } catch {
      setError("Clipboard access is unavailable");
    }
  }

  function toggleVisible(id) {
    setVisibleIds((current) => ({ ...current, [id]: !current[id] }));
  }

  return (
    <>
      <PageHeader
        eyebrow="Passwords"
        title="Vault"
        actions={
          <>
            <button className="button-secondary" type="button" onClick={loadEntries}>
              <RefreshCw size={17} aria-hidden="true" />
              Refresh
            </button>
            <button
              className="button-primary"
              type="button"
              onClick={resetForm}
            >
              <Plus size={17} aria-hidden="true" />
              New entry
            </button>
          </>
        }
      />

      {error && <div className="alert alert-danger mb-5">{error}</div>}
      {message && <div className="alert alert-success mb-5">{message}</div>}

      <div className="grid gap-5 xl:grid-cols-[380px_minmax(0,1fr)]">
        {showForm && (
          <section className="panel">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-md bg-privio-panelSoft text-privio-green">
                  <KeyRound size={20} aria-hidden="true" />
                </div>
                <h2 className="text-lg font-semibold">
                  {editingId ? "Edit entry" : "New entry"}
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
              <label className="field-label" htmlFor="vault-website">
                Website
              </label>
              <input
                className="input"
                id="vault-website"
                value={form.website}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    website: event.target.value,
                  }))
                }
                required
              />

              <label className="field-label" htmlFor="vault-username">
                Username
              </label>
              <input
                className="input"
                id="vault-username"
                value={form.username}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    username: event.target.value,
                  }))
                }
                required
              />

              <label className="field-label" htmlFor="vault-password">
                Password
              </label>
              <input
                className="input"
                id="vault-password"
                type="password"
                value={form.password}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    password: event.target.value,
                  }))
                }
                required
              />

              <label className="field-label" htmlFor="vault-notes">
                Notes
              </label>
              <textarea
                className="textarea min-h-28"
                id="vault-notes"
                value={form.notes}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    notes: event.target.value,
                  }))
                }
              />

              <button className="button-primary w-full" disabled={submitting} type="submit">
                <Check size={17} aria-hidden="true" />
                {submitting ? "Saving" : editingId ? "Save entry" : "Create entry"}
              </button>
            </form>
          </section>
        )}

        <section className="min-w-0">
          {loading ? (
            <StateBlock text="Loading vault" />
          ) : entries.length === 0 ? (
            <StateBlock text="No vault entries saved" />
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {entries.map((entry) => {
                const visible = visibleIds[entry._id];

                return (
                  <article className="card" key={entry._id}>
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="break-words text-lg font-semibold text-privio-text">
                          {entry.website}
                        </h2>
                        <p className="mt-1 break-words text-sm text-privio-muted">
                          {entry.username}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          className="icon-button"
                          type="button"
                          title="Edit entry"
                          onClick={() => editEntry(entry)}
                        >
                          <Pencil size={17} aria-hidden="true" />
                          <span className="sr-only">Edit entry</span>
                        </button>
                        <button
                          className="icon-button danger"
                          type="button"
                          title="Delete entry"
                          onClick={() => deleteEntry(entry._id)}
                        >
                          <Trash2 size={17} aria-hidden="true" />
                          <span className="sr-only">Delete entry</span>
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <SecretRow
                        label="Username"
                        value={entry.username}
                        onCopy={() => copyValue(entry.username, "Username")}
                      />
                      <SecretRow
                        label="Password"
                        value={visible ? entry.password : "••••••••••••"}
                        action={
                          <button
                            className="icon-button"
                            type="button"
                            title={visible ? "Hide password" : "Show password"}
                            onClick={() => toggleVisible(entry._id)}
                          >
                            {visible ? (
                              <EyeOff size={17} aria-hidden="true" />
                            ) : (
                              <Eye size={17} aria-hidden="true" />
                            )}
                            <span className="sr-only">
                              {visible ? "Hide password" : "Show password"}
                            </span>
                          </button>
                        }
                        onCopy={() => copyValue(entry.password, "Password")}
                      />
                    </div>

                    {entry.notes && (
                      <p className="mt-4 whitespace-pre-wrap break-words border-t border-privio-line pt-4 text-sm leading-6 text-privio-muted">
                        {entry.notes}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </>
  );
}

function SecretRow({ label, value, action, onCopy }) {
  return (
    <div className="flex min-h-12 items-center justify-between gap-3 rounded-md border border-privio-line bg-privio-panelSoft px-3">
      <div className="min-w-0">
        <p className="text-xs uppercase text-privio-muted">{label}</p>
        <p className="break-all text-sm font-medium text-privio-text">{value}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {action}
        <button className="icon-button" type="button" title={`Copy ${label}`} onClick={onCopy}>
          <Clipboard size={17} aria-hidden="true" />
          <span className="sr-only">Copy {label}</span>
        </button>
      </div>
    </div>
  );
}

function StateBlock({ text }) {
  return (
    <div className="grid min-h-64 place-items-center rounded-lg border border-dashed border-privio-line bg-privio-panel/70 px-4 text-center text-sm text-privio-muted">
      {text}
    </div>
  );
}
