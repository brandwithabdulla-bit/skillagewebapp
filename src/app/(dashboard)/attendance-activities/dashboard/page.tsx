"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  CalendarCheck, UserCheck, Users, HelpCircle, Sparkles, Clock, 
  Plus, BarChart3, Calendar, Award, FileText, CheckCircle2 
} from "lucide-react";
import Link from "next/link";
import { useToast } from "@/components/ui/toast";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { SummaryCard, LoadingSkeleton } from "@/components/dashboard/widgets";
import { ChartContainer, SVGBarChart, SVGDonutChart } from "@/components/dashboard/charts";
import { Button } from "@/components/ui/button";

export default function AttendanceDashboardPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { label: "Today's Presence", value: "92.4%", trend: "+1.2%", isPositive: true, comparison: "Average presence rate", icon: UserCheck, key: "presence" },
    { label: "Present Today", value: "342 students", trend: "On campus", isPositive: true, comparison: "Active logs count", icon: Users, key: "present" },
    { label: "On Leaves Requests", value: "12 approved", trend: "Sickness / CASUAL", isPositive: false, comparison: "Absent parameters", icon: Clock, key: "leaves" },
    { label: "Total Activity Hours", value: "850 hours", trend: "Hackathons / Seminars", isPositive: true, comparison: "Student credit totals", icon: Sparkles, key: "hours" },
  ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-1/4 rounded bg-border-site/60 shimmer" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map(i => <LoadingSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  const attendanceDistribution = [
    { name: "Mon", count: 91 },
    { name: "Tue", count: 94 },
    { name: "Wed", count: 92 },
    { name: "Thu", count: 95 },
    { name: "Fri", count: 90 },
  ];

  const activityTypes = [
    { label: "Hackathons", value: 40 },
    { label: "Presentations", value: 35 },
    { label: "Community", value: 25 },
  ];

  return (
    <div className="space-y-8 select-none text-left">
      
      {/* HEADER CONTROLS */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-site/60 pb-6">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-text-primary">
            Attendance & Activities Central
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Configure QR scans, manage geofence coordinates limits, evaluate student seminar hours, and issue certificates.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/attendance-activities/attendance">
            <Button size="sm" className="flex items-center gap-1.5 font-bold text-xs">
              <CalendarCheck className="h-4.5 w-4.5" /> Mark Daily Attendance
            </Button>
          </Link>
          <Link href="/attendance-activities/bulk">
            <Button size="sm" variant="outline" className="flex items-center gap-1.5 font-bold text-xs">
              Bulk Roll Marking
            </Button>
          </Link>
        </div>
      </div>

      {/* METRICS CARD DECKS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((item, idx) => (
          <motion.div
            key={item.key}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <SummaryCard
              label={item.label}
              value={item.value}
              trend={item.trend}
              isPositive={item.isPositive}
              comparison={item.comparison}
              icon={item.icon}
            />
          </motion.div>
        ))}
      </div>

      {/* CHARTS GRAPH */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2">
          <ChartContainer
            title="Weekly Presence Trend"
            description="Daily presence percentages logged across semesters."
          >
            <SVGBarChart data={attendanceDistribution} dataKey="count" />
          </ChartContainer>
        </div>

        <div>
          <ChartContainer
            title="Syllabus Activities Breakdown"
            description="Total students credits hours split by activity category."
          >
            <SVGDonutChart data={activityTypes} />
          </ChartContainer>
        </div>

      </div>

      {/* QUICK OPERATIONS DESK */}
      <div className="grid grid-cols-1 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
              Attendance operations
            </CardTitle>
          </CardHeader>
          <CardContent className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { label: "QR Session", icon: CalendarCheck, href: "/attendance-activities/qr" },
              { label: "Leave Requests", icon: Clock, href: "/attendance-activities/leaves" },
              { label: "Student Activities", icon: Sparkles, href: "/attendance-activities/activities" },
              { label: "Ranking Leaderboard", icon: Award, href: "/attendance-activities/leaderboard" },
              { label: "Generated Certificates", icon: FileText, href: "/attendance-activities/certificates" },
            ].map((act) => {
              const Icon = act.icon;
              return (
                <Link key={act.label} href={act.href}>
                  <button className="w-full p-4 bg-background-site/45 border border-border-site/60 rounded-xl text-center flex flex-col items-center justify-center gap-2 cursor-pointer transition-premium group hover:bg-background-site hover:-translate-y-0.5">
                    <div className="p-2 rounded-xl bg-surface border border-border-site/80 text-text-secondary group-hover:bg-primary group-hover:text-white transition-premium">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <span className="text-[10px] font-bold text-text-primary group-hover:text-primary dark:group-hover:text-white">
                      {act.label}
                    </span>
                  </button>
                </Link>
              );
            })}
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
