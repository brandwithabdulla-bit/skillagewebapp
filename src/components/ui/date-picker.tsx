"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

interface DatePickerProps {
  value?: Date;
  onChange?: (date: Date) => void;
  placeholder?: string;
  className?: string;
}

export function DatePicker({
  value,
  onChange,
  placeholder = "Select date",
  className,
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState(value || new Date());
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(value);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (value) {
      setSelectedDate(value);
      setCurrentDate(value);
    }
  }, [value]);

  // Click outside listener
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const years = [];
  const startYear = new Date().getFullYear() - 5;
  for (let i = 0; i < 10; i++) {
    years.push(startYear + i);
  }

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const handleMonthChange = (direction: "prev" | "next") => {
    let newMonth = currentDate.getMonth();
    let newYear = currentDate.getFullYear();

    if (direction === "prev") {
      newMonth -= 1;
      if (newMonth < 0) {
        newMonth = 11;
        newYear -= 1;
      }
    } else {
      newMonth += 1;
      if (newMonth > 11) {
        newMonth = 0;
        newYear += 1;
      }
    }

    setCurrentDate(new Date(newYear, newMonth, 1));
  };

  const handleDateSelect = (day: number) => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(newDate);
    if (onChange) {
      onChange(newDate);
    }
    setIsOpen(false);
  };

  const daysInMonth = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());
  const firstDayIndex = getFirstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth());

  // Padding days from previous month
  const prevMonthIndex = currentDate.getMonth() === 0 ? 11 : currentDate.getMonth() - 1;
  const prevYearIndex = currentDate.getMonth() === 0 ? currentDate.getFullYear() - 1 : currentDate.getFullYear();
  const prevDaysInMonth = getDaysInMonth(prevYearIndex, prevMonthIndex);
  
  const calendarDays = [];

  // Previous month padding days
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    calendarDays.push({
      day: prevDaysInMonth - i,
      isCurrentMonth: false,
      date: new Date(prevYearIndex, prevMonthIndex, prevDaysInMonth - i)
    });
  }

  // Current month days
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push({
      day: i,
      isCurrentMonth: true,
      date: new Date(currentDate.getFullYear(), currentDate.getMonth(), i)
    });
  }

  // Next month padding days
  const totalSlots = 42; // 6 rows of 7 days
  const nextMonthPadding = totalSlots - calendarDays.length;
  const nextMonthIndex = currentDate.getMonth() === 11 ? 0 : currentDate.getMonth() + 1;
  const nextYearIndex = currentDate.getMonth() === 11 ? currentDate.getFullYear() + 1 : currentDate.getFullYear();

  for (let i = 1; i <= nextMonthPadding; i++) {
    calendarDays.push({
      day: i,
      isCurrentMonth: false,
      date: new Date(nextYearIndex, nextMonthIndex, i)
    });
  }

  const isToday = (date: Date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const isSelected = (date: Date) => {
    if (!selectedDate) return false;
    return (
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear()
    );
  };

  const formatDateLabel = () => {
    if (!selectedDate) return "";
    return selectedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3.5 py-2 text-sm bg-surface border border-border-site rounded-card cursor-pointer shadow-soft transition-premium focus-within:ring-2 focus-within:ring-accent hover:border-text-secondary/30"
      >
        <span className={cn("truncate", !selectedDate && "text-text-secondary")}>
          {selectedDate ? formatDateLabel() : placeholder}
        </span>
        <CalendarIcon className="h-4 w-4 text-text-secondary" />
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 mt-1 w-72 bg-surface border border-border-site rounded-card p-4 shadow-premium"
          >
            {/* Calendar Controls */}
            <div className="flex items-center justify-between mb-4">
              <button
                type="button"
                onClick={() => handleMonthChange("prev")}
                className="p-1 rounded-full text-text-secondary hover:bg-background-site/80 hover:text-text-primary transition-premium"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
              </button>
              
              <div className="text-xs font-semibold text-text-primary select-none">
                {months[currentDate.getMonth()]} {currentDate.getFullYear()}
              </div>

              <button
                type="button"
                onClick={() => handleMonthChange("next")}
                className="p-1 rounded-full text-text-secondary hover:bg-background-site/80 hover:text-text-primary transition-premium"
              >
                <ChevronRight className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Weekdays */}
            <div className="grid grid-cols-7 gap-1 text-center mb-2">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                <div key={day} className="text-[10px] font-bold text-text-secondary uppercase select-none">
                  {day}
                </div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((item, index) => {
                const selected = isSelected(item.date);
                const today = isToday(item.date);

                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleDateSelect(item.date.getDate())}
                    className={cn(
                      "h-8 w-8 flex items-center justify-center rounded-lg text-xs font-medium cursor-pointer transition-premium",
                      !item.isCurrentMonth && "text-text-secondary/40 hover:bg-background-site/40",
                      item.isCurrentMonth && "text-text-primary hover:bg-background-site/70",
                      today && "border border-secondary text-secondary font-bold",
                      selected && "bg-primary text-white font-bold hover:bg-primary/90"
                    )}
                  >
                    {item.day}
                  </button>
                );
              })}
            </div>

            {/* Helper footer */}
            <div className="mt-3 pt-2.5 border-t border-border-site/70 flex justify-between items-center">
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-[11px] px-2"
                onClick={() => {
                  const today = new Date();
                  setSelectedDate(today);
                  setCurrentDate(today);
                  if (onChange) onChange(today);
                  setIsOpen(false);
                }}
              >
                Today
              </Button>
              {selectedDate && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 text-[11px] text-danger/80 hover:text-danger hover:bg-danger/5 px-2"
                  onClick={() => {
                    setSelectedDate(undefined);
                    if (onChange) onChange(undefined as any);
                    setIsOpen(false);
                  }}
                >
                  Clear
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
