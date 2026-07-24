import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background-site flex flex-col items-center justify-center text-center px-6 gap-6">
      {/* Brand badge */}
      <Image
        src="/logo-mark.svg"
        alt="Skillage"
        width={64}
        height={64}
        className="rounded-3xl"
      />

      <div className="space-y-2">
        <p className="text-[11px] uppercase font-extrabold tracking-[0.2em] text-text-secondary">Error 404</p>
        <h1 className="text-4xl font-black text-text-primary tracking-tight">Page Not Found</h1>
        <p className="text-sm text-text-secondary max-w-md leading-relaxed font-medium">
          The page you're looking for doesn't exist or may have been moved. Please check the URL or navigate back to the dashboard.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/students/dashboard"
          className="px-5 py-2.5 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary/90 transition-all"
        >
          Return to Dashboard
        </Link>
        <Link
          href="/login"
          className="px-5 py-2.5 border border-border-site text-text-secondary text-xs font-bold rounded-xl hover:bg-background-site hover:text-text-primary transition-all"
        >
          Back to Login
        </Link>
      </div>

      <p className="text-[10px] text-text-secondary font-mono">
        Skillage ERP · If this is an error, contact your administrator
      </p>
    </div>
  );
}
