"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log to error tracking service (Sentry, etc.) in production
    console.error("[Skillage ERP] Unhandled error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-background-site flex flex-col items-center justify-center text-center px-6 gap-6">
      <div className="h-16 w-16 rounded-3xl bg-danger/10 border border-danger/20 flex items-center justify-center">
        <AlertTriangle className="h-8 w-8 text-danger" />
      </div>

      <div className="space-y-2">
        <p className="text-[11px] uppercase font-extrabold tracking-[0.2em] text-danger">Error 500</p>
        <h1 className="text-3xl font-black text-text-primary tracking-tight">Something went wrong</h1>
        <p className="text-sm text-text-secondary max-w-md leading-relaxed font-medium">
          An unexpected error occurred. Our team has been notified. You can try refreshing or return to the dashboard.
        </p>
        {error.digest && (
          <p className="text-[10px] font-mono text-text-secondary">Error ID: {error.digest}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={reset}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary/90 transition-all"
        >
          <RefreshCw className="h-4 w-4" /> Try Again
        </button>
        <Link
          href="/students/dashboard"
          className="px-5 py-2.5 border border-border-site text-text-secondary text-xs font-bold rounded-xl hover:bg-background-site hover:text-text-primary transition-all"
        >
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}
