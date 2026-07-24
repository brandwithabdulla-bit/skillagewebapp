"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { AttendanceCalendar, ProgressChart } from "@/components/dashboard/attendance-widgets";

export default function AttendanceCalendarPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);

  // Mock student monthly presence dates mapping
  const [records, setRecords] = useState<Record<string, string>>({
    "2026-07-01": "PRESENT",
    "2026-07-02": "PRESENT",
    "2026-07-03": "LATE",
    "2026-07-04": "PRESENT",
    "2026-07-06": "ABSENT",
    "2026-07-07": "PRESENT",
    "2026-07-08": "LEAVE",
    "2026-07-09": "PRESENT",
  });

  const chartData = [
    { label: "W1", value: 95 },
    { label: "W2", value: 88 },
    { label: "W3", value: 92 },
    { label: "W4", value: 94 },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      
      {/* HEADER CONTROLS */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-site/60 pb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/attendance-activities/dashboard")}
            className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <div>
            <h1 className="text-xl font-black tracking-tight text-text-primary">
              Attendance Calendar
            </h1>
            <p className="text-xs text-text-secondary">
              Review personal attendance record logs, calendar status distributions, and leaves history.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* CALENDAR BLOCK */}
        <div className="md:col-span-2 space-y-6">
          <Card className="p-6">
            <CardHeader className="pb-4 px-0 pt-0">
              <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                July 2026 Monthly Grid
              </CardTitle>
            </CardHeader>
            <CardContent className="px-0 pt-2">
              {isLoading ? (
                <div className="h-48 w-full bg-surface border rounded-xl shimmer" />
              ) : (
                <AttendanceCalendar records={records} />
              )}
            </CardContent>
          </Card>
        </div>

        {/* STATUS INDEX LEGEND & PROGRESS CHART */}
        <div className="space-y-6">
          <Card className="p-5 text-xs font-semibold space-y-4">
            <h4 className="text-[10px] uppercase font-bold text-text-secondary pb-1 border-b border-border-site/45">Color Codes</h4>
            
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded bg-success" />
              <span className="text-text-primary font-bold">Present</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded bg-danger" />
              <span className="text-text-primary font-bold">Absent</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded bg-warning" />
              <span className="text-text-primary font-bold">Late</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded bg-primary" />
              <span className="text-text-primary font-bold">Approved Leave</span>
            </div>
          </Card>

          <Card className="p-5">
            {isLoading ? (
              <div className="h-28 w-full bg-surface border rounded-xl shimmer" />
            ) : (
              <ProgressChart data={chartData} />
            )}
          </Card>
        </div>

      </div>

    </div>
  );
}
