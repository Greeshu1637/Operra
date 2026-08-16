import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle, Clock, LogOut, MapPin, Hammer, Wrench } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const MAINTENANCE_MENU = [
  { icon: Wrench, label: "Active Tasks", color: "from-indigo-500 to-purple-500" },
  { icon: AlertTriangle, label: "Urgent Requests", color: "from-red-500 to-orange-500" },
  { icon: MapPin, label: "Location Map", color: "from-cyan-500 to-blue-500" },
  { icon: CheckCircle, label: "Completed", color: "from-emerald-500 to-teal-500" },
  { icon: Hammer, label: "Equipment", color: "from-orange-500 to-amber-500" },
  { icon: Clock, label: "Schedule", color: "from-violet-500 to-purple-500" },
];

export default function MaintenanceDashboardPage() {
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-orange-50">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-red-600 text-white shadow-lg">
              🔧
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-800">Maintenance Portal</h1>
              <p className="text-xs text-slate-500">Welcome, {user.full_name}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-8 text-2xl font-bold text-slate-800">Maintenance Dashboard</h2>

          <div className="mb-8 grid gap-6 sm:grid-cols-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="rounded-[20px] bg-white p-6 shadow-lg shadow-slate-200/50"
            >
              <p className="mb-1 text-sm font-medium text-slate-500">Pending Tasks</p>
              <p className="text-3xl font-bold text-orange-600">12</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="rounded-[20px] bg-white p-6 shadow-lg shadow-slate-200/50"
            >
              <p className="mb-1 text-sm font-medium text-slate-500">In Progress</p>
              <p className="text-3xl font-bold text-indigo-600">5</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="rounded-[20px] bg-white p-6 shadow-lg shadow-slate-200/50"
            >
              <p className="mb-1 text-sm font-medium text-slate-500">Urgent</p>
              <p className="text-3xl font-bold text-red-600">3</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.4 }}
              className="rounded-[20px] bg-white p-6 shadow-lg shadow-slate-200/50"
            >
              <p className="mb-1 text-sm font-medium text-slate-500">Completed Today</p>
              <p className="text-3xl font-bold text-emerald-600">8</p>
            </motion.div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MAINTENANCE_MENU.map((item, index) => (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 * index }}
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="group rounded-[20px] bg-white p-6 text-left shadow-lg shadow-slate-200/50 transition hover:shadow-xl"
              >
                <div className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white shadow-lg`}>
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">{item.label}</h3>
                <p className="mt-1 text-sm text-slate-500">Coming soon</p>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
