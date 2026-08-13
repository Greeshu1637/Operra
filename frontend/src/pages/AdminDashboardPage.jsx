import { motion } from "framer-motion";
import { BarChart3, LogOut, Settings, Shield, TrendingUp, Users, UserCog, Activity } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ADMIN_MENU = [
  { icon: Users, label: "User Management", color: "from-indigo-500 to-purple-500" },
  { icon: BarChart3, label: "Analytics", color: "from-cyan-500 to-blue-500" },
  { icon: Shield, label: "Security", color: "from-emerald-500 to-teal-500" },
  { icon: Settings, label: "System Settings", color: "from-orange-500 to-red-500" },
  { icon: UserCog, label: "Role Management", color: "from-pink-500 to-rose-500" },
  { icon: Activity, label: "Activity Logs", color: "from-violet-500 to-purple-500" },
];

export default function AdminDashboardPage() {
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-cyan-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-600 to-blue-600 text-white shadow-lg">
              👨‍💼
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-800">Admin Portal</h1>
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

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-8 text-2xl font-bold text-slate-800">Admin Dashboard</h2>

          {/* Quick Stats */}
          <div className="mb-8 grid gap-6 sm:grid-cols-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="rounded-[20px] bg-white p-6 shadow-lg shadow-slate-200/50"
            >
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">Total Users</p>
                <Users className="h-5 w-5 text-cyan-600" />
              </div>
              <p className="text-3xl font-bold text-slate-800">1,234</p>
              <p className="mt-1 text-xs text-emerald-600">↑ 12% from last month</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="rounded-[20px] bg-white p-6 shadow-lg shadow-slate-200/50"
            >
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">Active Sessions</p>
                <TrendingUp className="h-5 w-5 text-indigo-600" />
              </div>
              <p className="text-3xl font-bold text-slate-800">342</p>
              <p className="mt-1 text-xs text-emerald-600">↑ 8% from yesterday</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="rounded-[20px] bg-white p-6 shadow-lg shadow-slate-200/50"
            >
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">Pending Issues</p>
                <Activity className="h-5 w-5 text-orange-600" />
              </div>
              <p className="text-3xl font-bold text-slate-800">18</p>
              <p className="mt-1 text-xs text-red-600">↓ Needs attention</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.4 }}
              className="rounded-[20px] bg-white p-6 shadow-lg shadow-slate-200/50"
            >
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">System Health</p>
                <Shield className="h-5 w-5 text-emerald-600" />
              </div>
              <p className="text-3xl font-bold text-slate-800">98%</p>
              <p className="mt-1 text-xs text-emerald-600">All systems operational</p>
            </motion.div>
          </div>

          {/* Admin Menu Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ADMIN_MENU.map((item, index) => (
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
