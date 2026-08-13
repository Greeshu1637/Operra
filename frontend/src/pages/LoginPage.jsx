import { motion } from "framer-motion";
import { AlertCircle, Loader2, Mail, Lock, Sparkles } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { login as loginRequest } from "../services/authService";

const DEMO_ACCOUNTS = [
  {
    role: "student",
    label: "Student",
    email: "student@operra.com",
    password: "student123",
    icon: "📚",
    gradient: "from-indigo-500 to-purple-500",
  },
  {
    role: "admin",
    label: "Admin",
    email: "admin@operra.com",
    password: "admin123",
    icon: "👨‍💼",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    role: "mess_manager",
    label: "Mess Manager",
    email: "manager@operra.com",
    password: "manager123",
    icon: "🍽️",
    gradient: "from-emerald-500 to-teal-500",
  },
];

const ROLE_ROUTES = {
  student: "/student/dashboard",
  admin: "/admin/dashboard",
  mess_manager: "/mess/dashboard",
  mess_staff: "/mess/dashboard",
  hostel_warden: "/hostel/dashboard",
  maintenance: "/maintenance/dashboard",
};

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const data = await loginRequest(email, password);

      if (data.success && data.user) {
        login(data.user);
        
        // Navigate based on role
        const route = ROLE_ROUTES[data.user.role] || "/dashboard";
        navigate(route, { replace: true });
      } else {
        setError(data.message || "Login failed.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to connect. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleDemoAccountClick(account) {
    setEmail(account.email);
    setPassword(account.password);
    setError("");
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-slate-100 to-indigo-50 px-4 py-12">
      {/* Animated background elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-gradient-to-br from-indigo-400/30 to-purple-400/30 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-gradient-to-br from-cyan-400/30 to-blue-400/30 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Header */}
        <div className="mb-8 text-center">
          <Link to="/" className="group mb-6 inline-block">
            <motion.div
              className="mb-3 flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Sparkles className="h-6 w-6 text-indigo-600" />
              <h1 className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text font-display text-3xl font-bold tracking-tight text-transparent">
                Operra
              </h1>
            </motion.div>
          </Link>
          <p className="text-sm font-medium text-slate-600">
            AI-Powered Operations Platform
          </p>
        </div>

        {/* Login Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="overflow-hidden rounded-[20px] bg-white shadow-xl shadow-slate-200/50"
        >
          <div className="p-8">
            <h2 className="mb-6 text-center text-xl font-semibold text-slate-800">
              Welcome back
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Input */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  University Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@university.edu"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-10 pr-4 text-slate-800 placeholder-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <input
                    id="password"
                    type="password"
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-10 pr-4 text-slate-800 placeholder-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                  />
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-600" />
                  <p className="text-sm text-red-700">{error}</p>
                </motion.div>
              )}

              {/* Login Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 py-3 font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:shadow-indigo-500/40 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Signing in...
                  </span>
                ) : (
                  "Login"
                )}
              </motion.button>
            </form>
          </div>

          {/* Demo Accounts Section */}
          <div className="border-t border-slate-100 bg-slate-50/50 px-8 py-6">
            <p className="mb-4 text-center text-xs font-medium uppercase tracking-wider text-slate-500">
              Demo Accounts
            </p>
            <div className="space-y-2">
              {DEMO_ACCOUNTS.map((account, index) => (
                <motion.button
                  key={account.role}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                  type="button"
                  onClick={() => handleDemoAccountClick(account)}
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left transition hover:border-indigo-300 hover:shadow-md"
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${account.gradient} text-lg shadow-sm`}
                  >
                    {account.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-800">
                      {account.label}
                    </p>
                    <p className="text-xs text-slate-500">{account.email}</p>
                  </div>
                  <motion.div
                    className="text-indigo-600 opacity-0 transition group-hover:opacity-100"
                    initial={{ x: -10 }}
                    whileHover={{ x: 0 }}
                  >
                    →
                  </motion.div>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 text-center text-xs text-slate-500"
        >
          Click any demo account to autofill credentials
        </motion.p>
      </motion.div>
    </div>
  );
}
