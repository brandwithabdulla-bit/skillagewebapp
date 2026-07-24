"use client";

import React, { forwardRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  animate?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, animate = true, children, disabled, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium rounded-card border transition-premium focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

    const variants = {
      primary: "bg-primary border-primary text-white hover:bg-opacity-90 hover:border-opacity-90 shadow-soft",
      secondary: "bg-secondary border-secondary text-white hover:bg-opacity-90 hover:border-opacity-90 shadow-soft",
      outline:
        "bg-transparent border-border-site text-text-primary hover:bg-surface hover:text-primary-text dark:hover:bg-opacity-10",
      ghost: "bg-transparent border-transparent text-text-secondary hover:bg-surface hover:text-text-primary",
      danger: "bg-danger border-danger text-white hover:bg-opacity-90 hover:border-opacity-90 shadow-soft",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-xs h-8",
      md: "px-4 py-2 text-sm h-10",
      lg: "px-6 py-3 text-base h-12",
    };

    const combinedClassName = cn(baseStyles, variants[variant], sizes[size], className);

    const spinner = (
      <svg
        className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    );

    if (!animate) {
      return (
        <button
          ref={ref}
          disabled={disabled || isLoading}
          className={combinedClassName}
          {...props}
        >
          {isLoading && spinner}
          {children}
        </button>
      );
    }

    return (
      <motion.button
        ref={ref as any}
        whileHover={{ scale: 1.01, y: -1 }}
        whileTap={{ scale: 0.98 }}
        disabled={disabled || isLoading}
        className={combinedClassName}
        {...(props as any)}
      >
        {isLoading && spinner}
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
