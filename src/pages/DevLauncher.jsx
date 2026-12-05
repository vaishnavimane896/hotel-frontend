import { Link } from "react-router-dom";
import { AUTH_PATHS, OWNER_BASE, PUBLIC_BASE, USER_BASE } from "@/routes/paths";

/** Dev-only hub at /dev with a link to each side of the app. */
export default function DevLauncher() {
  const links = [
    {
      to: PUBLIC_BASE,
      label: "Public website",
      cls: "bg-card text-foreground hover:bg-primary-50",
    },
    {
      to: OWNER_BASE,
      label: "Owner / Admin dashboard →",
      cls: "bg-primary text-white hover:bg-primary-600",
    },
    {
      to: USER_BASE,
      label: "User dashboard",
      cls: "bg-slate-700 text-white hover:bg-slate-600",
    },
    {
      to: AUTH_PATHS.login,
      label: "Login",
      cls: "bg-slate-800 text-slate-200 hover:bg-slate-700",
    },
  ];
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center gap-6 p-4">
      <h1 className="text-4xl font-extrabold tracking-tight">DineFlow SaaS</h1>
      <p className="text-slate-400 text-sm max-w-md text-center">
        Dev launcher — jump to any side of the app.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`px-6 py-3 rounded-xl font-bold transition-colors shadow-md ${l.cls}`}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
