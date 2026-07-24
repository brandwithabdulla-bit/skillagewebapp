"use client";

import React, { useEffect, useRef, useState } from "react";
import { Bell, Check, X, ShieldAlert, Award, FileText, IndianRupee } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/providers/auth-provider";
import { NotificationItem } from "@/types";
import { useToast } from "@/components/ui/toast";

const initialNotifications: Record<string, NotificationItem[]> = {
  "Super Admin": [
    {
      id: "n1",
      title: "New Institution Onboarded",
      description: "DPS Global School Delhi has finished initial database setup.",
      time: "2 hrs ago",
      isRead: false,
      type: "success",
    },
    {
      id: "n2",
      title: "System Audit Warn",
      description: "IP 192.168.1.105 failed root login twice.",
      time: "1 day ago",
      isRead: true,
      type: "warning",
    },
  ],
  "Institution Admin": [
    {
      id: "n3",
      title: "Faculty Attendance Summary",
      description: "Dept of Mathematics reported 98% attendance compliance.",
      time: "10 mins ago",
      isRead: false,
      type: "info",
    },
    {
      id: "n4",
      title: "Pending Fee Alerts Sent",
      description: "SMS and Email notifications dispatched to parents for Quarter 2 fees.",
      time: "3 hrs ago",
      isRead: false,
      type: "success",
    },
  ],
  Faculty: [
    {
      id: "n5",
      title: "Class Attendance Due",
      description: "Grade 10-A Maths lecture ended. Please post attendance logs.",
      time: "5 mins ago",
      isRead: false,
      type: "warning",
    },
    {
      id: "n6",
      title: "Homework Submissions",
      description: "14 new solutions submitted for Calculus Homework 3.",
      time: "4 hrs ago",
      isRead: true,
      type: "info",
    },
  ],
  Student: [
    {
      id: "n7",
      title: "New Assignment Posted",
      description: "Prof. Rajesh Kumar posted 'Quadratic Equations Practice 2' in Mathematics.",
      time: "1 hr ago",
      isRead: false,
      type: "info",
    },
    {
      id: "n8",
      title: "Maths Term Test Graded",
      description: "Your grade for Maths Term 1 Test has been posted. Grade: A+",
      time: "Yesterday",
      isRead: true,
      type: "success",
    },
  ],
  Parent: [
    {
      id: "n9",
      title: "Grade Report Available",
      description: "Term 1 Academic Grades are visible for Kabir Mehta.",
      time: "45 mins ago",
      isRead: false,
      type: "success",
    },
    {
      id: "n10",
      title: "Quarter 2 Fee Notice",
      description: "Tuition and Transport fee payment of ₹32,500 due by 30th July.",
      time: "2 days ago",
      isRead: false,
      type: "danger",
    },
  ],
};

export function NotificationPanel() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [list, setList] = useState<NotificationItem[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Load user notifications when role switches
  useEffect(() => {
    if (user?.role) {
      setList(initialNotifications[user.role] || []);
    }
  }, [user?.role]);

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

  const unreadCount = list.filter((n) => !n.isRead).length;

  const markAllAsRead = () => {
    setList((prev) => prev.map((n) => ({ ...n, isRead: true })));
    toast({
      title: "Notifications Read",
      description: "All notifications marked as read.",
      variant: "success",
    });
  };

  const markAsRead = (id: string) => {
    setList((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const clearNotification = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setList((prev) => prev.filter((n) => n.id !== id));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "success":
        return <Award className="h-4 w-4 text-success" />;
      case "warning":
        return <ShieldAlert className="h-4 w-4 text-warning" />;
      case "danger":
        return <IndianRupee className="h-4 w-4 text-danger" />;
      case "info":
      default:
        return <FileText className="h-4 w-4 text-accent" />;
    }
  };

  return (
    <div ref={dropdownRef} className="relative">
      {/* Bell Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-full border border-border-site hover:bg-background-site hover:text-text-primary transition-premium cursor-pointer"
      >
        <Bell className="h-5 w-5 text-text-secondary" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-danger"></span>
          </span>
        )}
      </button>

      {/* Popover */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 z-50 mt-1 w-80 bg-surface border border-border-site rounded-card shadow-premium overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border-site bg-background-site/40">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-sm text-text-primary">Notifications</h3>
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 text-[10px] font-bold text-white bg-primary rounded-full">
                    {unreadCount} new
                  </span>
                )}
              </div>
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-xs font-semibold text-secondary hover:text-secondary/80 flex items-center gap-1 cursor-pointer"
                >
                  <Check className="h-3 w-3" /> Mark read
                </button>
              )}
            </div>

            {/* List */}
            <div className="max-h-[300px] overflow-y-auto divide-y divide-border-site/50">
              {list.length > 0 ? (
                list.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => markAsRead(item.id)}
                    className={`flex items-start gap-3 p-4 hover:bg-background-site/45 transition-premium cursor-pointer relative group ${
                      !item.isRead ? "bg-primary/[0.02]" : ""
                    }`}
                  >
                    {!item.isRead && (
                      <span className="absolute left-1 top-5 h-1.5 w-1.5 bg-accent rounded-full" />
                    )}
                    <div className="mt-0.5 p-1.5 rounded-lg bg-background-site border border-border-site flex-shrink-0">
                      {getNotificationIcon(item.type)}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className={`text-xs font-semibold ${!item.isRead ? "text-text-primary" : "text-text-secondary"}`}>
                          {item.title}
                        </h4>
                        <span className="text-[10px] text-text-secondary font-normal">{item.time}</span>
                      </div>
                      <p className="text-[11px] text-text-secondary leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <button
                      onClick={(e) => clearNotification(item.id, e)}
                      className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-background-site rounded-full text-text-secondary hover:text-text-primary transition-premium cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="py-12 text-center text-xs text-text-secondary flex flex-col items-center gap-2">
                  <Bell className="h-6 w-6 text-text-secondary/40" />
                  <span>No notifications to show.</span>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-border-site bg-background-site/20 text-center">
              <span className="text-[10px] text-text-secondary hover:text-text-primary cursor-pointer select-none">
                View all in Activity Log
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
