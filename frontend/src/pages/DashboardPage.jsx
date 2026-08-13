import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function formatRole(role) {
  return role
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  if (!user) {
    navigate("/login", { replace: true });
    return null;
  }

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-operra-900">
      <header className="border-b border-white/10 bg-white/5 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="font-display text-lg font-bold tracking-[0.25em] text-white">
            OPER&nbsp;R&nbsp;A
          </span>
          <button
            onClick={handleLogout}
            className="rounded-lg border border-white/10 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-16">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-10 backdrop-blur-md">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-operra-400">
            Dashboard
          </p>
          <h1 className="mb-8 text-3xl font-bold text-white">
            Welcome, {user.full_name}
          </h1>

          <dl className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-slate-900/40 p-5">
              <dt className="mb-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                Full Name
              </dt>
              <dd className="text-lg font-medium text-white">{user.full_name}</dd>
            </div>

            <div className="rounded-xl border border-white/10 bg-slate-900/40 p-5">
              <dt className="mb-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                Role
              </dt>
              <dd className="text-lg font-medium text-white">
                {formatRole(user.role)}
              </dd>
            </div>

            <div className="rounded-xl border border-white/10 bg-slate-900/40 p-5 sm:col-span-2">
              <dt className="mb-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                Email
              </dt>
              <dd className="text-lg font-medium text-white">{user.email}</dd>
            </div>
          </dl>
        </div>
      </main>
    </div>
  );
}
