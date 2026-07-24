"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight, AlertCircle, ArrowUpRight, ArrowDownRight, Calendar as CalendarIcon, Clock, User, Award, ShieldAlert, BookOpen, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

// 1. Trend Badge Helper
export function TrendBadge({ value, isPositive }: { value: string; isPositive: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 px-2 py-0.5 text-[10px] font-bold rounded-full select-none",
        isPositive
          ? "bg-success/10 text-success"
          : "bg-danger/10 text-danger"
      )}
    >
      {isPositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
      {value}
    </span>
  );
}

// 2. Summary Metric Card
interface SummaryCardProps {
  label: string;
  value: string | number;
  trend: string;
  isPositive: boolean;
  comparison: string;
  icon: React.ComponentType<any>;
  sparklineData?: number[];
}

export function SummaryCard({
  label,
  value,
  trend,
  isPositive,
  comparison,
  icon: Icon,
  sparklineData = [10, 15, 8, 12, 18, 14, 20],
}: SummaryCardProps) {
  return (
    <Card hoverEffect className="relative overflow-hidden group">
      {/* Background card accent glow */}
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-primary/5 blur-2xl group-hover:bg-primary/10 transition-premium pointer-events-none" />
      
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-extrabold text-text-secondary uppercase tracking-wider select-none">
          {label}
        </span>
        <div className="p-2 rounded-xl bg-background-site border border-border-site/70 text-text-secondary group-hover:text-primary transition-premium">
          <Icon className="h-4.5 w-4.5" />
        </div>
      </div>

      <div className="mt-3 flex items-baseline justify-between">
        <div>
          <span className="text-2xl font-black text-text-primary tracking-tight">
            {value}
          </span>
          <div className="mt-2 flex items-center gap-2">
            <TrendBadge value={trend} isPositive={isPositive} />
            <span className="text-[10px] text-text-secondary font-medium">
              {comparison}
            </span>
          </div>
        </div>

        {/* Sparkline Visual (pure SVG helper for portability) */}
        <div className="w-16 h-10 select-none">
          <svg className="w-full h-full" viewBox="0 0 100 40">
            <path
              d={`M ${sparklineData
                .map((val, idx) => `${(idx * 100) / (sparklineData.length - 1)} ${40 - val}`)
                .join(" L ")}`}
              fill="none"
              stroke={isPositive ? "rgb(var(--secondary))" : "rgb(var(--danger))"}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </Card>
  );
}

// 3. Task Panel Card
interface Task {
  id: string;
  title: string;
  category: string;
  done: boolean;
  progress: number;
  items: string;
}

