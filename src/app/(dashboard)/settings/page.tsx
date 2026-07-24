"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Settings, Shield, Building2, Bell, Key, Database, Users, 
  Server, Plug, ChevronRight, Moon, Sun, Globe, Lock
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useTheme } from "@/providers/theme-provider";
import { cn } from "@/lib/utils";

const settingGroups = [
  {
    group: "Institution",
    items: [
      { label: "Institution Profile & Branding", description: "Logo, name, address, contact details and academic year.", icon: Building2, href: "/institution-settings", color: "text-primary" },
      { label: "Academic Configuration", description: "Departments, programs, semesters, grading and attendance rules.", icon: Globe, href: "/academic/dashboard", color: "text-secondary" },
    ],
  },
  {
    group: "Access & Security",
    items: [
      { label: "Roles & Permissions", description: "Configure RBAC — create roles and assign granular module permissions.", icon: Users, href: "/roles", color: "text-accent" },
      { label: "Security Policies", description: "Two-factor authentication, session timeout, IP restrictions.", icon: Shield, href: "/security", color: "text-danger" },
      { label: "Audit Logs", description: "Complete chronological trail of all administrative actions.", icon: Lock, href: "/audit-logs", color: "text-warning" },
    ],
  },
  {
    group: "System & Infrastructure",
    items: [
      { label: "System Health", description: "Real-time CPU, RAM, database, cache, and service status.", icon: Server, href: "/system-health", color: "text-success" },
      { label: "Backup & Restore", description: "Schedule and trigger database snapshots; restore from history.", icon: Database, href: "/backup", color: "text-primary" },
      { label: "API Management", description: "Generate API keys, manage webhooks and OAuth tokens.", icon: Key, href: "/api-management", color: "text-accent" },
      { label: "Integrations", description: "Connect Google Workspace, Razorpay, Zoom, Twilio, and more.", icon: Plug, href: "/integrations", color: "text-secondary" },
    ],
  },
  {
    group: "Notifications",
    items: [
      { label: "Notification Control Center", description: "Broadcast announcements, alerts and email campaigns.", icon: Bell, href: "/notifications", color: "text-warning" },
    ],
  },
];

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="space-y-8 text-left select-none max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="border-b border-border-site/60 pb-6">
        <h1 className="text-2xl font-black tracking-tight text-text-primary flex items-center gap-2.5">
          <Settings className="h-6 w-6 text-primary" />
          System Settings
        </h1>
        <p className="text-xs text-text-secondary mt-1.5">
          Configure institution parameters, security policies, integrations, and system infrastructure.
        </p>
      </div>

      {/* Theme Picker Card */}
      <Card className="p-5">
        <p className="text-[10px] uppercase font-bold text-text-secondary tracking-wider mb-3">Appearance</p>
        <div className="flex items-center gap-3">
          {[
            { mode: "light", icon: Sun, label: "Light" },
            { mode: "dark", icon: Moon, label: "Dark" },
            { mode: "system", icon: Globe, label: "System" },
          ].map(({ mode, icon: Icon, label }) => (
            <button
              key={mode}
              onClick={() => setTheme(mode as any)}
              className={cn(
                "flex-1 flex flex-col items-center gap-2 py-3 rounded-xl border text-xs font-bold cursor-pointer transition-premium",
                theme === mode
                  ? "bg-primary/5 border-primary/30 text-primary"
                  : "border-border-site text-text-secondary hover:border-border-site/95 hover:bg-background-site"
              )}
            >
              <Icon className="h-5 w-5" />
              {label}
            </button>
          ))}
        </div>
      </Card>

      {/* Settings Groups */}
      {settingGroups.map((group) => (
        <div key={group.group} className="space-y-2">
          <p className="text-[10px] uppercase font-bold text-text-secondary tracking-wider px-1">{group.group}</p>
          <div className="space-y-2">
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.label} href={item.href}>
                  <Card className="hover:shadow-soft transition-premium hover:-translate-y-0.5 cursor-pointer group">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={cn("p-2.5 rounded-xl bg-background-site border border-border-site/80 flex-shrink-0 group-hover:bg-surface transition-premium", item.color)}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-text-primary leading-tight">{item.label}</p>
                          <p className="text-[10.5px] text-text-secondary mt-0.5 leading-relaxed font-medium">{item.description}</p>
                        </div>
                      </div>
                      <ChevronRight className="h-4.5 w-4.5 text-text-secondary group-hover:text-text-primary flex-shrink-0 transition-premium" />
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
