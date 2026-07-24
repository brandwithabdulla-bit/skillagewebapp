"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, Search, Sun, Moon, Laptop, ChevronRight } from "lucide-react";
import { useTheme } from "@/providers/theme-provider";
import { InstitutionSwitch } from "./institution-switch";
import { NotificationPanel } from "./notification-panel";
import { ProfileMenu } from "./profile-menu";
import { SearchDialog } from "./search-dialog";
import { cn } from "@/lib/utils";

interface HeaderProps {
  setIsMobileOpen: (o: boolean) => void;
}

export function Header({ setIsMobileOpen }: HeaderProps) {
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isThemeOpen, setIsThemeOpen] = useState(false);

  // Generate breadcrumbs from active route
  const getBreadcrumbs = () => {
    if (!pathname) return [{ label: "Home", href: "/" }];
    
    const paths = pathname.split("/").filter(Boolean);
    const breadcrumbs = [{ label: "Home", href: "/" }];
    
    let currentHref = "";
    paths.forEach((path) => {
      currentHref += `/${path}`;
      // Clean display text (capitalize first letter, replace hyphens)
      const label = path
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
      breadcrumbs.push({ label, href: currentHref });
    });
    
    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <>
      <header className="sticky top-0 z-20 w-full h-[70px] border-b border-border-site bg-surface/85 backdrop-blur-md flex items-center justify-between px-5 md:px-6 shadow-sm select-none">
        {/* Left Side: Mobile Menu and Breadcrumbs */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsMobileOpen(true)}
            className="md:hidden p-2 rounded-xl border border-border-site hover:bg-background-site hover:text-text-primary transition-premium cursor-pointer"
          >
            <Menu className="h-4.5 w-4.5 text-text-secondary" />
          </button>
          
          {/* Breadcrumbs (Desktop Only) */}
          <nav className="hidden sm:flex items-center gap-1.5 text-xs font-semibold">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <div key={crumb.href} className="flex items-center gap-1.5">
                  {idx > 0 && <ChevronRight className="h-3 w-3 text-text-secondary" />}
                  {isLast ? (
                    <span className="text-primary dark:text-white truncate max-w-[120px] font-bold">
                      {crumb.label}
                    </span>
                  ) : (
                    <Link
                      href={crumb.href}
                      className="text-text-secondary hover:text-text-primary transition-premium truncate max-w-[120px]"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Center: Search Trigger Box */}
        <div className="hidden lg:flex flex-1 max-w-md mx-6">
          <button
            onClick={() => setIsSearchOpen(true)}
            className="w-full flex items-center justify-between px-4 py-2 border border-border-site rounded-xl bg-background-site/45 text-text-secondary hover:bg-background-site hover:border-text-secondary/20 hover:text-text-primary text-xs cursor-pointer shadow-inner transition-premium"
          >
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              <span>Search dashboard (⌘K)...</span>
            </div>
            <span className="text-[10px] text-text-secondary bg-surface border border-border-site px-1.5 py-0.5 rounded font-mono">
              ⌘K
            </span>
          </button>
        </div>

        {/* Right Side: Theme, Search trigger (for smaller screens), Notifications, Profiles, Switcher */}
        <div className="flex items-center gap-2.5">
          {/* Mobile search button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="lg:hidden p-2 rounded-full border border-border-site hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
          >
            <Search className="h-5 w-5" />
          </button>

          {/* Institution Selector */}
          <InstitutionSwitch />

          {/* Theme Dropdown Toggle */}
          <div className="relative">
            <button
              onClick={() => setIsThemeOpen(!isThemeOpen)}
              className="p-2 rounded-full border border-border-site hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
            >
              {theme === "light" && <Sun className="h-5 w-5" />}
              {theme === "dark" && <Moon className="h-5 w-5" />}
              {theme === "system" && <Laptop className="h-5 w-5" />}
            </button>

            {isThemeOpen && (
              <>
                {/* Backdrop overlay to close theme options */}
                <div onClick={() => setIsThemeOpen(false)} className="fixed inset-0 z-30" />
                <div className="absolute right-0 z-40 mt-1 w-32 bg-surface border border-border-site rounded-card shadow-premium p-1 space-y-0.5">
                  {[
                    { mode: "light", icon: <Sun className="h-3.5 w-3.5" />, text: "Light" },
                    { mode: "dark", icon: <Moon className="h-3.5 w-3.5" />, text: "Dark" },
                    { mode: "system", icon: <Laptop className="h-3.5 w-3.5" />, text: "System" }
                  ].map((opt) => (
                    <button
                      key={opt.mode}
                      onClick={() => {
                        setTheme(opt.mode as any);
                        setIsThemeOpen(false);
                      }}
                      className={cn(
                        "w-full flex items-center gap-2 px-2.5 py-1.5 text-xs font-semibold rounded-lg text-left cursor-pointer transition-premium",
                        theme === opt.mode
                          ? "bg-primary/5 text-primary dark:bg-primary/20 dark:text-white"
                          : "text-text-secondary hover:bg-background-site/70 hover:text-text-primary"
                      )}
                    >
                      {opt.icon}
                      <span>{opt.text}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Notification panel */}
          <NotificationPanel />

          <div className="h-6 w-px bg-border-site/70 mx-1" />

          {/* Profile controls */}
          <ProfileMenu />
        </div>
      </header>

      {/* Global Command+K Keyboard Listener */}
      <CommandKeyListener openSearch={() => setIsSearchOpen(true)} />

      {/* Global Search Dialog Modal */}
      <SearchDialog isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}

// Global hook listener for CMD+K shortcuts
function CommandKeyListener({ openSearch }: { openSearch: () => void }) {
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openSearch]);

  return null;
}
