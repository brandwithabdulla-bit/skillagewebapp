"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import * as Icons from "lucide-react";
import { ChevronLeft, ChevronRight, ChevronDown, Menu } from "lucide-react";
import { useAuth } from "@/providers/auth-provider";
import { cn } from "@/lib/utils";

// Define menu structure mapped by role accessibility with nested children for Students
const menuItems = [
  { title: "Dashboard", href: "/students/dashboard", icon: "LayoutDashboard", roles: ["Super Admin", "Institution Admin", "Faculty", "Student", "Parent"] },
  { title: "Institutions", href: "/institutions", icon: "School", roles: ["Super Admin"] },
  { title: "Departments", href: "/departments", icon: "Network", roles: ["Super Admin", "Institution Admin"] },
  // Nested Faculty Management Submenu
  { 
    title: "Faculty", 
    href: "/faculties", 
    icon: "Users", 
    roles: ["Super Admin", "Institution Admin"],
    children: [
      { title: "Dashboard", href: "/faculties/dashboard" },
      { title: "All Faculty", href: "/faculties" },
      { title: "Registration", href: "/faculties/registration" },
      { title: "Subject Allocation", href: "/faculties/subjects" },
      { title: "Class Allocation", href: "/faculties/classes" },
      { title: "Teaching Schedule", href: "/faculties/timetable" },
      { title: "Attendance", href: "/faculties/attendance" },
      { title: "Leave Management", href: "/faculties/leaves" },
      { title: "Performance", href: "/faculties/performance" },
      { title: "Salary Overview", href: "/faculties/salary" },
      { title: "Recorded Classes", href: "/faculties/videos" },
      { title: "Homework", href: "/faculties/homework" },
      { title: "Assignments", href: "/faculties/assignments" },
      { title: "Activity Hours", href: "/faculties/activity" },
      { title: "Documents", href: "/faculties/documents" },
      { title: "Reports", href: "/faculties/reports" },
    ]
  },
  
  // Nested Student Management Submenu
  { 
    title: "Students", 
    href: "/students", 
    icon: "GraduationCap", 
    roles: ["Super Admin", "Institution Admin", "Faculty"],
    children: [
      { title: "Dashboard", href: "/students/dashboard" },
      { title: "All Students", href: "/students" },
      { title: "Admissions", href: "/students/admissions" },
      { title: "Guardians", href: "/students/guardians" },
      { title: "Documents", href: "/students/documents" },
      { title: "Alumni", href: "/students/alumni" },
      { title: "Transfers", href: "/students/transfers" },
    ]
  },
  // Nested Academic Management Submenu
  {
    title: "Academic",
    href: "/academic",
    icon: "Library",
    roles: ["Super Admin", "Institution Admin"],
    children: [
      { title: "Dashboard", href: "/academic/dashboard" },
      { title: "Academic Year", href: "/academic/years" },
      { title: "Departments", href: "/academic/departments" },
      { title: "Programs", href: "/academic/programs" },
      { title: "Courses", href: "/academic/courses" },
      { title: "Batches", href: "/academic/batches" },
      { title: "Semesters", href: "/academic/semesters" },
      { title: "Subjects", href: "/academic/subjects" },
      { title: "Sections", href: "/academic/sections" },
      { title: "Classrooms", href: "/academic/classrooms" },
      { title: "Timetable", href: "/academic/timetable" },
      { title: "Academic Calendar", href: "/academic/calendar" },
      { title: "Examination Setup", href: "/academic/exams" },
      { title: "Grading System", href: "/academic/grades" },
      { title: "Course Allocation", href: "/academic/allocations" },
      { title: "Curriculum", href: "/academic/curriculum" },
      { title: "Reports", href: "/academic/reports" },
    ]
  },
  
  { title: "Parents", href: "/parents", icon: "Baby", roles: ["Super Admin", "Institution Admin", "Faculty"] },
  // Nested Attendance & Activities Submenu
  {
    title: "Attendance & Activities",
    href: "/attendance-activities",
    icon: "CalendarCheck",
    roles: ["Super Admin", "Institution Admin", "Faculty", "Student"],
    children: [
      { title: "Dashboard", href: "/attendance-activities/dashboard" },
      { title: "Attendance", href: "/attendance-activities/attendance" },
      { title: "Bulk Attendance", href: "/attendance-activities/bulk" },
      { title: "QR Attendance", href: "/attendance-activities/qr" },
      { title: "Leave Requests", href: "/attendance-activities/leaves" },
      { title: "Student Activity Hours", href: "/attendance-activities/activities" },
      { title: "Presentation Evaluation", href: "/attendance-activities/evaluation-presentations" },
      { title: "Peer Review", href: "/attendance-activities/peer-review" },
      { title: "Faculty Evaluation", href: "/attendance-activities/evaluation-faculty" },
      { title: "Leaderboard", href: "/attendance-activities/leaderboard" },
      { title: "Certificates", href: "/attendance-activities/certificates" },
      { title: "Reports", href: "/attendance-activities/reports" },
      { title: "Settings", href: "/attendance-activities/settings" },
    ]
  },
  // Nested Homework & Assignments Submenu
  {
    title: "Homework & Assignments",
    href: "/homework-assignments",
    icon: "BookOpen",
    roles: ["Super Admin", "Institution Admin", "Faculty", "Student"],
    children: [
      { title: "Dashboard", href: "/homework-assignments/dashboard" },
      { title: "Homework", href: "/homework-assignments/homework" },
      { title: "Assignments", href: "/homework-assignments/assignments" },
      { title: "Submission Review", href: "/homework-assignments/review" },
      { title: "Evaluation", href: "/homework-assignments/evaluation" },
      { title: "Rubrics", href: "/homework-assignments/rubrics" },
      { title: "Resources", href: "/homework-assignments/resources" },
      { title: "Templates", href: "/homework-assignments/templates" },
      { title: "Reports", href: "/homework-assignments/reports" },
      { title: "Settings", href: "/homework-assignments/settings" },
    ]
  },
  { title: "Video Lectures", href: "/videos", icon: "Video", roles: ["Super Admin", "Institution Admin", "Faculty", "Student", "Parent"] },
  { title: "Fees & Payments", href: "/fees", icon: "CreditCard", roles: ["Super Admin", "Institution Admin", "Student", "Parent"] },
  { title: "Activity Hours", href: "/activity", icon: "Clock", roles: ["Super Admin", "Institution Admin", "Faculty", "Student"] },
  { title: "Settings", href: "/settings", icon: "Settings2", roles: ["Super Admin", "Institution Admin"] },
  // Nested Administration & SaaS Submenu
  {
    title: "System Administration",
    href: "/admin",
    icon: "ShieldCheck",
    roles: ["Super Admin", "Institution Admin"],
    children: [
      { title: "Reports Dashboard", href: "/reports" },
      { title: "Notifications Control", href: "/notifications" },
      { title: "Users Directory", href: "/users" },
      { title: "Roles & Permissions", href: "/roles" },
      { title: "Institution Settings", href: "/institution-settings" },
      { title: "Security Policies", href: "/security" },
      { title: "Audit Logs", href: "/audit-logs" },
      { title: "Integrations", href: "/integrations" },
      { title: "Backup & Restore", href: "/backup" },
      { title: "API Management", href: "/api-management" },
      { title: "System Health", href: "/system-health" },
      { title: "Super Admin", href: "/super-admin" },
    ]
  },
  // Future modules — placeholder navigation
  {
    title: "Coming Soon",
    href: "#",
    icon: "Sparkles",
    roles: ["Super Admin"],
    children: [
      { title: "AI Assistant", href: "/coming-soon/ai-assistant" },
      { title: "Parent Portal", href: "/coming-soon/parent-portal" },
      { title: "Online Exams", href: "/coming-soon/online-exams" },
      { title: "Library", href: "/coming-soon/library" },
      { title: "Transport", href: "/coming-soon/transport" },
      { title: "Hostel", href: "/coming-soon/hostel" },
      { title: "Placement Portal", href: "/coming-soon/placement" },
      { title: "CRM", href: "/coming-soon/crm" },
      { title: "Payroll & HR", href: "/coming-soon/payroll" },
      { title: "Inventory", href: "/coming-soon/inventory" },
    ]
  },
];


interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (c: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (o: boolean) => void;
}

export function Sidebar({
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen,
}: SidebarProps) {
  const { user } = useAuth();
  const pathname = usePathname();

  // Track expanded submenu states
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    Students: true, // Expand Students submenu by default for interactive sandbox review
  });

  const toggleSubmenu = (title: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setExpandedMenus((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  // Helper to dynamically render Lucide Icons by name
  const renderIcon = (name: string, isActive: boolean) => {
    const IconComponent = (Icons as any)[name];
    if (!IconComponent) return null;
    return (
      <IconComponent
        className={cn(
          "h-5 w-5 flex-shrink-0 transition-premium",
          isActive
            ? "text-white"
            : "text-text-secondary group-hover:text-text-primary"
        )}
      />
    );
  };

  if (!user) return null;

  // Filter menu items by active user role
  const allowedMenuItems = menuItems.filter((item) =>
    item.roles.includes(user.role)
  );

  const sidebarContent = (
    <div className="flex flex-col h-full bg-surface dark:bg-surface border-r border-border-site select-none">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-4 py-4.5 border-b border-border-site/70 h-[70px]">
        <div className="flex items-center gap-2.5 overflow-hidden">
          {/* Collapsed: icon mark only | Expanded: full horizontal logo */}
          {isCollapsed && !isMobileOpen ? (
            <Image
              src="/logo-mark.svg"
              alt="Skillage"
              width={36}
              height={36}
              className="flex-shrink-0 rounded-lg"
              priority
            />
          ) : (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2"
            >
              <Image
                src="/logo-mark.svg"
                alt="Skillage"
                width={34}
                height={34}
                className="flex-shrink-0 rounded-lg"
                priority
              />
              <Image
                src="/logo.svg"
                alt="Skillage ERP"
                width={110}
                height={28}
                className="dark:hidden"
                priority
              />
              <Image
                src="/logo-white.svg"
                alt="Skillage ERP"
                width={110}
                height={28}
                className="hidden dark:block"
                priority
              />
            </motion.div>
          )}
        </div>
        
        {/* Toggle Collapse Button (Desktop Only) */}
        {!isMobileOpen && (
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden md:flex p-1 rounded-lg border border-border-site hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {allowedMenuItems.map((item) => {
          const hasChildren = !!item.children;
          const isExpanded = expandedMenus[item.title];
          const isParentActive = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));

          if (hasChildren) {
            return (
              <div key={item.title} className="space-y-1">
                {/* Parent Toggle Button */}
                <button
                  onClick={(e) => toggleSubmenu(item.title, e)}
                  className={cn(
                    "w-full group flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold tracking-tight transition-premium cursor-pointer",
                    isParentActive && !isCollapsed
                      ? "bg-primary/5 text-primary dark:bg-primary/20 dark:text-white"
                      : "text-text-secondary hover:bg-background-site/85 hover:text-text-primary"
                  )}
                >
                  <div className="flex items-center gap-3.5">
                    {renderIcon(item.icon, isParentActive)}
                    {(!isCollapsed || isMobileOpen) && <span>{item.title}</span>}
                  </div>
                  {(!isCollapsed || isMobileOpen) && (
                    <ChevronDown className={cn("h-3.5 w-3.5 text-text-secondary transition-transform duration-200", isExpanded && "rotate-180")} />
                  )}
                </button>

                {/* Submenu Nested Links */}
                {isExpanded && (!isCollapsed || isMobileOpen) && (
                  <div className="pl-4.5 space-y-0.5 border-l border-border-site/60 ml-5 mt-1">
                    {item.children?.map((child) => {
                      const isChildActive = pathname === child.href;
                      return (
                        <Link
                          key={child.title}
                          href={child.href}
                          onClick={() => setIsMobileOpen(false)}
                          className={cn(
                            "flex items-center px-3.5 py-2 rounded-lg text-[11px] font-semibold transition-premium",
                            isChildActive
                              ? "text-primary dark:text-white font-bold bg-background-site/90"
                              : "text-text-secondary hover:text-text-primary hover:bg-background-site/40"
                          )}
                        >
                          {child.title}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          // Flat Link Item
          return (
            <Link
              key={item.title}
              href={item.href}
              onClick={() => setIsMobileOpen(false)}
              className={cn(
                "group flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-tight transition-premium",
                isParentActive
                  ? "bg-primary text-white shadow-soft"
                  : "text-text-secondary hover:bg-background-site/85 hover:text-text-primary"
              )}
            >
              {renderIcon(item.icon, isParentActive)}
              {(!isCollapsed || isMobileOpen) && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="truncate"
                >
                  {item.title}
                </motion.span>
              )}
              {isCollapsed && !isMobileOpen && (
                <div className="absolute left-[72px] bg-primary text-white text-[10px] px-2 py-1 rounded shadow-premium pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap">
                  {item.title}
                </div>
              )}
            </Link>
          );
        })}
      </div>

      {/* Mini Footer / Role Badge */}
      {(!isCollapsed || isMobileOpen) && (
        <div className="p-4 border-t border-border-site/70 bg-background-site/10">
          <div className="text-[10px] text-text-secondary leading-normal">
            Logged in as:
          </div>
          <div className="text-xs font-bold text-text-primary truncate mt-0.5">
            {user.name}
          </div>
          <div className="text-[9px] uppercase tracking-wider font-extrabold text-secondary mt-1">
            {user.role}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile Drawer (Overlay Modal) */}
      <AnimatePresence>
        {isMobileOpen && (
          <div className="fixed inset-0 z-40 md:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-primary/20 dark:bg-black/60 backdrop-blur-sm"
            />
            {/* Sidebar drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-64 max-w-[280px] h-full shadow-premium z-50"
            >
              {sidebarContent}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Desktop Persistent Sidebar */}
      <div
        className={cn(
          "hidden md:block h-screen fixed top-0 left-0 bottom-0 z-30 transition-all duration-300",
          isCollapsed ? "w-20" : "w-64"
        )}
      >
        {sidebarContent}
      </div>
    </>
  );
}
