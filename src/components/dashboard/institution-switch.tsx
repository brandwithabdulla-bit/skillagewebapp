"use client";

import React, { useState, useRef, useEffect } from "react";
import { School, ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/providers/auth-provider";
import { useToast } from "@/components/ui/toast";

export function InstitutionSwitch() {
  const { user, availableInstitutions, switchInstitution } = useAuth();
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

  const handleSelect = (inst: string) => {
    switchInstitution(inst);
    setIsOpen(false);
    toast({
      title: "Tenant Switched",
      description: `Now connected to ${inst}`,
      variant: "success",
    });
  };

  if (!user) return null;

  return (
    <div ref={dropdownRef} className="relative">
      {/* Switch Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-border-site bg-surface hover:bg-background-site text-text-primary text-xs font-semibold shadow-soft cursor-pointer transition-premium"
      >
        <School className="h-3.5 w-3.5 text-secondary" />
        <span className="max-w-[120px] truncate">{user.institution}</span>
        <ChevronDown className="h-3.5 w-3.5 text-text-secondary" />
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 z-50 mt-1 w-60 bg-surface border border-border-site rounded-card shadow-premium p-1.5"
          >
            <div className="px-3 py-2 text-[10px] uppercase font-bold text-text-secondary select-none">
              Switch Institution
            </div>
            <div className="space-y-0.5">
              {availableInstitutions.map((inst) => {
                const active = user.institution === inst;
                return (
                  <button
                    key={inst}
                    onClick={() => handleSelect(inst)}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs font-medium rounded-lg text-left cursor-pointer transition-premium ${
                      active
                        ? "bg-primary/5 text-primary dark:bg-primary/20 dark:text-white"
                        : "text-text-primary hover:bg-background-site/70"
                    }`}
                  >
                    <span className="truncate">{inst}</span>
                    {active && <Check className="h-3.5 w-3.5 text-secondary flex-shrink-0" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
