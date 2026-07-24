"use client";

import React, { useState, useEffect, useRef } from "react";
import { Search, User, BookOpen, FileText, Settings, Video, IndianRupee, ShieldAlert, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useAuth } from "@/providers/auth-provider";

interface SearchItem {
  id: string;
  title: string;
  category: "Students" | "Faculty" | "Homework" | "Assignments" | "Reports" | "Fees" | "Videos" | "Settings";
  href: string;
  subtitle?: string;
}

const mockSearchDatabase: SearchItem[] = [
  // Students
  { id: "s1", title: "Kabir Mehta", category: "Students", href: "/students/s1", subtitle: "Grade 10-A • Roll 12" },
  { id: "s2", title: "Rohan Sharma", category: "Students", href: "/students/s2", subtitle: "Grade 11-B • Roll 45" },
  { id: "s3", title: "Priya Patel", category: "Students", href: "/students/s3", subtitle: "Grade 9-C • Roll 23" },
  // Faculty
  { id: "f1", title: "Prof. Rajesh Kumar", category: "Faculty", href: "/faculties/f1", subtitle: "Mathematics Dept" },
  { id: "f2", title: "Dr. Ananya Sen", category: "Faculty", href: "/faculties/f2", subtitle: "Computer Science Dept" },
  { id: "f3", title: "Ms. Shalini Gupta", category: "Faculty", href: "/faculties/f3", subtitle: "Physics Dept" },
  // Homework
  { id: "h1", title: "Quadratic Equations Solutions", category: "Homework", href: "/homework/h1", subtitle: "Maths • Due Tomorrow" },
  { id: "h2", title: "Newtonian Mechanics Worksheet", category: "Homework", href: "/homework/h2", subtitle: "Physics • Due Friday" },
  // Assignments
  { id: "a1", title: "DBMS Normalization Project", category: "Assignments", href: "/assignments/a1", subtitle: "Computer Science" },
  { id: "a2", title: "Cell Structure Lab Report", category: "Assignments", href: "/assignments/a2", subtitle: "Biology" },
  // Reports
  { id: "r1", title: "Term 1 Overall Academic Performance", category: "Reports", href: "/reports/academic", subtitle: "School Report" },
  { id: "r2", title: "Annual Audit & Fee Recovery Summary", category: "Reports", href: "/reports/fees", subtitle: "Financial Report" },
  // Fees
  { id: "fe1", title: "Quarter 2 Tuition Payment", category: "Fees", href: "/fees/q2", subtitle: "Pending • Due in 5 days" },
  { id: "fe2", title: "Exam Fee Collection Status", category: "Fees", href: "/fees/exam", subtitle: "Active" },
  // Videos
  { id: "v1", title: "Introduction to React and JSX", category: "Videos", href: "/videos/v1", subtitle: "LMS • CS Dept" },
  { id: "v2", title: "Calculus - Derivatives & Integrals", category: "Videos", href: "/videos/v2", subtitle: "LMS • Maths Dept" },
  // Settings
  { id: "se1", title: "RBAC Role Access Setup", category: "Settings", href: "/settings/security", subtitle: "Security Settings" },
  { id: "se2", title: "Institution Profile & Contact Info", category: "Settings", href: "/settings/profile", subtitle: "System Configurations" },
];