export function TaskCard({ tasks, onToggle }: { tasks: Task[]; onToggle: (id: string) => void }) {
  return (
    <div className="space-y-3.5 select-none">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="flex items-start gap-3.5 p-4 border border-border-site/70 bg-surface rounded-xl hover:shadow-soft transition-premium group"
        >
          {/* Checkbox */}
          <button
            onClick={() => onToggle(task.id)}
            className={cn(
              "mt-0.5 h-4.5 w-4.5 rounded border flex items-center justify-center transition-premium cursor-pointer flex-shrink-0",
              task.done
                ? "bg-secondary border-secondary text-white"
                : "border-border-site hover:border-text-secondary"
            )}
          >
            {task.done && <Check className="h-3 w-3 stroke-[3]" />}
          </button>

          {/* Details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h4 className={cn("text-xs font-bold text-text-primary truncate", task.done && "line-through text-text-secondary")}>
                {task.title}
              </h4>
              <span className="text-[9px] font-extrabold tracking-wider uppercase text-secondary flex-shrink-0 bg-secondary/5 px-2 py-0.5 rounded border border-secondary/15">
                {task.category}
              </span>
            </div>
            
            <div className="mt-2.5 flex items-center justify-between text-[10px] text-text-secondary">
              <span>{task.items}</span>
              <span className="font-bold text-text-primary">{task.progress}%</span>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-1.5 w-full h-1.5 bg-background-site border border-border-site rounded-full overflow-hidden">
              <div
                className="h-full bg-secondary transition-all duration-500 rounded-full"
                style={{ width: `${task.progress}%` }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// 4. Leaderboard Card
interface LeaderboardItem {
  name: string;
  score: string;
  badge: string;
  avatar?: string;
  trend: string;
}

export function LeaderboardCard({ title, items }: { title: string; items: LeaderboardItem[] }) {
  return (
    <Card className="flex flex-col justify-between">
      <CardHeader className="pb-2 border-0 mb-0">
        <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
          {title}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="mt-3 space-y-3.5 select-none">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between py-1 border-b border-border-site/30 last:border-0 pb-3 last:pb-0">
            <div className="flex items-center gap-3 min-w-0">
              {/* Ranking Indicator */}
              <div className={cn(
                "h-6 w-6 rounded-lg flex items-center justify-center text-[10px] font-extrabold flex-shrink-0 border",
                idx === 0 ? "bg-warning/10 border-warning/30 text-warning" :
                idx === 1 ? "bg-accent/10 border-accent/30 text-accent" :
                idx === 2 ? "bg-secondary/10 border-secondary/30 text-secondary" :
                "bg-background-site border-border-site text-text-secondary"
              )}>
                {idx + 1}
              </div>
              
              {/* User Avatar / Initials */}
              {item.avatar ? (
                <img src={item.avatar} alt={item.name} className="h-8.5 w-8.5 rounded-full object-cover border border-border-site flex-shrink-0" />
              ) : (
                <div className="h-8.5 w-8.5 rounded-full bg-primary/5 text-primary border border-primary/10 flex items-center justify-center font-bold text-xs flex-shrink-0 select-none">
                  {item.name.split(" ").map(w => w[0]).join("")}
                </div>
              )}

              <div className="text-left min-w-0">
                <div className="text-xs font-bold text-text-primary truncate">{item.name}</div>
                <div className="text-[9px] text-text-secondary mt-0.5 flex items-center gap-1.5">
                  <span className="font-semibold text-secondary">{item.badge}</span>
                </div>
              </div>
            </div>
            
            <div className="text-right flex-shrink-0">
              <div className="text-xs font-black text-text-primary">{item.score}</div>
              <span className={cn(
                "text-[9px] font-bold uppercase",
                item.trend === "up" ? "text-success" : "text-text-secondary"
              )}>
                {item.trend === "up" ? "▲ Gain" : "■ Flat"}
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

// 5. Recent Activity Timeline
interface TimelineItem {
  id: string;
  user: string;
  avatar: string;
  category: string;
  action: string;
  timestamp: string;
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  const getCategoryColor = (cat: string) => {
    if (cat.includes("Registered") || cat.includes("Added")) return "bg-success text-success border-success/30";
    if (cat.includes("Submitted") || cat.includes("Created")) return "bg-accent text-accent border-accent/30";
    if (cat.includes("Paid")) return "bg-secondary text-secondary border-secondary/30";
    return "bg-warning text-warning border-warning/30";
  };

  return (
    <div className="relative pl-6 space-y-6 select-none">
      {/* Main timeline center line */}
      <div className="absolute left-[9px] top-2 bottom-2 w-px bg-border-site/70" />

      {items.map((item) => (
        <div key={item.id} className="relative flex gap-3.5 items-start text-left group">
          {/* Timeline Dot Indicator */}
          <div className="absolute -left-[22px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-surface bg-background-site group-hover:border-primary transition-premium z-10" />

          {/* User profile avatar */}
          <img src={item.avatar} alt={item.user} className="h-9 w-9 rounded-full object-cover border border-border-site flex-shrink-0" />
          
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <div className="text-xs">
                <span className="font-bold text-text-primary">{item.user}</span>{" "}
                <span className="text-text-secondary">{item.action}</span>
              </div>
              <span className="text-[10px] text-text-secondary font-medium whitespace-nowrap flex items-center gap-1">
                <Clock className="h-3 w-3" /> {item.timestamp}
              </span>
            </div>
            
            <div className="mt-1.5 flex">
              <span className={cn(
                "text-[8.5px] font-extrabold tracking-wider uppercase bg-opacity-5 px-2 py-0.5 rounded border",
                getCategoryColor(item.category)
              )}>
                {item.category}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// 6. Interactive Monthly Calendar Widget
interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: string;
  time: string;
  description: string;
}

export function CalendarWidget({ events }: { events: CalendarEvent[] }) {
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);

  // Focus Date: July 2026 (matching current simulated local z-time)
  const currentYear = 2026;
  const currentMonth = 6; // July (0-indexed)

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();

  const calendarCells = [];
  
  // Padding cells for previous month
  for (let i = 0; i < firstDayIndex; i++) {
    calendarCells.push({ day: null, dateString: "" });
  }

  // Current month cells
  for (let i = 1; i <= daysInMonth; i++) {
    const dateStr = `${currentYear}-07-${i.toString().padStart(2, "0")}`;
    const dayEvents = events.filter((e) => e.date === dateStr);
    calendarCells.push({
      day: i,
      dateString: dateStr,
      events: dayEvents,
    });
  }

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "Examination": return "bg-danger";
      case "Assignment Due": return "bg-accent";
      case "Fee Deadline": return "bg-warning";
      case "Event": return "bg-secondary";
      case "Homework Deadline": return "bg-primary";
      default: return "bg-text-secondary";
    }
  };

  return (
    <Card className="h-full flex flex-col justify-between overflow-hidden">
      <CardHeader className="pb-2 border-0 mb-0 flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
            Institution Calendar
          </CardTitle>
          <CardDescription>
            July 2026 Deadlines
          </CardDescription>
        </div>
        <div className="flex items-center gap-1 select-none">
          <span className="text-[10px] text-text-secondary font-mono bg-background-site border px-2 py-0.5 rounded-lg font-bold">
            July 2026
          </span>
        </div>
      </CardHeader>

      <CardContent className="mt-3 flex-1 flex flex-col justify-between select-none">
        <div>
          {/* Weekday Grid */}
          <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
              <span key={day} className="text-[9px] font-extrabold text-text-secondary uppercase select-none">
                {day}
              </span>
            ))}
          </div>

          {/* Monthly Day Grid */}
          <div className="grid grid-cols-7 gap-1.5">
            {calendarCells.map((cell, idx) => {
              const hasEvents = cell.events && cell.events.length > 0;
              const isToday = cell.day === 24; // Simulated current date July 24

              return (
                <div
                  key={idx}
                  className={cn(
                    "h-8.5 rounded-lg flex flex-col items-center justify-between p-1 text-[10px] font-semibold transition-premium relative",
                    !cell.day && "bg-transparent",
                    cell.day && "bg-background-site border border-border-site/60",
                    isToday && "border-secondary ring-1 ring-secondary font-black"
                  )}
                >
                  {cell.day && (
                    <>
                      <span className={cn("text-[9px]", isToday && "text-secondary")}>
                        {cell.day}
                      </span>
                      {hasEvents && (
                        <div className="flex gap-0.5 mt-0.5">
                          {cell.events?.map((ev) => (
                            <button
                              key={ev.id}
                              onClick={() => setSelectedEvent(ev)}
                              className={cn("h-1.5 w-1.5 rounded-full cursor-pointer hover:scale-125 transition-transform", getEventTypeColor(ev.type))}
                              title={ev.title}
                            />
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick event list preview */}
        <div className="mt-4 pt-3 border-t border-border-site/55 text-left">
          <div className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-2">
            Schedule Items list
          </div>
          <div className="space-y-2 max-h-[110px] overflow-y-auto pr-1">
            {events.slice(0, 4).map((ev) => (
              <div
                key={ev.id}
                onClick={() => setSelectedEvent(ev)}
                className="flex justify-between items-center px-2 py-1.5 bg-background-site/50 border border-border-site/60 hover:bg-background-site rounded-xl cursor-pointer transition-premium text-[11px]"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className={cn("h-2 w-2 rounded-full flex-shrink-0", getEventTypeColor(ev.type))} />
                  <span className="font-bold text-text-primary truncate">{ev.title}</span>
                </div>
                <span className="text-[10px] text-text-secondary flex-shrink-0 font-medium">
                  {ev.date.split("-")[2]} Jul
                </span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>

      {/* Event detail modal popover */}
      <Modal
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent?.type || "Event Details"}
        size="sm"
      >
        {selectedEvent && (
          <div className="space-y-4 text-left">
            <div>
              <h3 className="text-sm font-extrabold text-text-primary leading-tight">{selectedEvent.title}</h3>
              <p className="text-[10px] text-text-secondary mt-1 flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" /> {selectedEvent.time} • {selectedEvent.date}
              </p>
            </div>
            
            <p className="text-xs text-text-secondary leading-relaxed bg-background-site p-3 rounded-xl border border-border-site/80">
              {selectedEvent.description}
            </p>
            
            <div className="flex justify-end pt-2">
              <Button size="sm" onClick={() => setSelectedEvent(null)}>
                Dismiss
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </Card>
  );
}

// 7. Loading skeleton placeholders
export function LoadingSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("w-full bg-surface border border-border-site rounded-card p-6 shadow-soft space-y-4 overflow-hidden", className)}>
      <div className="flex justify-between items-center">
        <div className="h-4 w-28 rounded bg-border-site/60 shimmer" />
        <div className="h-8 w-8 rounded-xl bg-border-site/60 shimmer" />
      </div>
      <div className="h-8 w-44 rounded bg-border-site/60 shimmer" />
      <div className="h-4 w-32 rounded bg-border-site/60 shimmer" />
    </div>
  );
}

// 8. Empty state panel
export function EmptyState({ title, description, icon: Icon }: { title: string; description: string; icon: any }) {
  return (
    <div className="py-12 border border-border-site border-dashed rounded-card bg-surface/50 text-center flex flex-col items-center justify-center p-6 select-none">
      <div className="p-3 bg-background-site rounded-2xl border border-border-site text-text-secondary/60 mb-3.5">
        <Icon className="h-6 w-6" />
      </div>
      <h4 className="text-xs font-bold text-text-primary tracking-tight">{title}</h4>
      <p className="text-[11px] text-text-secondary mt-1.5 max-w-xs mx-auto leading-relaxed">{description}</p>
    </div>
  );
}
