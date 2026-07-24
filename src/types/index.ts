import { Role } from "@/providers/auth-provider";

export interface MenuItem {
  title: string;
  href: string;
  icon: string; // Lucide icon name
  roles: Role[];
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  isRead: boolean;
  type: "info" | "success" | "warning" | "danger";
}

export interface QuickAction {
  title: string;
  description: string;
  icon: string;
  href: string;
  color: string;
  roles: Role[];
}

export interface ActivityLog {
  id: string;
  user: string;
  role: Role;
  action: string;
  target: string;
  timestamp: string;
  ipAddress?: string;
}

export interface InstitutionDetails {
  id: string;
  name: string;
  code: string;
  logo?: string;
  address: string;
  contactEmail: string;
  contactPhone: string;
}
