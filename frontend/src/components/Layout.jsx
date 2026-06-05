import {
  LayoutDashboard,
  LogOut,
  NotebookText,
  ShieldCheck,
  Vault,
} from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/notes", label: "Notes", icon: NotebookText },
  { to: "/vault", label: "Vault", icon: Vault },
];

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-privio-ink text-privio-text">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(62,226,143,0.12),transparent_34%),linear-gradient(135deg,#080a09_0%,#10120f_48%,#14100d_100%)]" />

      <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r border-privio-line bg-privio-panel/90 px-5 py-6 backdrop-blur lg:block">
        <Brand />
        <nav className="mt-10 space-y-2">
          {navItems.map((item) => (
            <SidebarLink key={item.to} item={item} />
          ))}
        </nav>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-privio-line bg-privio-ink/80 backdrop-blur">
          <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div className="lg:hidden">
              <Brand compact />
            </div>
            <nav className="hidden items-center gap-1 sm:flex lg:hidden">
              {navItems.map((item) => (
                <TopLink key={item.to} item={item} />
              ))}
            </nav>
            <div className="ml-auto flex min-w-0 items-center gap-3">
              <div className="hidden min-w-0 text-right sm:block">
                <p className="truncate text-sm font-semibold text-privio-text">
                  {user?.name}
                </p>
                <p className="truncate text-xs text-privio-muted">
                  {user?.email}
                </p>
              </div>
              <button
                className="icon-button"
                type="button"
                title="Sign out"
                onClick={logout}
              >
                <LogOut size={18} aria-hidden="true" />
                <span className="sr-only">Sign out</span>
              </button>
            </div>
          </div>
          <nav className="grid grid-cols-3 border-t border-privio-line sm:hidden">
            {navItems.map((item) => (
              <MobileLink key={item.to} item={item} />
            ))}
          </nav>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function Brand({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-privio-line bg-privio-panelSoft text-privio-green shadow-glow">
        <ShieldCheck size={22} aria-hidden="true" />
      </div>
      {!compact && (
        <div>
          <p className="text-lg font-bold text-privio-text">Privio</p>
          <p className="text-xs text-privio-muted">Secure vault</p>
        </div>
      )}
    </div>
  );
}

function SidebarLink({ item }) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        [
          "flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition",
          isActive
            ? "bg-privio-green text-privio-ink"
            : "text-privio-muted hover:bg-privio-panelSoft hover:text-privio-text",
        ].join(" ")
      }
    >
      <Icon size={18} aria-hidden="true" />
      {item.label}
    </NavLink>
  );
}

function TopLink({ item }) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        [
          "flex h-10 items-center gap-2 rounded-md px-3 text-sm font-medium transition",
          isActive
            ? "bg-privio-green text-privio-ink"
            : "text-privio-muted hover:bg-privio-panelSoft hover:text-privio-text",
        ].join(" ")
      }
    >
      <Icon size={17} aria-hidden="true" />
      {item.label}
    </NavLink>
  );
}

function MobileLink({ item }) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        [
          "flex h-14 min-w-0 flex-col items-center justify-center gap-1 text-xs font-medium transition",
          isActive
            ? "bg-privio-green text-privio-ink"
            : "text-privio-muted hover:bg-privio-panelSoft hover:text-privio-text",
        ].join(" ")
      }
    >
      <Icon size={18} aria-hidden="true" />
      <span className="truncate">{item.label}</span>
    </NavLink>
  );
}
