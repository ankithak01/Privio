import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute() {
  const location = useLocation();
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <main className="grid min-h-screen place-items-center bg-privio-ink text-privio-text">
        <div className="flex items-center gap-3 rounded-md border border-privio-line bg-privio-panel px-4 py-3 shadow-glow">
          <span className="h-3 w-3 animate-pulse rounded-full bg-privio-green" />
          <span className="text-sm text-privio-muted">Opening Privio</span>
        </div>
      </main>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
