import { ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function AuthShell({
  title,
  subtitle,
  children,
  footerText,
  footerLink,
  footerLinkText,
}) {
  return (
    <main className="min-h-screen bg-privio-ink px-4 py-8 text-privio-text sm:px-6">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_12%,rgba(62,226,143,0.16),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(245,184,75,0.11),transparent_22%),linear-gradient(135deg,#080a09_0%,#11130f_52%,#15100d_100%)]" />
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-md items-center justify-center">
        <section className="w-full max-w-[calc(100vw-2rem)] rounded-lg border border-privio-line bg-privio-panel/95 p-6 shadow-glow backdrop-blur sm:p-8">
          <div className="mb-8 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-md border border-privio-line bg-privio-panelSoft text-privio-green">
              <ShieldCheck size={24} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xl font-bold">Privio</p>
              <p className="text-sm text-privio-muted">{subtitle}</p>
            </div>
          </div>

          <h1 className="mb-6 text-2xl font-bold">{title}</h1>
          {children}

          <p className="mt-6 text-center text-sm text-privio-muted">
            {footerText}{" "}
            <Link
              className="font-semibold text-privio-green transition hover:text-privio-teal"
              to={footerLink}
            >
              {footerLinkText}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
