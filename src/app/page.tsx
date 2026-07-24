"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/login");
  }, [router]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background-site">
      <p className="text-xs font-semibold text-text-secondary">Redirecting to Skillage Login...</p>
    </div>
  );
}
