"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Calendar, Search } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function AcademicCalendarPage() {
  const router = useRouter();

  const mockEvents = [
    { title: "Semester 1 Midterm Examinations", type: "EXAM", date: "Jul 28 - Jul 30, 2026" },
    { title: "Independence Day Holiday", type: "HOLIDAY", date: "Aug 15, 2026" },
    { title: "Workshop: Advanced React 19", type: "WORKSHOP", date: "Aug 20, 2026" },
  ];

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button
          onClick={() => router.push("/academic/dashboard")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            Academic Calendar
          </h1>
          <p className="text-xs text-text-secondary">
            Oversee institution calendar events, exams schedules, and holidays.
          </p>
        </div>
      </div>

      <div className="space-y-3.5">
        {mockEvents.map((item, idx) => (
          <Card key={idx} className="p-4 hover:shadow-soft">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-xs font-semibold">
              <div className="flex items-center gap-3.5">
                <div className="p-2 rounded-xl bg-primary/5 border text-primary">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-text-primary leading-tight">{item.title}</h4>
                  <p className="text-[10px] text-text-secondary mt-1 font-mono">{item.date}</p>
                </div>
              </div>
              
              <div className="flex items-center select-none text-xs font-bold">
                <span className={cn(
                  "px-2.5 py-0.5 rounded-full text-[8.5px] font-extrabold uppercase border",
                  item.type === "EXAM" ? "bg-danger/5 text-danger border-danger/15" :
                  item.type === "HOLIDAY" ? "bg-warning/5 text-warning border-warning/15" :
                  "bg-secondary/5 text-secondary border-secondary/15"
                )}>
                  {item.type}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
