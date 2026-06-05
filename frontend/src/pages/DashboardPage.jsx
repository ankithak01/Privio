import {
  ArrowRight,
  KeyRound,
  NotebookText,
  RefreshCw,
  Tags,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api, { getApiError } from "../api/client.js";
import PageHeader from "../components/PageHeader.jsx";

export default function DashboardPage() {
  const [notes, setNotes] = useState([]);
  const [vault, setVault] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadDashboard() {
    setLoading(true);
    setError("");

    try {
      const [notesResponse, vaultResponse] = await Promise.all([
        api.get("/notes"),
        api.get("/vault"),
      ]);

      setNotes(notesResponse.data);
      setVault(vaultResponse.data);
    } catch (err) {
      setError(getApiError(err, "Unable to load dashboard"));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  const categoryCount = useMemo(() => {
    return new Set(notes.map((note) => note.category || "personal")).size;
  }, [notes]);

  const latestNote = notes[0];
  const latestVault = vault[0];

  return (
    <>
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        actions={
          <button className="button-secondary" type="button" onClick={loadDashboard}>
            <RefreshCw size={17} aria-hidden="true" />
            Refresh
          </button>
        }
      />

      {error && <div className="alert alert-danger mb-5">{error}</div>}

      <section className="grid gap-4 md:grid-cols-3">
        <MetricCard
          icon={NotebookText}
          label="Notes"
          value={loading ? "..." : notes.length}
          tone="green"
        />
        <MetricCard
          icon={KeyRound}
          label="Vault entries"
          value={loading ? "..." : vault.length}
          tone="teal"
        />
        <MetricCard
          icon={Tags}
          label="Categories"
          value={loading ? "..." : categoryCount}
          tone="amber"
        />
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-2">
        <SummaryPanel
          icon={NotebookText}
          title="Latest note"
          empty="No notes yet"
          item={latestNote}
          to="/notes"
          action="Open notes"
          primary={latestNote?.title}
          secondary={latestNote?.category}
        />
        <SummaryPanel
          icon={KeyRound}
          title="Latest vault entry"
          empty="No vault entries yet"
          item={latestVault}
          to="/vault"
          action="Open vault"
          primary={latestVault?.website}
          secondary={latestVault?.username}
        />
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        <QuickAction
          icon={NotebookText}
          title="Notes"
          count={notes.length}
          to="/notes"
        />
        <QuickAction icon={KeyRound} title="Vault" count={vault.length} to="/vault" />
      </section>
    </>
  );
}

function MetricCard({ icon: Icon, label, value, tone }) {
  const tones = {
    green: "text-privio-green",
    teal: "text-privio-teal",
    amber: "text-privio-amber",
  };

  return (
    <article className="card">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-privio-muted">{label}</p>
          <p className="mt-2 text-3xl font-bold text-privio-text">{value}</p>
        </div>
        <div className={`grid h-12 w-12 place-items-center rounded-md bg-privio-panelSoft ${tones[tone]}`}>
          <Icon size={23} aria-hidden="true" />
        </div>
      </div>
    </article>
  );
}

function SummaryPanel({
  icon: Icon,
  title,
  empty,
  item,
  to,
  action,
  primary,
  secondary,
}) {
  return (
    <article className="card">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-privio-panelSoft text-privio-green">
            <Icon size={20} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 className="font-semibold text-privio-text">{title}</h2>
            <p className="truncate text-sm text-privio-muted">
              {item ? secondary : empty}
            </p>
          </div>
        </div>
        <Link className="icon-button shrink-0" title={action} to={to}>
          <ArrowRight size={18} aria-hidden="true" />
          <span className="sr-only">{action}</span>
        </Link>
      </div>
      {item && (
        <p className="mt-5 line-clamp-2 break-words text-lg font-semibold text-privio-text">
          {primary}
        </p>
      )}
    </article>
  );
}

function QuickAction({ icon: Icon, title, count, to }) {
  return (
    <Link
      className="card group flex items-center justify-between gap-4 transition hover:border-privio-green hover:bg-privio-panelSoft"
      to={to}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-privio-panelSoft text-privio-green">
          <Icon size={20} aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-privio-text">{title}</p>
          <p className="text-sm text-privio-muted">{count} saved</p>
        </div>
      </div>
      <ArrowRight
        className="shrink-0 text-privio-muted transition group-hover:text-privio-green"
        size={18}
        aria-hidden="true"
      />
    </Link>
  );
}
