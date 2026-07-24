"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Header } from "@/components/dashboard/header";
import { useAuth } from "@/providers/auth-provider";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Redirect unauthenticated users
  React.useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  // Authenticated loading skeleton
  if (isLoading || !user) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background-site gap-4">
        <div className="flex flex-col items-center gap-3">
          {/* Branded logo with pulse animation */}
          <Image
            src="/logo-mark.svg"
            alt="Skillage"
            width={56}
            height={56}
            className="rounded-2xl animate-pulse"
            priority
          />
          <Loader2 className="h-5 w-5 text-primary animate-spin" />
          <span className="text-xs font-semibold text-text-secondary select-none">
            Loading Skillage ERP...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-site text-text-primary transition-colors duration-300">
      {/* Collapsible Sidebar */}
      <Sidebar
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Content Area — offset by sidebar width via CSS classes to avoid SSR flash */}
      <div
        className={cn(
          "flex flex-col min-h-screen transition-all duration-300",
          // Desktop: shift content by sidebar width
          "md:pl-64",
          isCollapsed && "md:pl-20"
        )}
      >
        {/* Top Sticky Header */}
        <Header setIsMobileOpen={setIsMobileOpen} />

        {/* Content Canvas */}
        <main className="flex-1 p-5 md:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-border-site/50 px-6 py-3 flex items-center justify-between text-[10px] text-text-secondary font-medium select-none">
          <span>© 2026 Skillage ERP — Enterprise Educational Management Platform</span>
          <span className="font-mono">v1.0.0 · Production</span>
        </footer>
      </div>
    </div>
  );
}