export function SearchDialog({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery("");
      setResults([]);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Handle instant search filtering
  useEffect(() => {
    if (!query.trim()) {
      // Show default items when query is empty (recent files or shortcuts)
      const allowedCategories = user?.role === "Student" 
        ? ["Homework", "Assignments", "Videos"] 
        : user?.role === "Parent" 
        ? ["Fees", "Videos"]
        : ["Students", "Faculty", "Reports", "Settings"];
      
      const filteredDefaults = mockSearchDatabase.filter((item) => 
        allowedCategories.includes(item.category)
      ).slice(0, 5);
      
      setResults(filteredDefaults);
      return;
    }

    const filtered = mockSearchDatabase.filter((item) => {
      const matchText = `${item.title} ${item.category} ${item.subtitle || ""}`.toLowerCase();
      return matchText.includes(query.toLowerCase());
    });

    setResults(filtered);
    setSelectedIndex(0);
  }, [query, user?.role]);

  // Keyboard navigation
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (!isOpen) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(results.length, 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + results.length) % Math.max(results.length, 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (results[selectedIndex]) {
          handleSelect(results[selectedIndex]);
        }
      } else if (e.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, results, selectedIndex]);

  // Scroll selected element into view
  useEffect(() => {
    const activeEl = resultsContainerRef.current?.children[selectedIndex] as HTMLElement;
    if (activeEl) {
      activeEl.scrollIntoView({ block: "nearest" });
    }
  }, [selectedIndex]);

  const handleSelect = (item: SearchItem) => {
    router.push(item.href);
    onClose();
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Students":
      case "Faculty":
        return <User className="h-4 w-4" />;
      case "Homework":
      case "Assignments":
        return <BookOpen className="h-4 w-4" />;
      case "Reports":
        return <FileText className="h-4 w-4" />;
      case "Fees":
        return <IndianRupee className="h-4 w-4" />;
      case "Videos":
        return <Video className="h-4 w-4" />;
      case "Settings":
        return <Settings className="h-4 w-4" />;
      default:
        return <Search className="h-4 w-4" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[15vh]">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-primary/20 dark:bg-black/60 backdrop-blur-sm"
          />

          {/* Search Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-xl bg-surface border border-border-site rounded-card shadow-premium z-10 overflow-hidden"
          >
            {/* Input Bar */}
            <div className="flex items-center border-b border-border-site/70 px-4 py-3">
              <Search className="h-5 w-5 text-text-secondary mr-3 flex-shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search students, faculty, resources or settings (e.g. math, fee)..."
                className="w-full bg-transparent border-0 text-text-primary placeholder-text-secondary text-sm focus:outline-none focus:ring-0"
              />
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <span className="text-[10px] text-text-secondary bg-background-site border border-border-site/80 px-1.5 py-0.5 rounded font-mono select-none">
                  ESC
                </span>
                <button
                  onClick={onClose}
                  className="text-text-secondary hover:text-text-primary p-0.5 rounded-full hover:bg-background-site"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Results Canvas */}
            <div 
              ref={resultsContainerRef}
              className="max-h-[350px] overflow-y-auto p-2"
            >
              {results.length > 0 ? (
                results.map((item, index) => {
                  const selected = index === selectedIndex;
                  return (
                    <div
                      key={item.id}
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer transition-premium ${
                        selected 
                          ? "bg-primary text-white" 
                          : "text-text-primary hover:bg-background-site/70"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg flex-shrink-0 ${
                          selected ? "bg-white/15 text-white" : "bg-background-site border border-border-site text-text-secondary"
                        }`}>
                          {getCategoryIcon(item.category)}
                        </div>
                        <div>
                          <div className={`text-sm font-semibold ${selected ? "text-white" : "text-text-primary"}`}>
                            {item.title}
                          </div>
                          {item.subtitle && (
                            <div className={`text-[10px] ${selected ? "text-white/70" : "text-text-secondary"}`}>
                              {item.subtitle}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-semibold tracking-wider px-2 py-0.5 rounded-full uppercase ${
                          selected 
                            ? "bg-white/20 text-white" 
                            : "bg-background-site border border-border-site text-text-secondary"
                        }`}>
                          {item.category}
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-8 text-text-secondary text-sm flex flex-col items-center justify-center gap-2">
                  <ShieldAlert className="h-6 w-6 text-text-secondary/50" />
                  <span>No results match "{query}"</span>
                </div>
              )}
            </div>
            
            {/* Keyboard Guide Footer */}
            <div className="bg-background-site/75 px-4 py-2 border-t border-border-site text-[10px] text-text-secondary flex items-center justify-between select-none">
              <div className="flex items-center gap-2">
                <span>↑↓ Navigate</span>
                <span>•</span>
                <span>Enter Select</span>
              </div>
              <div>
                <span>Press <span className="font-semibold text-text-primary bg-surface px-1 py-0.5 border border-border-site rounded">⌘</span> + <span className="font-semibold text-text-primary bg-surface px-1 py-0.5 border border-border-site rounded">K</span> anywhere</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
