"use client";

import React, { useState, useRef, useEffect } from "react";
import { LogOut, User as UserIcon, Settings, ChevronDown, Check, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth, Role } from "@/providers/auth-provider";
import { useToast } from "@/components/ui/toast";

export function ProfileMenu() {
  const { user, logout, switchRole, availableRoles } = useAuth();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Click outside listener
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleRoleChange = (role: Role) => {
    switchRole(role);
    setIsOpen(false);
    toast({
      title: "Role Switched",
      description: `Viewing application as ${role}`,
      variant: "success",
    });
  };

  if (!user) return null;

  const getRoleColor = (role: Role) => {
    switch (role) {
      case "Super Admin":
        return "bg-danger/10 text-danger border-danger/20";
      case "Institution Admin":
        return "bg-primary/10 text-primary-text border-primary/20 dark:text-white";
      case "Faculty":
        return "bg-accent/10 text-accent border-accent/20";
      case "Student":
        return "bg-secondary/10 text-secondary border-secondary/20";
      case "Parent":
        return "bg-warning/10 text-warning border-warning/20";
      default:
        return "bg-background-site text-text-secondary border-border-site";
    }
  };

  return (
    <div ref={dropdownRef} className="relative">
      {/* Profile Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 p-1 pr-3 rounded-full border border-border-site bg-surface hover:bg-background-site shadow-soft cursor-pointer transition-premium"
      >
        <img
          src={user.avatar}
          alt={user.name}
          className="h-8.5 w-8.5 rounded-full object-cover border border-border-site"
        />
        <div className="hidden sm:block text-left">
          <div className="text-xs font-bold text-text-primary leading-tight">{user.name}</div>
          <div className="text-[10px] text-text-secondary leading-none mt-0.5">{user.role}</div>
        </div>
        <ChevronDown className="h-3.5 w-3.5 text-text-secondary hidden sm:block" />
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 z-50 mt-1 w-64 bg-surface border border-border-site rounded-card shadow-premium p-1.5"
          >
            {/* Header info */}
            <div className="px-3.5 py-3 border-b border-border-site mb-1.5">
              <div className="text-xs font-bold text-text-primary truncate">{user.name}</div>
              <div className="text-[10px] text-text-secondary truncate mt-0.5">{user.email}</div>
              <div className="mt-2 flex">
                <span className={`text-[9px] font-bold tracking-wider px-2 py-0.5 rounded-full uppercase border ${getRoleColor(user.role)}`}>
                  {user.role}
                </span>
              </div>
            </div>

            {/* Menu Navigation */}
            <div className="space-y-0.5">
              <button
                onClick={() => {
                  setIsOpen(false);
                  toast({ title: "View Profile", description: "Profile view will be created in separate prompts." });
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium rounded-lg text-text-primary hover:bg-background-site/70 cursor-pointer transition-premium"
              >
                <UserIcon className="h-4 w-4 text-text-secondary" />
                <span>My Profile</span>
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  toast({ title: "Account Settings", description: "Settings module will be created in separate prompts." });
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium rounded-lg text-text-primary hover:bg-background-site/70 cursor-pointer transition-premium"
              >
                <Settings className="h-4 w-4 text-text-secondary" />
                <span>Settings</span>
              </button>
            </div>

            {/* RBAC Role Switch Section */}
            <div className="border-t border-b border-border-site/70 my-1.5 py-1.5 bg-background-site/30">
              <div className="px-3.5 pb-1 flex items-center gap-1 text-[9px] uppercase font-bold text-text-secondary select-none">
                <Shield className="h-2.5 w-2.5" /> Simulation Sandbox
              </div>
              <div className="space-y-0.5 px-1.5">
                {availableRoles.map((role) => {
                  const active = user.role === role;
                  return (
                    <button
                      key={role}
                      onClick={() => handleRoleChange(role)}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 text-[11px] font-medium rounded-md cursor-pointer transition-premium ${
                        active
                          ? "bg-primary/5 text-primary dark:bg-primary/20 dark:text-white"
                          : "text-text-primary hover:bg-background-site"
                      }`}
                    >
                      <span>Act as {role}</span>
                      {active && <Check className="h-3 w-3 text-secondary flex-shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Logout */}
            <div className="pt-0.5">
              <button
                onClick={() => {
                  setIsOpen(false);
                  logout();
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold rounded-lg text-danger hover:bg-danger/5 cursor-pointer transition-premium"
              >
                <LogOut className="h-4 w-4" />
                <span>Log Out</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
