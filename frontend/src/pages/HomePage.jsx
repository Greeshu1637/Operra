import { useEffect, useState } from "react";
import { checkBackendConnection } from "../services/api";

export default function HomePage() {
  const [isConnected, setIsConnected] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function verifyBackend() {
      const connected = await checkBackendConnection();
      if (isMounted) {
        setIsConnected(connected);
        setIsChecking(false);
      }
    }

    verifyBackend();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-operra-900 px-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-operra-600/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-2xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-widest text-slate-400 uppercase backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-operra-500" />
          Educational Operations
        </div>

        <h1 className="mb-4 font-display text-6xl font-bold tracking-[0.35em] text-white sm:text-7xl md:text-8xl">
          OPER&nbsp;R&nbsp;A
        </h1>

        <p className="mb-12 text-lg font-light tracking-wide text-slate-400 sm:text-xl">
          AI-Powered Operations Platform
        </p>

        <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-8 py-4 backdrop-blur-md">
          <span className="text-sm font-medium text-slate-400">Status:</span>
          <span className="text-sm font-semibold text-white">
            Backend Connected:{" "}
            {isChecking ? (
              <span className="text-slate-400">…</span>
            ) : isConnected ? (
              <span className="text-emerald-400">✅</span>
            ) : (
              <span className="text-red-400">❌</span>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
