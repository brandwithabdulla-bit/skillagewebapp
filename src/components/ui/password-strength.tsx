"use client";

import React from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface PasswordStrengthProps {
  value: string;
}

export function PasswordStrength({ value }: PasswordStrengthProps) {
  const criteria = [
    { label: "At least 8 characters", met: value.length >= 8 },
    { label: "Contains uppercase letter", met: /[A-Z]/.test(value) },
    { label: "Contains lowercase letter", met: /[a-z]/.test(value) },
    { label: "Contains a number (0-9)", met: /\d/.test(value) },
    { label: "Contains special character (@$!%*?&#)", met: /[@$!%*?&#]/.test(value) },
  ];

  const score = criteria.filter((c) => c.met).length;

  const getStrengthLabel = () => {
    if (value.length === 0) return { text: "", color: "" };
    switch (score) {
      case 0:
      case 1:
      case 2:
        return { text: "Too Weak", color: "text-danger" };
      case 3:
        return { text: "Fair", color: "text-warning" };
      case 4:
        return { text: "Good", color: "text-accent" };
      case 5:
        return { text: "Strong", color: "text-success" };
      default:
        return { text: "", color: "" };
    }
  };

  const strength = getStrengthLabel();

  return (
    <div className="space-y-3 pt-1 select-none">
      {/* Metric Bars */}
      {value.length > 0 && (
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-[10px] font-bold">
            <span className="text-text-secondary uppercase">Password Strength</span>
            <span className={cn("font-extrabold uppercase", strength.color)}>
              {strength.text}
            </span>
          </div>
          
          <div className="grid grid-cols-5 gap-1">
            {[1, 2, 3, 4, 5].map((idx) => {
              const active = score >= idx;
              let barColor = "bg-border-site/50";
              if (active) {
                if (score <= 2) barColor = "bg-danger";
                else if (score === 3) barColor = "bg-warning";
                else if (score === 4) barColor = "bg-accent";
                else barColor = "bg-success";
              }
              return (
                <div
                  key={idx}
                  className={cn("h-1.5 rounded-full transition-all duration-300", barColor)}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Criteria Checklist */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 border border-border-site/60 bg-background-site/40 p-3 rounded-xl">
        {criteria.map((item, index) => (
          <div key={index} className="flex items-center gap-2 text-[10px]">
            {item.met ? (
              <div className="h-4 w-4 rounded-full bg-success/15 border border-success/30 flex items-center justify-center text-success flex-shrink-0">
                <Check className="h-2.5 w-2.5" />
              </div>
            ) : (
              <div className="h-4 w-4 rounded-full bg-border-site/60 border border-border-site flex items-center justify-center text-text-secondary/40 flex-shrink-0">
                <X className="h-2.5 w-2.5" />
              </div>
            )}
            <span className={cn("font-medium", item.met ? "text-text-primary" : "text-text-secondary")}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
