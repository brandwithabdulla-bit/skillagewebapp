import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a number as currency in INR (since company is Skillage Edu Venture LLP based in India)
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Shorten a file name for visual display
 */
export function truncateFileName(name: string, maxLength: number = 24): string {
  if (name.length <= maxLength) return name;
  const extensionIndex = name.lastIndexOf(".");
  if (extensionIndex === -1) return name.slice(0, maxLength) + "...";
  const ext = name.slice(extensionIndex);
  const base = name.slice(0, extensionIndex);
  const partLength = Math.floor((maxLength - ext.length - 3) / 2);
  return `${base.slice(0, partLength)}...${base.slice(-partLength)}${ext}`;
}
